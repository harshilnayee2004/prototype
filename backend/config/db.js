import mongoose from 'mongoose';

async function dbConnect() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error('Please define the MONGODB_URI environment variable inside backend/.env');
  }

  // If already connected, reuse
  if (mongoose.connection.readyState >= 1) {
    return mongoose.connection;
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      bufferCommands: false,
    });
    console.log('MongoDB connected successfully.');
    return conn;
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    throw error;
  }
}

export default dbConnect;
