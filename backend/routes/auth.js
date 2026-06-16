import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { signToken, verifyToken } from '../utils/jwt.js';
import { RegisterSchema, LoginSchema } from '../validation/validation.js';

const router = express.Router();

// GET /api/auth (Check active session)
router.get('/', async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ authenticated: false, message: 'No session' });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ authenticated: false, message: 'Invalid session token' });
    }

    const user = await User.findById(decoded.id).select('-passwordHash');
    if (!user) {
      return res.status(404).json({ authenticated: false, message: 'User not found' });
    }

    return res.json({ authenticated: true, user });
  } catch (error) {
    console.error('Session Route Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/auth (Mock switch role for previewing)
router.post('/', async (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    return res.status(403).json({ message: 'Forbidden. Mock role switcher disabled in production.' });
  }
  try {
    const { role } = req.body;

    let targetEmail = 'guest@yashornaments.com';
    if (role === 'Admin') targetEmail = 'admin@yashornaments.com';
    else if (role === 'Dealer') targetEmail = 'dealer@yashornaments.com';

    const user = await User.findOne({ email: targetEmail });
    if (!user) {
      return res.status(404).json({ message: 'Seeded account not found in DB.' });
    }

    const token = signToken({ id: user._id, email: user.email, role: user.role });
    
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      path: '/'
    });

    return res.json({ success: true, user });
  } catch (error) {
    return res.status(500).json({ message: 'Dynamic role change error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const validation = LoginSchema.safeParse({ email, password });
    if (!validation.success) {
      return res.status(400).json({ message: validation.error.errors[0]?.message || 'Invalid parameters' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Capture tracking details
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    const userAgentStr = req.headers['user-agent'] || 'Unknown';
    
    let device = 'Desktop';
    if (/mobile/i.test(userAgentStr)) device = 'Mobile';
    else if (/tablet/i.test(userAgentStr)) device = 'Tablet';
    
    let browser = 'Chrome';
    if (/firefox/i.test(userAgentStr)) browser = 'Firefox';
    else if (/safari/i.test(userAgentStr) && !/chrome/i.test(userAgentStr)) browser = 'Safari';

    user.tracking = {
      ip,
      device,
      browser,
      country: 'India',
      state: user.state || 'Gujarat',
      city: user.city || 'Ahmedabad'
    };
    await user.save();

    const token = signToken({ id: user._id, email: user.email, role: user.role });
    
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      path: '/'
    });

    return res.json({ success: true, user });
  } catch (error) {
    console.error('Login Route Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const validation = RegisterSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ message: validation.error.errors[0]?.message || 'Invalid parameters' });
    }

    const { name, companyName, email, password, mobile, city, state, gstNumber, businessType } = validation.data;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: 'A user with this email already exists' });
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    // Capture tracking details
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    const userAgentStr = req.headers['user-agent'] || 'Unknown';
    
    let device = 'Desktop';
    if (/mobile/i.test(userAgentStr)) device = 'Mobile';
    
    let browser = 'Chrome';
    if (/firefox/i.test(userAgentStr)) browser = 'Firefox';

    const user = await User.create({
      name,
      companyName,
      email,
      passwordHash,
      mobile,
      city,
      state,
      gstNumber,
      businessType,
      role: 'Guest',
      status: 'Pending',
      tracking: {
        ip,
        device,
        browser,
        country: 'India',
        city,
        state
      },
      createdAt: new Date()
    });

    const token = signToken({ id: user._id, email: user.email, role: user.role });
    
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      path: '/'
    });

    return res.json({ success: true, user });
  } catch (error) {
    console.error('Register Route Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/auth/status (Admin approval endpoint)
router.post('/status', async (req, res) => {
  try {
    const token = req.cookies.token;
    const decoded = token ? verifyToken(token) : null;
    if (!decoded || decoded.role !== 'Admin') {
      return res.status(403).json({ message: 'Admin permissions required' });
    }

    const { userId, status } = req.body;
    const user = await User.findByIdAndUpdate(userId, { status }, { new: true });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json({ success: true, user });
  } catch (error) {
    return res.status(500).json({ message: 'Status update error' });
  }
});

export default router;
