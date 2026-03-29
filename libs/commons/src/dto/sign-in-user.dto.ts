import { createZodDto } from 'nestjs-zod';
import { SingInUserSchema } from '../zod/user.schema';

export class SignInUserDto extends createZodDto(SingInUserSchema) {}
