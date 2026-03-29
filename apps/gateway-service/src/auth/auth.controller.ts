import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  CreateUserDto,
  JwtPayload,
  SignInResponseDto,
  SignInUserDto,
  UpdateUserDto,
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

  @Post('me')
  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @ZodResponse({ type: UserResponseDto })
  me(@Req() request: Request & { user: JwtPayload }): Promise<UserResponseDto> {
    return this.authService.me(request.user);
  }

  @Get('users')
  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @ZodResponse({ type: UserListResponseDto })
  listUsers(): Promise<UserListResponseDto> {
    return this.authService.listUsers();
  }

  @Put('/users/:id')
  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @ZodResponse({ type: UserResponseDto })
  updateUser(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<UserResponseDto> {
    return this.authService.updateUser(id, updateUserDto);
  }

  @Delete('/users/:id')
  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  async delete(@Param('id') id: string): Promise<void> {
    await this.authService.deleteUser(id);
    return;
  }
}
