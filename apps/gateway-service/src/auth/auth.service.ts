import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  signUp() {
    return 'Hello SignUp!';
  }

  login() {
    return 'Hello Login!';
  }

  listUsers() {
    return 'Hello ListUsers!';
  }
}
