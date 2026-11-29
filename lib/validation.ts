import { z } from 'zod';
export const leadSchema = z.object({
  name: z.string().trim().min(2).max(120), company: z.string().trim().max(120).optional(),
  email: z.string().trim().email().max(254), phone: z.string().trim().max(40).optional(),
  country: z.string().trim().min(2).max(100), service: z.enum(['web','mobile','business','ai','automation','maintenance','other']),
  description: z.string().trim().min(20).max(4000), consent: z.literal(true), website: z.string().max(0).optional(),
});
