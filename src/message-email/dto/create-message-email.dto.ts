import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMessageEmailDto {
  @ApiProperty({ description: 'Nome completo do remetente' })
  nome: string;

  @ApiProperty({ description: 'E-mail do remetente' })
  email: string;

  @ApiPropertyOptional({ description: 'Telefone para contato' })
  telefone?: string;

  @ApiProperty({ description: 'Tipo de serviço solicitado' })
  tipoServico: string;

  @ApiProperty({ description: 'Mensagem enviada pelo usuário' })
  mensagem: string;
}
