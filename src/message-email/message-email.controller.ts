import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { MessageEmailService } from './message-email.service';
import { CreateMessageEmailDto } from './dto/create-message-email.dto';
import { UpdateMessageEmailDto } from './dto/update-message-email.dto';

@Controller('message-email')
export class MessageEmailController {
  constructor(private readonly messageEmailService: MessageEmailService) {}

  @Post()
  create(@Body() createMessageEmailDto: CreateMessageEmailDto) {
    return this.messageEmailService.create(createMessageEmailDto);
  }
}
