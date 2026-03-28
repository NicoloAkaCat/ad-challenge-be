import * as z from 'zod';

export const createUserSchema = z
  .object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.email(),
    password: z.string().min(8),
    presentation: z.string(),
  })
  .required();

export type CreateUserDto = z.infer<typeof createUserSchema>;
