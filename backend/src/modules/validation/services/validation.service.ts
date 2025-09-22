import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

export interface CpfValidationResult {
  valid: boolean;
  formatted?: string;
  error?: string;
}

export interface CnpjValidationResult {
  valid: boolean;
  formatted?: string;
  companyName?: string;
  situation?: string;
  type?: string;
  error?: string;
}

@Injectable()
export class ValidationService {
  private readonly logger = new Logger(ValidationService.name);

  constructor(private readonly httpService: HttpService) {}

  async validateCpf(cpf: string): Promise<CpfValidationResult> {
    try {
      const cleanCpf = this.cleanDocument(cpf);

      const localValidation = this.validateCpfLocal(cleanCpf);
      if (!localValidation.valid) {
        return localValidation;
      }

      const formatted = this.formatCpf(cleanCpf);

      return {
        valid: true,
        formatted,
      };
    } catch (error) {
      this.logger.error(`Erro na validação do CPF: ${error.message}`);
      return {
        valid: false,
        error: 'Erro interno na validação do CPF',
      };
    }
  }

  async validateCnpj(cnpj: string): Promise<CnpjValidationResult> {
    try {
      const cleanCnpj = this.cleanDocument(cnpj);

      const localValidation = this.validateCnpjLocal(cleanCnpj);
      if (!localValidation.valid) {
        return localValidation;
      }

      const formatted = this.formatCnpj(cleanCnpj);

      try {
        const companyData = await this.fetchCnpjData(cleanCnpj);
        return {
          valid: true,
          formatted,
          companyName: companyData.nome_fantasia || companyData.razao_social,
          situation: companyData.descricao_situacao_cadastral,
          type: companyData.natureza_juridica,
        };
      } catch (apiError) {
        this.logger.warn(`Erro na API externa do CNPJ: ${apiError.message}`);
        
        return {
          valid: true,
          formatted,
          error: 'Validação local apenas - API externa indisponível',
        };
      }
    } catch (error) {
      this.logger.error(`Erro na validação do CNPJ: ${error.message}`);
      return {
        valid: false,
        error: 'Erro interno na validação do CNPJ',
      };
    }
  }

  private cleanDocument(document: string): string {
    return document.replace(/[^\d]/g, '');
  }

  private validateCpfLocal(cpf: string): CpfValidationResult {
    if (!cpf || cpf.length !== 11) {
      return { valid: false, error: 'CPF deve ter 11 dígitos' };
    }

    if (/^(\d)\1{10}$/.test(cpf)) {
      return { valid: false, error: 'CPF inválido' };
    }

    let sum = 0;
    let remainder;

    for (let i = 1; i <= 9; i++) {
      sum += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cpf.substring(9, 10))) {
      return { valid: false, error: 'CPF inválido' };
    }

    sum = 0;
    for (let i = 1; i <= 10; i++) {
      sum += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cpf.substring(10, 11))) {
      return { valid: false, error: 'CPF inválido' };
    }

    return { valid: true };
  }

  private validateCnpjLocal(cnpj: string): CnpjValidationResult {
    if (!cnpj || cnpj.length !== 14) {
      return { valid: false, error: 'CNPJ deve ter 14 dígitos' };
    }

    if (/^(\d)\1{13}$/.test(cnpj)) {
      return { valid: false, error: 'CNPJ inválido' };
    }

    let sum = 0;
    let remainder;

    const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    for (let i = 0; i < 12; i++) {
      sum += parseInt(cnpj.charAt(i)) * weights1[i];
    }
    remainder = sum % 11;
    const digit1 = remainder < 2 ? 0 : 11 - remainder;
    if (digit1 !== parseInt(cnpj.charAt(12))) {
      return { valid: false, error: 'CNPJ inválido' };
    }

    sum = 0;
    const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    for (let i = 0; i < 13; i++) {
      sum += parseInt(cnpj.charAt(i)) * weights2[i];
    }
    remainder = sum % 11;
    const digit2 = remainder < 2 ? 0 : 11 - remainder;
    if (digit2 !== parseInt(cnpj.charAt(13))) {
      return { valid: false, error: 'CNPJ inválido' };
    }

    return { valid: true };
  }

  private formatCpf(cpf: string): string {
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }

  private formatCnpj(cnpj: string): string {
    return cnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  }

  private async fetchCnpjData(cnpj: string): Promise<any> {
    const url = `https://brasilapi.com.br/api/cnpj/v1/${cnpj}`;
    
    try {
      const response = await firstValueFrom(
        this.httpService.get(url, {
          timeout: 8000,
          headers: {
            'User-Agent': 'Rural-Producers-System/1.0',
          },
        })
      );
      
      return response.data;
    } catch (error) {
      this.logger.warn(`BrasilAPI falhou, tentando ReceitaWS: ${error.message}`);
      return this.fetchCnpjDataFallback(cnpj);
    }
  }

  private async fetchCnpjDataFallback(cnpj: string): Promise<any> {
    const url = `https://receitaws.com.br/v1/cnpj/${cnpj}`;
    
    const response = await firstValueFrom(
      this.httpService.get(url, {
        timeout: 8000,
        headers: {
          'User-Agent': 'Rural-Producers-System/1.0',
        },
      })
    );

    if (response.data.status === 'ERROR') {
      throw new Error(response.data.message || 'CNPJ não encontrado');
    }

    return response.data;
  }
}
