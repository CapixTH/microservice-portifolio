import { Test, TestingModule } from '@nestjs/testing';
import { MessageEmailController } from './message-email.controller';
import { MessageEmailService } from './message-email.service';

describe('MessageEmailController', () => {
  let controller: MessageEmailController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MessageEmailController],
      providers: [MessageEmailService],
    }).compile();

    controller = module.get<MessageEmailController>(MessageEmailController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
