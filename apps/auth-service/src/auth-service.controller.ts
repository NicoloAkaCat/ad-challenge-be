import { Controller, Get } from '@nestjs/common';

@Controller()
export class AuthServiceController {
  @Get()
  getHello(): string {
    return 'Hello';
  }
}
