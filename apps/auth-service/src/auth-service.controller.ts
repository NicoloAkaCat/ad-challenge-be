import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { UsersService } from './users/users.service';
import { User } from './users/schemas/user.schema';

@Controller()
export class AuthServiceController {
  constructor(private userService: UsersService) {}

  @MessagePattern({ cmd: 'signUp' })
  signUp(data: any): Promise<User> {
    return this.userService.create(data);
  }
}
