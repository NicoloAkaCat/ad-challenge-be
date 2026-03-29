import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  CreateUserDto,
  SignInResponseDto,
  SignInUserDto,
  UserResponseDto,
} from '@app/commons';
import { ZodResponse } from 'nestjs-zod';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @ZodResponse({ type: UserResponseDto })
  signUp(@Body() createUserDto: CreateUserDto): Promise<UserResponseDto> {
    return this.authService.signUp(createUserDto);
  }

  @Post('login')
  @ZodResponse({ type: SignInResponseDto })
  signIn(@Body() signInUserDto: SignInUserDto): Promise<SignInResponseDto> {
    return this.authService.login(signInUserDto);
  }

  @Get('users')
  listUsers(): any {
    return this.authService.listUsers();
  }
}
