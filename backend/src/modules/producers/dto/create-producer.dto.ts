import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsOptional,
  IsEnum,
  Length,
  Matches,
} from 'class-validator';

export class CreateProducerDto {
  @ApiProperty({
    description: 'CPF ou CNPJ do produtor (apenas números)',
    example: '12345678901',
    minLength: 11,
    maxLength: 14,
  })
  @IsString()
  @IsNotEmpty()
  @Length(11, 14)
  @Matches(/^\d+$/, { message: 'CPF/CNPJ deve conter apenas números' })
  cpfCnpj: string;

  @ApiProperty({
    description: 'Nome completo do produtor',
    example: 'João Silva dos Santos',
  })
  @IsString()
  @IsNotEmpty()
  @Length(2, 255)
  name: string;

  @ApiProperty({
    description: 'Email do produtor',
    example: 'joao.silva@email.com',
    required: false,
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({
    description: 'Telefone do produtor',
    example: '(11) 99999-9999',
    required: false,
  })
  @IsOptional()
  @IsString()
  @Length(10, 20)
  phone?: string;

  @ApiProperty({
    description: 'Tipo de produtor',
    enum: ['INDIVIDUAL', 'COMPANY'],
    example: 'INDIVIDUAL',
  })
  @IsNotEmpty()
  @IsEnum(['INDIVIDUAL', 'COMPANY'])
  type: 'INDIVIDUAL' | 'COMPANY';
}
