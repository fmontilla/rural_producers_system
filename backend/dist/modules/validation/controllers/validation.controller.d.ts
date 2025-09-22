import { ValidationService, CpfValidationResult, CnpjValidationResult } from '../services/validation.service';
export declare class ValidationController {
    private readonly validationService;
    constructor(validationService: ValidationService);
    validateCpf(cpf: string): Promise<CpfValidationResult>;
    validateCnpj(cnpj: string): Promise<CnpjValidationResult>;
}
