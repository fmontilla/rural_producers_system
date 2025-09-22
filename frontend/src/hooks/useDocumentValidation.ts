import { useState, useCallback } from 'react';
import { api } from '../services/api';

interface CpfValidationResult {
  valid: boolean;
  formatted?: string;
  error?: string;
}

interface CnpjValidationResult {
  valid: boolean;
  formatted?: string;
  companyName?: string;
  situation?: string;
  type?: string;
  error?: string;
}

interface ValidationState {
  isValidating: boolean;
  lastValidated: string | null;
  result: CpfValidationResult | CnpjValidationResult | null;
}

export const useDocumentValidation = () => {
  const [validationState, setValidationState] = useState<ValidationState>({
    isValidating: false,
    lastValidated: null,
    result: null,
  });

  const validateCpf = useCallback(async (cpf: string): Promise<CpfValidationResult> => {
    if (!cpf || cpf.length < 11) {
      return { valid: false, error: 'CPF incompleto' };
    }

    const cleanCpf = cpf.replace(/[^\d]/g, '');
    
    if (validationState.lastValidated === cleanCpf && validationState.result) {
      return validationState.result as CpfValidationResult;
    }

    setValidationState({
      isValidating: true,
      lastValidated: cleanCpf,
      result: null,
    });

    try {
      const response = await api.get(`/validation/cpf/${cleanCpf}`);
      const result = response.data;

      setValidationState({
        isValidating: false,
        lastValidated: cleanCpf,
        result,
      });

      return result;
    } catch (error) {
      const errorResult = {
        valid: false,
        error: 'Erro ao validar CPF. Tente novamente.',
      };

      setValidationState({
        isValidating: false,
        lastValidated: cleanCpf,
        result: errorResult,
      });

      return errorResult;
    }
  }, [validationState.lastValidated, validationState.result]);

  const validateCnpj = useCallback(async (cnpj: string): Promise<CnpjValidationResult> => {
    if (!cnpj || cnpj.length < 14) {
      return { valid: false, error: 'CNPJ incompleto' };
    }

    const cleanCnpj = cnpj.replace(/[^\d]/g, '');
    
    if (validationState.lastValidated === cleanCnpj && validationState.result) {
      return validationState.result as CnpjValidationResult;
    }

    setValidationState({
      isValidating: true,
      lastValidated: cleanCnpj,
      result: null,
    });

    try {
      const response = await api.get(`/validation/cnpj/${cleanCnpj}`);
      const result = response.data;

      setValidationState({
        isValidating: false,
        lastValidated: cleanCnpj,
        result,
      });

      return result;
    } catch (error) {
      const errorResult = {
        valid: false,
        error: 'Erro ao validar CNPJ. Tente novamente.',
      };

      setValidationState({
        isValidating: false,
        lastValidated: cleanCnpj,
        result: errorResult,
      });

      return errorResult;
    }
  }, [validationState.lastValidated, validationState.result]);

  const clearValidation = useCallback(() => {
    setValidationState({
      isValidating: false,
      lastValidated: null,
      result: null,
    });
  }, []);

  return {
    validateCpf,
    validateCnpj,
    clearValidation,
    isValidating: validationState.isValidating,
    lastResult: validationState.result,
  };
};
