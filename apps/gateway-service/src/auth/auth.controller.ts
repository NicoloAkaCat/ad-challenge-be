import { Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  signUp() {
    return this.authService.signUp();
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
