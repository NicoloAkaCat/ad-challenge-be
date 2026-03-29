import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { UsersService } from './users/users.service';
import { SignInUserDto, UpdateUserDto, type CreateUserDto } from '@app/commons';
import { AUTH_MESSAGES } from '@app/commons';

@Controller()
export class AuthServiceController {
  constructor(private userService: UsersService) {}

  @MessagePattern(AUTH_MESSAGES.SIGN_UP)
  async signUp(data: CreateUserDto) {
    const user = await this.userService.create(data);
    return { ...user, id: user._id.toString() };
  }

  @MessagePattern(AUTH_MESSAGES.SIGN_IN)
  async signIn(data: SignInUserDto) {
    return await this.userService.login(data.email, data.password);
  }

  @MessagePattern(AUTH_MESSAGES.VALIDATE_JWT)
  async validate(token: string) {
    return await this.userService.validateToken(token);
  }

  @MessagePattern(AUTH_MESSAGES.LIST_USERS)
  async list() {
    const users = await this.userService.findAll();
    return users.map((user) => ({ ...user, id: user._id.toString() }));
  }

  @MessagePattern(AUTH_MESSAGES.ME)
  async me(email: string) {
    const user = await this.userService.findByEmail(email);
    return { ...user, id: user?._id.toString() };
  }

  @MessagePattern(AUTH_MESSAGES.UPDATE_USER)
  async updateUser({ id, data }: { id: string; data: UpdateUserDto }) {
    const user = await this.userService.update(id, data);
    return { ...user, id: user?._id.toString() };
  }

  @MessagePattern(AUTH_MESSAGES.DELETE_USER)
  async deleteUser(id: string) {
    return await this.userService.delete(id);
  }
}
