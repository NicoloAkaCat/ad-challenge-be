import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto, UserResponseDto } from '@app/commons';
import { ZodResponse } from 'nestjs-zod';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @ZodResponse({ type: UserResponseDto })
  async signUp(@Body() createUserDto: CreateUserDto): Promise<UserResponseDto> {
    return await this.authService.signUp(createUserDto);
  }

  @Post('login')
  signIn() {
    return this.authService.login();
  }

  @Get('users')
  listUsers(): any {
    return this.authService.listUsers();
  }
}
