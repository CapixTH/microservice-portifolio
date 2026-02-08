import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; // Adicione esta linha
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MessageEmailModule } from './message-email/message-email.module';

@Module({
  imports: [ConfigModule.forRoot(), MessageEmailModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
