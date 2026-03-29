import * as z from 'zod';

export const UserSchema = z
  .object({
    id: z.string(),
    firstName: z.string().min(1, 'First Name must have at least one character'),
    lastName: z.string().min(1, 'Last Name must have at least one character'),
    email: z.email(),
    password: z.string().min(8),
    presentation: z.string(),
  })
  .required()
  .meta({ id: 'User' });
export type User = z.infer<typeof UserSchema>;

export const CreateUserSchema = UserSchema.omit({ id: true }).meta({
  id: 'CreateUser',
});
export type CreateUser = z.infer<typeof CreateUserSchema>;

export const UpdateUserSchema = CreateUserSchema.omit({ password: true })
  .partial()
  .meta({
    id: 'UpdateUser',
  });
export type UpdateUser = z.infer<typeof UpdateUserSchema>;

export const UserResponseSchema = UserSchema.omit({ password: true }).meta({
  id: 'UserResponse',
});
export type UserResponse = z.infer<typeof UserResponseSchema>;

export const UserListResponseSchema = z.array(UserResponseSchema).meta({
  id: 'UserListResponse',
});
export type UserListResponse = z.infer<typeof UserListResponseSchema>;

export const SingInUserSchema = UserSchema.pick({
  email: true,
  password: true,
}).meta({ id: 'SignInUser' });
export type SignInUser = z.infer<typeof SingInUserSchema>;

export const SingInResponseSchema = z
  .object({ access_token: z.string() })
  .required()
  .meta({ id: 'SingInResponse' });
export type SignInResponse = z.infer<typeof SingInResponseSchema>;
