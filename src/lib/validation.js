import { z } from 'zod';

export const RegisterSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  mobile: z.string().min(10, 'Mobile number must be at least 10 digits'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  gstNumber: z.string().optional(),
  businessType: z.string().min(2, 'Business type is required')
});

export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required')
});

export const ProductInputSchema = z.object({
  sku: z.string().min(3, 'SKU must be at least 3 characters'),
  name: z.string().min(3, 'Name must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid category ID'),
  subcategory: z.string().min(2, 'Subcategory is required'),
  collectionRef: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid collection ID'),
  weight: z.number().positive('Weight must be positive'),
  purity: z.enum(['18KT', '22KT', '24KT']),
  metalType: z.enum(['Gold', 'Rose Gold', 'White Gold', 'Platinum']),
  stones: z.array(z.enum(['Diamond', 'CZ', 'Pearl', 'Gemstone', 'Ruby', 'Emerald', 'Sapphire', 'Navaratna', 'Solitaire'])).default([]),
  media: z.object({
    images: z.array(z.string()).default([]),
    videos: z.array(z.string()).default([]),
    pdfs: z.array(z.string()).default([])
  }).default({ images: [], videos: [], pdfs: [] }),
  isFeatured: z.boolean().default(false),
  isNewArrival: z.boolean().default(false)
});

export const AccessRequestInputSchema = z.object({
  categoryId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid category ID')
});

export const PermissionApprovalInputSchema = z.object({
  userId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid user ID'),
  categoryId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid category ID'),
  approved: z.boolean()
});

export const CategoryLockInputSchema = z.object({
  categoryId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid category ID'),
  isLocked: z.boolean()
});
