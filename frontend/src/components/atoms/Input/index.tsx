import React from 'react';
import styled, { css } from 'styled-components';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size'> {
  label?: string;
  onChange?: (value: string) => void;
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
  
  ${({ required, theme }) =>
    required &&
    css`
      &::after {
        content: '*';
        color: ${theme.colors.error};
        margin-left: 4px;
      }
    `}
`;

const StyledInput = styled.input<{
  $error?: boolean;
  $size?: 'small' | 'medium' | 'large';
}>`
  border: 2px solid ${({ theme }) => theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: ${({ theme }) => theme.colors.background.paper};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  transition: all 0.2s ease-in-out;
  
  &::placeholder {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary.main};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary.main}20;
  }
  
  &:disabled {
    background-color: ${({ theme }) => theme.colors.grey[100]};
    cursor: not-allowed;
    opacity: 0.7;
  }

  ${({ $error, theme }) =>
    $error &&
    css`
      border-color: ${theme.colors.error};
      
      &:focus {
        border-color: ${theme.colors.error};
        box-shadow: 0 0 0 3px ${theme.colors.error}20;
      }
    `}

  /* Sizes */
  ${({ $size, theme }) => {
    switch ($size) {
      case 'small':
        return css`
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          font-size: ${theme.typography.body2.fontSize};
          height: 32px;
        `;
      case 'large':
        return css`
          padding: ${theme.spacing.md} ${theme.spacing.lg};
          font-size: ${theme.typography.body1.fontSize};
          height: 48px;
        `;
      default:
        return css`
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          font-size: ${theme.typography.body1.fontSize};
          height: 40px;
        `;
    }
  }}
`;

const ErrorMessage = styled.span`
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  color: ${({ theme }) => theme.colors.error};
  margin-top: ${({ theme }) => theme.spacing.xs};
`;

const Input: React.FC<InputProps> = ({
  label,
  error,
  fullWidth = false,
  size = 'medium',
  onChange,
  ...props
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  // Separar as props customizadas das props HTML
  const { ...htmlProps } = props;

  return (
    <InputContainer fullWidth={fullWidth}>
      {label && (
        <Label required={props.required}>
          {label}
        </Label>
      )}
      <StyledInput
        {...htmlProps}
        $size={size}
        $error={!!error}
        onChange={handleChange}
      />
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </InputContainer>
  );
};

export default Input;
