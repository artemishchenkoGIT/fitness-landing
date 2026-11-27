import z from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'The name is short').max(50, 'Long name'),
  email: z.string().email('Invalid email'),
  message: z.string().min(10, 'The message is short').max(2000, 'Long message'),
});

export type ContactFormType = z.infer<typeof contactSchema>;
