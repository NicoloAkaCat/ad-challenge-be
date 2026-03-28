import { Body, Controller, Get, Post, UsePipes } from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  type CreateUserDto,
  createUserSchema,
  type GetUserDto,
  ZodValidationPipe,
} from '@app/commons';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @UsePipes(new ZodValidationPipe(createUserSchema))
  async signUp(@Body() createUserDto: CreateUserDto): Promise<GetUserDto> {
    return await this.authService.signUp(createUserDto);
  }

  @Post('login')
  signIn() {
    return this.authService.login();
  }

  @Get('users')
  listUsers() {
    return this.authService.listUsers();
  }
}
