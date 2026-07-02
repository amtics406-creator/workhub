import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address').optional(),
    phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number format').optional(),
    password: z.string().min(6, 'Password must be at least 6 characters long'),
    role: z.enum(['worker', 'employer'], {
      required_error: 'Role is required (worker or employer)',
    }),
    languagePreference: z.enum(['en', 'hi', 'gu', 'mr', 'ta', 'te', 'kn', 'ml', 'pa', 'bn', 'or']).optional(),
    
    // Profiles details
    name: z.string().min(2, 'Name must be at least 2 characters long').optional(), // required if worker
    companyName: z.string().min(2, 'Company name must be at least 2 characters long').optional(), // required if employer
    ownerName: z.string().min(2, 'Owner name must be at least 2 characters long').optional(), // required if employer
    businessCategory: z.string().min(2, 'Business category must be at least 2 characters').optional(), // required if employer
  }).refine(data => data.email || data.phone, {
    message: 'Either email or phone must be provided',
    path: ['email'],
  }).refine(data => {
    if (data.role === 'worker' && !data.name) return false;
    return true;
  }, {
    message: 'Name is required for workers',
    path: ['name'],
  }).refine(data => {
    if (data.role === 'employer' && (!data.companyName || !data.ownerName || !data.businessCategory)) return false;
    return true;
  }, {
    message: 'Company details (companyName, ownerName, businessCategory) are required for employers',
    path: ['companyName'],
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email').optional(),
    phone: z.string().optional(),
    password: z.string().min(1, 'Password is required'),
  }).refine(data => data.email || data.phone, {
    message: 'Either email or phone must be provided',
    path: ['email'],
  }),
});

export const refreshTokenSchema = z.object({
  body: z.object({
    refreshToken: z.string({
      required_error: 'Refresh token is required',
    }),
  }),
});
