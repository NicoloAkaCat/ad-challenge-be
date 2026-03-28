import { CreateUserDto, GetUserDto } from '@app/commons';
import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuthService {
  constructor(@Inject('AUTH_SERVICE') private authClient: ClientProxy) {}

  signUp(data: CreateUserDto): Promise<GetUserDto> {
    return firstValueFrom(
      this.authClient.send<GetUserDto>({ cmd: 'signUp' }, data),
    );
  }

  login() {
    return 'Hello Login!';
  }

  listUsers() {
    return 'Hello ListUsers!';
  }
}
