import { HttpService } from '@nestjs/axios';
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
export declare class ValidationService {
    private readonly httpService;
    private readonly logger;
    constructor(httpService: HttpService);
    validateCpf(cpf: string): Promise<CpfValidationResult>;
    validateCnpj(cnpj: string): Promise<CnpjValidationResult>;
    private cleanDocument;
    private validateCpfLocal;
    private validateCnpjLocal;
    private formatCpf;
    private formatCnpj;
    private fetchCnpjData;
    private fetchCnpjDataFallback;
}
