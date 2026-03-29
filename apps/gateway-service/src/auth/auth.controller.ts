import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  CreateUserDto,
  SignInResponseDto,
  SignInUserDto,
  UserListResponseDto,
  UserResponseDto,
} from '@app/commons';
import { ZodResponse } from 'nestjs-zod';
import { AuthGuard } from './auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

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
  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @ZodResponse({ type: UserListResponseDto })
  listUsers(): Promise<UserListResponseDto> {
    return this.authService.listUsers();
  }
}
