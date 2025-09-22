import { Controller, Get, Param, HttpStatus, HttpException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { ValidationService, CpfValidationResult, CnpjValidationResult } from '../services/validation.service';

@ApiTags('validation')
@Controller('validation')
export class ValidationController {
  constructor(private readonly validationService: ValidationService) {}

  @Get('cpf/:cpf')
  @ApiOperation({ 
    summary: 'Valida CPF',
    description: 'Valida um CPF usando algoritmos locais e retorna informações de formatação'
  })
  @ApiParam({ 
    name: 'cpf', 
    description: 'CPF a ser validado (com ou sem formatação)',
    example: '12345678901'
  })
  @ApiResponse({
    status: 200,
    description: 'CPF validado com sucesso',
    schema: {
      type: 'object',
      properties: {
        valid: { type: 'boolean' },
        formatted: { type: 'string', example: '123.456.789-01' },
        error: { type: 'string' }
      }
    }
  })
  async validateCpf(@Param('cpf') cpf: string): Promise<CpfValidationResult> {
    if (!cpf) {
      throw new HttpException('CPF é obrigatório', HttpStatus.BAD_REQUEST);
    }

    return this.validationService.validateCpf(cpf);
  }

  @Get('cnpj/:cnpj')
  @ApiOperation({ 
    summary: 'Valida CNPJ',
    description: 'Valida um CNPJ usando algoritmos locais e APIs externas para obter dados da empresa'
  })
  @ApiParam({ 
    name: 'cnpj', 
    description: 'CNPJ a ser validado (com ou sem formatação)',
    example: '12345678000199'
  })
  @ApiResponse({
    status: 200,
    description: 'CNPJ validado com sucesso',
    schema: {
      type: 'object',
      properties: {
        valid: { type: 'boolean' },
        formatted: { type: 'string', example: '12.345.678/0001-99' },
        companyName: { type: 'string', example: 'Empresa Exemplo LTDA' },
        situation: { type: 'string', example: 'ATIVA' },
        type: { type: 'string', example: 'Sociedade Empresária Limitada' },
        error: { type: 'string' }
      }
    }
  })
  async validateCnpj(@Param('cnpj') cnpj: string): Promise<CnpjValidationResult> {
    if (!cnpj) {
      throw new HttpException('CNPJ é obrigatório', HttpStatus.BAD_REQUEST);
    }

    return this.validationService.validateCnpj(cnpj);
  }
}
