import { createZodDto } from 'nestjs-zod';
import { UpdateUserSchema } from '../zod/user.schema';

export class UpdateUserDto extends createZodDto(UpdateUserSchema) {}
