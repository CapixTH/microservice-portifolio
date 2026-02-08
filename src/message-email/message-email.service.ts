import { Injectable } from '@nestjs/common';
import { CreateMessageEmailDto } from './dto/create-message-email.dto';
import sgMail from '@sendgrid/mail';

@Injectable()
export class MessageEmailService {
  async create(createMessageEmailDto: CreateMessageEmailDto) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY as string);

    const to = process.env.EMAIL_TO;
    const from = process.env.EMAIL_FROM;

    if (!to || !from) {
      throw new Error('EMAIL_TO ou EMAIL_FROM não definido no .env');
    }

    const msg = {
      to,
      from,
      subject: `Novo contato: ${createMessageEmailDto.nome}`,
      html: `
        <h3>Novo contato pelo portfólio</h3>
        <p><b>Nome:</b> ${createMessageEmailDto.nome}</p>
        <p><b>E-mail:</b> ${createMessageEmailDto.email}</p>
        <p><b>Telefone:</b> ${createMessageEmailDto.telefone}</p>
        <p><b>Tipo de serviço:</b> ${createMessageEmailDto.tipoServico}</p>
        <p><b>Mensagem:</b><br>${createMessageEmailDto.mensagem}</p>
      `,
    } as {
      to: string;
      from: string;
      subject: string;
      html: string;
    };

    await sgMail.send(msg);

    return { message: 'Mensagem enviada com sucesso!' };
  }
}
