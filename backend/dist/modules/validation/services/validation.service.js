"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ValidationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidationService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
let ValidationService = ValidationService_1 = class ValidationService {
    constructor(httpService) {
        this.httpService = httpService;
        this.logger = new common_1.Logger(ValidationService_1.name);
    }
    async validateCpf(cpf) {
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
        }
        catch (error) {
            this.logger.error(`Erro na validação do CPF: ${error.message}`);
            return {
                valid: false,
                error: 'Erro interno na validação do CPF',
            };
        }
    }
    async validateCnpj(cnpj) {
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
            }
            catch (apiError) {
                this.logger.warn(`Erro na API externa do CNPJ: ${apiError.message}`);
                return {
                    valid: true,
                    formatted,
                    error: 'Validação local apenas - API externa indisponível',
                };
            }
        }
        catch (error) {
            this.logger.error(`Erro na validação do CNPJ: ${error.message}`);
            return {
                valid: false,
                error: 'Erro interno na validação do CNPJ',
            };
        }
    }
    cleanDocument(document) {
        return document.replace(/[^\d]/g, '');
    }
    validateCpfLocal(cpf) {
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
        if (remainder === 10 || remainder === 11)
            remainder = 0;
        if (remainder !== parseInt(cpf.substring(9, 10))) {
            return { valid: false, error: 'CPF inválido' };
        }
        sum = 0;
        for (let i = 1; i <= 10; i++) {
            sum += parseInt(cpf.substring(i - 1, i)) * (12 - i);
        }
        remainder = (sum * 10) % 11;
        if (remainder === 10 || remainder === 11)
            remainder = 0;
        if (remainder !== parseInt(cpf.substring(10, 11))) {
            return { valid: false, error: 'CPF inválido' };
        }
        return { valid: true };
    }
    validateCnpjLocal(cnpj) {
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
    formatCpf(cpf) {
        return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    }
    formatCnpj(cnpj) {
        return cnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
    }
    async fetchCnpjData(cnpj) {
        const url = `https://brasilapi.com.br/api/cnpj/v1/${cnpj}`;
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(url, {
                timeout: 8000,
                headers: {
                    'User-Agent': 'Rural-Producers-System/1.0',
                },
            }));
            return response.data;
        }
        catch (error) {
            this.logger.warn(`BrasilAPI falhou, tentando ReceitaWS: ${error.message}`);
            return this.fetchCnpjDataFallback(cnpj);
        }
    }
    async fetchCnpjDataFallback(cnpj) {
        const url = `https://receitaws.com.br/v1/cnpj/${cnpj}`;
        const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(url, {
            timeout: 8000,
            headers: {
                'User-Agent': 'Rural-Producers-System/1.0',
            },
        }));
        if (response.data.status === 'ERROR') {
            throw new Error(response.data.message || 'CNPJ não encontrado');
        }
        return response.data;
    }
};
exports.ValidationService = ValidationService;
exports.ValidationService = ValidationService = ValidationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], ValidationService);
//# sourceMappingURL=validation.service.js.map