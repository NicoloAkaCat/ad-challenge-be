import * as z from 'zod';

export const getUserSchema = z
  .object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.email(),
    presentation: z.string(),
  })
  .required();

export type GetUserDto = z.infer<typeof getUserSchema>;
