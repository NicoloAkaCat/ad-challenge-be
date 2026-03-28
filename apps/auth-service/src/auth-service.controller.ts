import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { UsersService } from './users/users.service';
import {
  type CreateUserDto,
  type GetUserDto,
  getUserSchema,
} from '@app/commons';

@Controller()
export class AuthServiceController {
  constructor(private userService: UsersService) {}

  @MessagePattern({ cmd: 'signUp' })
  async signUp(data: CreateUserDto): Promise<GetUserDto> {
    const user = await this.userService.create(data);
    return getUserSchema.parse(user);
  }
}
