import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsUUID,
  IsNumber,
  IsPositive,
  IsInt,
  IsOptional,
  IsDateString,
  Min,
  Max,
  Length,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateCropDto {
  @ApiProperty({
    description: 'Ano da safra',
    example: 2024,
    minimum: 1900,
    maximum: 2100,
  })
  @IsInt()
  @Min(1900)
  @Max(2100)
  @Transform(({ value }) => parseInt(value))
  harvestYear: number;

  @ApiProperty({
    description: 'Tipo de cultura plantada',
    example: 'Soja',
    enum: ['Soja', 'Milho', 'Café', 'Algodão', 'Cana-de-açúcar', 'Feijão', 'Arroz', 'Trigo', 'Outros'],
  })
  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  cultureType: string;

  @ApiProperty({
    description: 'Área plantada em hectares',
    example: 50.5,
  })
  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => parseFloat(value))
  plantedArea: number;

  @ApiProperty({
    description: 'Data do plantio (formato YYYY-MM-DD)',
    example: '2024-09-15',
    required: false,
  })
  @IsOptional()
  @IsDateString()
  plantedDate?: string;

  @ApiProperty({
    description: 'Data prevista da colheita (formato YYYY-MM-DD)',
    example: '2025-02-15',
    required: false,
  })
  @IsOptional()
  @IsDateString()
  harvestDate?: string;

  @ApiProperty({
    description: 'Produtividade estimada em toneladas',
    example: 150.5,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => value ? parseFloat(value) : undefined)
  productivity?: number;

  @ApiProperty({
    description: 'ID da fazenda onde a cultura foi plantada',
    example: '50cd7233-980d-47cf-aefc-9e19d0b511b3',
  })
  @IsUUID()
  @IsNotEmpty()
  farmId: string;
}
