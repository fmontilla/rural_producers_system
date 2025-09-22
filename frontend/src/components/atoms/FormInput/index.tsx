import React, { forwardRef } from 'react';
import styled, { css } from 'styled-components';

interface FormInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const InputContainer = styled.div<{ fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  
  ${({ fullWidth }) =>
    fullWidth &&
    css`
      width: 100%;
    `}
`;

const Label = styled.label<{ required?: boolean }>`
  font-size: ${({ theme }) => theme.typography.body2.fontSize};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text.primary};
  
  ${({ required }) =>
    required &&
    css`
      &::after {
        content: ' *';
        color: ${({ theme }) => theme.colors.error};
      }
    `}
`;

const StyledInput = styled.input<{ 
  error?: boolean; 
  fullWidth?: boolean;
  size?: 'small' | 'medium' | 'large';
}>`
  border: 1px solid ${({ theme, error }) => 
    error ? theme.colors.error : theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: ${({ theme }) => theme.colors.background.paper};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: ${({ theme }) => theme.typography.body1.fontSize};
  transition: all 0.2s ease-in-out;
  
  ${({ size }) => {
    switch (size) {
      case 'small':
        return css`
          padding: 8px 12px;
          font-size: 0.875rem;
        `;
      case 'large':
        return css`
          padding: 16px 16px;
          font-size: 1.125rem;
        `;
      default:
        return css`
          padding: 12px 16px;
          font-size: 1rem;
        `;
    }
  }}

  ${({ fullWidth }) =>
    fullWidth &&
    css`
      width: 100%;
    `}

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary.main};
    box-shadow: 0 0 0 2px ${({ theme }) => `${theme.colors.primary.main}20`};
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

const ErrorMessage = styled.span`
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  color: ${({ theme }) => theme.colors.error};
  margin-top: ${({ theme }) => theme.spacing.xs};
`;

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(({
  label,
  error,
  fullWidth = false,
  size = 'medium',
  ...props
}, ref) => {
  return (
    <InputContainer fullWidth={fullWidth}>
      {label && (
        <Label required={props.required}>
          {label}
        </Label>
      )}
      <StyledInput
        ref={ref}
        {...props}
        size={size}
        error={!!error}
      />
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </InputContainer>
  );
});

FormInput.displayName = 'FormInput';

export default FormInput;
