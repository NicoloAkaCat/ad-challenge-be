import { Module } from '@nestjs/common';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { AppController } from './app.controller';

@Module({
  imports: [],
  controllers: [AuthController, AppController],
  providers: [AuthService],
})
export class AppModule {}
