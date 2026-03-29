import { createZodDto } from 'nestjs-zod';
import { UserListResponseSchema } from '../zod/user.schema';

export class UserListResponseDto extends createZodDto(UserListResponseSchema) {}
