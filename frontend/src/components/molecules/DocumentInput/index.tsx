import React, { useState, useEffect, useCallback } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { useDocumentValidation } from '../../../hooks/useDocumentValidation';

interface DocumentInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onValidationResult?: (result: any) => void;
  type: 'cpf' | 'cnpj';
  placeholder?: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
}

const pulse = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.5; }
  100% { opacity: 1; }
`;

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  position: relative;
`;

const Label = styled.label<{ required?: boolean }>`
  font-size: ${({ theme }) => theme.typography.body2.fontSize};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text.primary};
  
  ${({ required, theme }) =>
    required &&
    css`
      &::after {
        content: ' *';
        color: ${theme.colors.error};
      }
    `}
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const StyledInput = styled.input<{
  $hasValidation?: boolean;
  $isValid?: boolean;
  $isValidating?: boolean;
  $error?: boolean;
}>`
  width: 100%;
  padding: 12px 16px;
  padding-right: ${({ $hasValidation }) => $hasValidation ? '48px' : '16px'};
  border: 2px solid ${({ theme, $isValid, $error }) => {
    if ($error) return theme.colors.error;
    if ($isValid === true) return theme.colors.success;
    if ($isValid === false) return theme.colors.error;
    return theme.colors.grey[300];
  }};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: ${({ theme }) => theme.colors.background.paper};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: ${({ theme }) => theme.typography.body1.fontSize};
  transition: all 0.2s ease-in-out;

  ${({ $isValidating }) =>
    $isValidating &&
    css`
      animation: ${pulse} 1.5s ease-in-out infinite;
    `}

  &:focus {
    outline: none;
    border-color: ${({ theme, $isValid, $error }) => {
      if ($error) return theme.colors.error;
      if ($isValid === true) return theme.colors.success;
      if ($isValid === false) return theme.colors.error;
      return theme.colors.primary.main;
    }};
    box-shadow: 0 0 0 3px ${({ theme, $isValid, $error }) => {
      if ($error) return `${theme.colors.error}20`;
      if ($isValid === true) return `${theme.colors.success}20`;
      if ($isValid === false) return `${theme.colors.error}20`;
      return `${theme.colors.primary.main}20`;
    }};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.grey[100]};
    cursor: not-allowed;
    opacity: 0.6;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

const ValidationIcon = styled.div<{
  $isValid?: boolean;
  $isValidating?: boolean;
}>`
  position: absolute;
  right: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  
  ${({ $isValidating }) =>
    $isValidating &&
    css`
      animation: ${pulse} 1s ease-in-out infinite;
    `}
`;

const ValidationMessage = styled.div<{ $isValid?: boolean }>`
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  color: ${({ theme, $isValid }) =>
    $isValid === true ? theme.colors.success : theme.colors.error};
  margin-top: ${({ theme }) => theme.spacing.xs};
  min-height: 16px;
`;

const CompanyInfo = styled.div`
  margin-top: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.sm};
  background-color: ${({ theme }) => theme.colors.success}10;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  border-left: 4px solid ${({ theme }) => theme.colors.success};
`;

const CompanyName = styled.div`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const CompanyDetail = styled.div`
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const DocumentInput: React.FC<DocumentInputProps> = ({
  label,
  value,
  onChange,
  onValidationResult,
  type,
  placeholder,
  required = false,
  error,
  disabled = false,
}) => {
  const { validateCpf, validateCnpj, isValidating, clearValidation } = useDocumentValidation();
  const [validationResult, setValidationResult] = useState<any>(null);
  const [debouncedValue, setDebouncedValue] = useState(value);

  // Debounce para evitar muitas validações
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, 500);

    return () => clearTimeout(timer);
  }, [value]);

  // Validação automática quando o valor muda
  useEffect(() => {
    if (debouncedValue && debouncedValue.replace(/[^\d]/g, '').length >= (type === 'cpf' ? 11 : 14)) {
      handleValidation(debouncedValue);
    } else {
      setValidationResult(null);
      clearValidation();
    }
  }, [debouncedValue, type]);

  const handleValidation = useCallback(async (document: string) => {
    try {
      const result = type === 'cpf' 
        ? await validateCpf(document)
        : await validateCnpj(document);
      
      setValidationResult(result);
      if (onValidationResult) {
        onValidationResult(result);
      }
    } catch (error) {
      console.error('Erro na validação:', error);
    }
  }, [type, validateCpf, validateCnpj, onValidationResult]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    let formattedValue = inputValue;

    // Formatação automática durante a digitação
    if (type === 'cpf') {
      formattedValue = formatCpf(inputValue);
    } else {
      formattedValue = formatCnpj(inputValue);
    }

    onChange(formattedValue);
  };

  const formatCpf = (cpf: string) => {
    const numbers = cpf.replace(/[^\d]/g, '');
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    }
    return cpf;
  };

  const formatCnpj = (cnpj: string) => {
    const numbers = cnpj.replace(/[^\d]/g, '');
    if (numbers.length <= 14) {
      return numbers.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
    }
    return cnpj;
  };

  const getValidationIcon = () => {
    if (isValidating) {
      return '🔄';
    }
    if (validationResult?.valid === true) {
      return '✅';
    }
    if (validationResult?.valid === false) {
      return '❌';
    }
    return null;
  };

  const getValidationMessage = () => {
    if (error) return error;
    if (isValidating) return 'Validando...';
    if (validationResult?.error) return validationResult.error;
    if (validationResult?.valid === true) {
      return type === 'cpf' ? 'CPF válido' : 'CNPJ válido';
    }
    return '';
  };

  const shouldShowCompanyInfo = () => {
    return type === 'cnpj' && 
           validationResult?.valid === true && 
           validationResult?.companyName;
  };

  return (
    <InputContainer>
      <Label required={required}>{label}</Label>
      
      <InputWrapper>
        <StyledInput
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          disabled={disabled}
          $hasValidation={true}
          $isValid={validationResult?.valid}
          $isValidating={isValidating}
          $error={!!error || validationResult?.valid === false}
          maxLength={type === 'cpf' ? 14 : 18}
        />
        
        {(isValidating || validationResult !== null) && (
          <ValidationIcon
            $isValid={validationResult?.valid}
            $isValidating={isValidating}
          >
            {getValidationIcon()}
          </ValidationIcon>
        )}
      </InputWrapper>

      <ValidationMessage $isValid={validationResult?.valid}>
        {getValidationMessage()}
      </ValidationMessage>

      {shouldShowCompanyInfo() && (
        <CompanyInfo>
          <CompanyName>
            🏢 {validationResult.companyName}
          </CompanyName>
          <CompanyDetail>
            Situação: {validationResult.situation} | Tipo: {validationResult.type}
          </CompanyDetail>
        </CompanyInfo>
      )}
    </InputContainer>
  );
};

export default DocumentInput;
