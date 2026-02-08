import { Injectable } from '@nestjs/common';
import { CreateMessageEmailDto } from './dto/create-message-email.dto';
import { UpdateMessageEmailDto } from './dto/update-message-email.dto';

@Injectable()
export class MessageEmailService {
  create(createMessageEmailDto: CreateMessageEmailDto) {
    return 'This action adds a new messageEmail';
  }

  findAll() {
    return `This action returns all messageEmail`;
  }

  findOne(id: number) {
    return `This action returns a #${id} messageEmail`;
  }

  update(id: number, updateMessageEmailDto: UpdateMessageEmailDto) {
    return `This action updates a #${id} messageEmail`;
  }

  remove(id: number) {
    return `This action removes a #${id} messageEmail`;
  }
}
