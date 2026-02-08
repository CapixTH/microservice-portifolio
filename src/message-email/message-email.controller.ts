import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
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

  @Get()
  findAll() {
    return this.messageEmailService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.messageEmailService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMessageEmailDto: UpdateMessageEmailDto) {
    return this.messageEmailService.update(+id, updateMessageEmailDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.messageEmailService.remove(+id);
  }
}
