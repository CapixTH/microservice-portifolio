import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MessageEmailModule } from './message-email/message-email.module';

@Module({
  imports: [MessageEmailModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
