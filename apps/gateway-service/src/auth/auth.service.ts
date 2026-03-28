import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuthService {
  constructor(@Inject('AUTH_SERVICE') private authClient: ClientProxy) {}

  signUp(): Promise<string> {
    return firstValueFrom(
      this.authClient.send<string>({ cmd: 'signUp' }, { name: 'pippo' }),
    );
  }

  login() {
    return 'Hello Login!';
  }

  listUsers() {
    return 'Hello ListUsers!';
  }
}
