import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { UsersService } from './users/users.service';
import { type CreateUserDto } from '@app/commons';

@Controller()
export class AuthServiceController {
  constructor(private userService: UsersService) {}

  @MessagePattern({ cmd: 'signUp' })
  async signUp(data: CreateUserDto) {
    const user = await this.userService.create(data);
    return { ...user, id: user._id.toString() };
  }
}
