import { createZodDto } from 'nestjs-zod';
import { SingInResponseSchema } from '../zod/user.schema';

export class SignInResponseDto extends createZodDto(SingInResponseSchema) {}
