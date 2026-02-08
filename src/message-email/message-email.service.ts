import { Injectable } from '@nestjs/common';
import { CreateMessageEmailDto } from './dto/create-message-email.dto';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MessageEmailService {
  async create(createMessageEmailDto: CreateMessageEmailDto) {
    // Configuração do transporte
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Monta o conteúdo do e-mail
    const mailOptions = {
      from: `"Portfólio" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      subject: `Novo contato: ${createMessageEmailDto.nome}`,
      html: `
        <h3>Novo contato pelo portfólio</h3>
        <p><b>Nome:</b> ${createMessageEmailDto.nome}</p>
        <p><b>E-mail:</b> ${createMessageEmailDto.email}</p>
        <p><b>Telefone:</b> ${createMessageEmailDto.telefone}</p>
        <p><b>Tipo de serviço:</b> ${createMessageEmailDto.tipoServico}</p>
        <p><b>Mensagem:</b><br>${createMessageEmailDto.mensagem}</p>
      `,
    };

    // Envia o e-mail
    await transporter.sendMail(mailOptions);

    return { message: 'Mensagem enviada com sucesso!' };
  }
}
