import { createZodDto } from 'nestjs-zod';
import { CreateUserSchema } from '../zod/user.schema';

export class CreateUserDto extends createZodDto(CreateUserSchema) {}
