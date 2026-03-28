import { Test, TestingModule } from '@nestjs/testing';
import { AuthServiceController } from './auth-service.controller';

describe('AuthServiceController', () => {
  let authServiceController: AuthServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AuthServiceController],
    }).compile();

    authServiceController = app.get<AuthServiceController>(
      AuthServiceController,
    );
  });

  describe('root', () => {
    it('should return "Hello"', () => {
      expect(authServiceController.getHello()).toBe('Hello');
    });
  });
});
