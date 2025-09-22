import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsUUID,
  IsNumber,
  IsPositive,
  Length,
  Matches,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateFarmDto {
  @ApiProperty({
    description: 'Nome da fazenda/propriedade',
    example: 'Fazenda Santa Maria',
  })
  @IsString()
  @IsNotEmpty()
  @Length(2, 255)
  name: string;

  @ApiProperty({
    description: 'Cidade onde está localizada a fazenda',
    example: 'Ribeirão Preto',
  })
  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  city: string;

  @ApiProperty({
    description: 'Estado (sigla de 2 caracteres)',
    example: 'SP',
  })
  @IsString()
  @IsNotEmpty()
  @Length(2, 2)
  @Matches(/^[A-Z]{2}$/, { message: 'Estado deve ter 2 letras maiúsculas' })
  @Transform(({ value }) => value?.toUpperCase())
  state: string;

  @ApiProperty({
    description: 'Área total da fazenda em hectares',
    example: 100.5,
  })
  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => parseFloat(value))
  totalArea: number;

  @ApiProperty({
    description: 'Área agricultável em hectares',
    example: 80.0,
  })
  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => parseFloat(value))
  cultivableArea: number;

  @ApiProperty({
    description: 'Área de vegetação em hectares',
    example: 20.5,
  })
  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => parseFloat(value))
  vegetationArea: number;

  @ApiProperty({
    description: 'ID do produtor proprietário da fazenda',
    example: 'bb82c6e1-1749-4b04-ac42-5a431930c3f1',
  })
  @IsUUID()
  @IsNotEmpty()
  producerId: string;
}
