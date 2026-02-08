import { Test, TestingModule } from '@nestjs/testing';
import { MessageEmailService } from './message-email.service';

describe('MessageEmailService', () => {
  let service: MessageEmailService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MessageEmailService],
    }).compile();

    service = module.get<MessageEmailService>(MessageEmailService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
