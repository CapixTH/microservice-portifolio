import { Module } from '@nestjs/common';
import { MessageEmailService } from './message-email.service';
import { MessageEmailController } from './message-email.controller';

@Module({
  controllers: [MessageEmailController],
  providers: [MessageEmailService],
})
export class MessageEmailModule {}
