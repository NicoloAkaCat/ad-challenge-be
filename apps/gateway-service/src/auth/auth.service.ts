import {
  CreateUserDto,
  JwtPayload,
  SignInResponse,
  SignInUserDto,
  UpdateUserDto,
  User,
} from '@app/commons';
import { AUTH_MESSAGES } from '@app/commons';
import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuthService {
  constructor(@Inject('AUTH_SERVICE') private authClient: ClientProxy) {}

  signUp(data: CreateUserDto): Promise<User> {
    return firstValueFrom(
      this.authClient.send<User>(AUTH_MESSAGES.SIGN_UP, data),
    );
  }

  login(data: SignInUserDto): Promise<SignInResponse> {
    return firstValueFrom(
      this.authClient.send<SignInResponse>(AUTH_MESSAGES.SIGN_IN, data),
    );
  }

  listUsers(): Promise<User[]> {
    return firstValueFrom(
      this.authClient.send<User[]>(AUTH_MESSAGES.LIST_USERS, {}),
    );
  }

  me(payload: JwtPayload): Promise<User> {
    return firstValueFrom(
      this.authClient.send<User>(AUTH_MESSAGES.ME, payload.email),
    );
  }

  updateUser(id: string, data: UpdateUserDto): Promise<User> {
    return firstValueFrom(
      this.authClient.send<User>(AUTH_MESSAGES.UPDATE_USER, { id, data }),
    );
  }

  deleteUser(id: string): Promise<void> {
    return firstValueFrom(
      this.authClient.send<void>(AUTH_MESSAGES.DELETE_USER, id),
    );
  }
}
