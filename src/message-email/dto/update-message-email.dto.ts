import { PartialType } from '@nestjs/mapped-types';
import { CreateMessageEmailDto } from './create-message-email.dto';

export class UpdateMessageEmailDto extends PartialType(CreateMessageEmailDto) {}
