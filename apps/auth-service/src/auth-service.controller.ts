import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AuthServiceController {
  @MessagePattern({ cmd: 'signUp' })
  signUp(data: { name: string }): string {
    return `Hello, ${data.name}`;
  }
}
