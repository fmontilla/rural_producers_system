import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import styled from 'styled-components';
import { CreateProducerDto, UpdateProducerDto, Producer } from '../../../types';
import Input from '../../atoms/Input';
import FormInput from '../../atoms/FormInput';
import DocumentInput from '../../molecules/DocumentInput';
import Select from '../../atoms/Select';
import Button from '../../atoms/Button';
import { getErrorMessage } from '../../../utils/formHelpers';

interface ProducerFormProps {
  producer?: Producer;
  onSubmit: (data: any) => Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
}

const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  background-color: ${({ theme }) => theme.colors.background.paper};
  padding: ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.md};
`;

const FormTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.h4.fontSize};
  font-weight: ${({ theme }) => theme.typography.h4.fontWeight};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0 0 ${({ theme }) => theme.spacing.md} 0;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.lg};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const FullWidthField = styled.div`
  grid-column: 1 / -1;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  justify-content: flex-end;
  margin-top: ${({ theme }) => theme.spacing.lg};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

const schema = yup.object().shape({
  cpfCnpj: yup
    .string()
    .required('CPF/CNPJ é obrigatório')
    .matches(/^\d{11}$|^\d{14}$/, 'CPF deve ter 11 dígitos ou CNPJ 14 dígitos'),
  name: yup
    .string()
    .required('Nome é obrigatório')
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(255, 'Nome deve ter no máximo 255 caracteres'),
  email: yup
    .string()
    .email('E-mail inválido')
    .max(255, 'E-mail deve ter no máximo 255 caracteres'),
  phone: yup
    .string()
    .max(20, 'Telefone deve ter no máximo 20 caracteres'),
  type: yup
    .string()
    .oneOf(['INDIVIDUAL', 'COMPANY'], 'Tipo inválido')
    .required('Tipo é obrigatório'),
});

const typeOptions = [
  { value: 'INDIVIDUAL', label: 'Pessoa Física' },
  { value: 'COMPANY', label: 'Pessoa Jurídica' },
];

const ProducerForm: React.FC<ProducerFormProps> = ({
  producer,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<any>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      cpfCnpj: producer?.cpfCnpj || '',
      name: producer?.name || '',
      email: producer?.email || '',
      phone: producer?.phone || '',
      type: producer?.type || 'INDIVIDUAL',
    },
  });

  const watchedType = watch('type');

  // Atualizar formulário quando producer mudar
  useEffect(() => {
    if (producer) {
      reset({
        cpfCnpj: producer.cpfCnpj || '',
        name: producer.name || '',
        email: producer.email || '',
        phone: producer.phone || '',
        type: producer.type || 'INDIVIDUAL',
      });
    } else {
      reset({
        cpfCnpj: '',
        name: '',
        email: '',
        phone: '',
        type: 'INDIVIDUAL',
      });
    }
  }, [producer, reset]);

  const handleFormSubmit = async (data: any) => {
    try {
      await onSubmit(data);
    } catch (error) {
      console.error('Erro ao salvar produtor:', error);
    }
  };


  return (
    <FormContainer onSubmit={handleSubmit(handleFormSubmit)}>
      <FormTitle>
        {producer ? 'Editar Produtor' : 'Cadastrar Novo Produtor'}
      </FormTitle>

      <FormGrid>
        <div>
          <DocumentInput
            label="CPF/CNPJ"
            type={watchedType === 'INDIVIDUAL' ? 'cpf' : 'cnpj'}
            placeholder={watchedType === 'INDIVIDUAL' ? '000.000.000-00' : '00.000.000/0000-00'}
            value={watch('cpfCnpj') || ''}
            onChange={(value) => setValue('cpfCnpj', value.replace(/[^\d]/g, ''))}
            onValidationResult={(result) => {
              // Aqui podemos usar o resultado da validação se necessário
              console.log('Validation result:', result);
            }}
            error={getErrorMessage(errors.cpfCnpj)}
            required
          />
        </div>

        <div>
          <Select
            label="Tipo"
            value={watch('type')}
            onChange={(value) => setValue('type', value as 'INDIVIDUAL' | 'COMPANY')}
            options={typeOptions}
            error={getErrorMessage(errors.type)}
            required
            fullWidth
          />
        </div>

        <FullWidthField>
          <FormInput
            label="Nome"
            placeholder={watchedType === 'INDIVIDUAL' ? 'Nome completo' : 'Razão social'}
            {...register('name')}
            error={getErrorMessage(errors.name)}
            required
            fullWidth
          />
        </FullWidthField>

        <div>
          <FormInput
            label="E-mail"
            type="email"
            placeholder="email@exemplo.com"
            {...register('email')}
            error={getErrorMessage(errors.email)}
            fullWidth
          />
        </div>

        <div>
          <FormInput
            label="Telefone"
            type="tel"
            placeholder="(11) 99999-9999"
            {...register('phone')}
            error={getErrorMessage(errors.phone)}
            fullWidth
          />
        </div>
      </FormGrid>

      <ButtonGroup>
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
          >
            Cancelar
          </Button>
        )}
        <Button
          type="submit"
          loading={loading}
          disabled={loading}
        >
          {producer ? 'Atualizar' : 'Cadastrar'}
        </Button>
      </ButtonGroup>
    </FormContainer>
  );
};

export default ProducerForm;
