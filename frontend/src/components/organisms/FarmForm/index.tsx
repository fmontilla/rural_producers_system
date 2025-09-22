import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import styled from 'styled-components';
import { Farm, CreateFarmDto, UpdateFarmDto, Producer } from '../../../types';
import Input from '../../atoms/Input';
import FormInput from '../../atoms/FormInput';
import Select from '../../atoms/Select';
import Button from '../../atoms/Button';
import { getErrorMessage } from '../../../utils/formHelpers';

interface FarmFormProps {
  farm?: Farm;
  onSubmit: (data: any) => Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
  producers: Producer[];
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

const AreaSection = styled.div`
  grid-column: 1 / -1;
  border: 1px solid ${({ theme }) => theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing.lg};
  background-color: ${({ theme }) => theme.colors.grey[50]};
`;

const SectionTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.h6.fontSize};
  font-weight: ${({ theme }) => theme.typography.h6.fontWeight};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0 0 ${({ theme }) => theme.spacing.md} 0;
`;

const AreaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing.md};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const AreaInfo = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.sm};
  background-color: ${({ theme }) => theme.colors.info}20;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.body2.fontSize};
  color: ${({ theme }) => theme.colors.info};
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
  name: yup
    .string()
    .required('Nome da fazenda é obrigatório')
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(255, 'Nome deve ter no máximo 255 caracteres'),
  city: yup
    .string()
    .required('Cidade é obrigatória')
    .min(2, 'Cidade deve ter pelo menos 2 caracteres')
    .max(100, 'Cidade deve ter no máximo 100 caracteres'),
  state: yup
    .string()
    .required('Estado é obrigatório')
    .length(2, 'Estado deve ter 2 caracteres (UF)')
    .matches(/^[A-Z]{2}$/, 'Estado deve ser uma UF válida (ex: SP, MG)'),
  totalArea: yup
    .number()
    .required('Área total é obrigatória')
    .min(0.1, 'Área total deve ser maior que 0'),
  cultivableArea: yup
    .number()
    .required('Área agricultável é obrigatória')
    .min(0, 'Área agricultável deve ser maior ou igual a 0'),
  vegetationArea: yup
    .number()
    .required('Área de vegetação é obrigatória')
    .min(0, 'Área de vegetação deve ser maior ou igual a 0'),
  producerId: yup
    .string()
    .required('Produtor é obrigatório'),
}).test('areas-validation', 'A soma das áreas não pode exceder a área total', function (values) {
  const { totalArea, cultivableArea, vegetationArea } = values;
  if (totalArea && cultivableArea !== undefined && vegetationArea !== undefined) {
    if (cultivableArea + vegetationArea > totalArea) {
      return this.createError({
        path: 'totalArea',
        message: 'A soma da área agricultável e vegetação não pode ser maior que a área total'
      });
    }
  }
  return true;
});

const brazilianStates = [
  { value: 'AC', label: 'Acre' },
  { value: 'AL', label: 'Alagoas' },
  { value: 'AP', label: 'Amapá' },
  { value: 'AM', label: 'Amazonas' },
  { value: 'BA', label: 'Bahia' },
  { value: 'CE', label: 'Ceará' },
  { value: 'DF', label: 'Distrito Federal' },
  { value: 'ES', label: 'Espírito Santo' },
  { value: 'GO', label: 'Goiás' },
  { value: 'MA', label: 'Maranhão' },
  { value: 'MT', label: 'Mato Grosso' },
  { value: 'MS', label: 'Mato Grosso do Sul' },
  { value: 'MG', label: 'Minas Gerais' },
  { value: 'PA', label: 'Pará' },
  { value: 'PB', label: 'Paraíba' },
  { value: 'PR', label: 'Paraná' },
  { value: 'PE', label: 'Pernambuco' },
  { value: 'PI', label: 'Piauí' },
  { value: 'RJ', label: 'Rio de Janeiro' },
  { value: 'RN', label: 'Rio Grande do Norte' },
  { value: 'RS', label: 'Rio Grande do Sul' },
  { value: 'RO', label: 'Rondônia' },
  { value: 'RR', label: 'Roraima' },
  { value: 'SC', label: 'Santa Catarina' },
  { value: 'SP', label: 'São Paulo' },
  { value: 'SE', label: 'Sergipe' },
  { value: 'TO', label: 'Tocantins' },
];

const FarmForm: React.FC<FarmFormProps> = ({
  farm,
  onSubmit,
  onCancel,
  loading = false,
  producers,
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
      name: farm?.name || '',
      city: farm?.city || '',
      state: farm?.state || '',
      totalArea: farm?.totalArea || '',
      cultivableArea: farm?.cultivableArea || '',
      vegetationArea: farm?.vegetationArea || '',
      producerId: farm?.producerId || '',
    },
  });

  const [producerOptions, setProducerOptions] = useState<Array<{value: string, label: string}>>([]);

  useEffect(() => {
    const options = producers.map(producer => ({
      value: producer.id,
      label: `${producer.name} (${producer.cpfCnpj})`,
    }));
    setProducerOptions(options);
  }, [producers]);

  // Atualizar formulário quando farm mudar
  useEffect(() => {
    if (farm) {
      reset({
        name: farm.name || '',
        city: farm.city || '',
        state: farm.state || '',
        totalArea: farm.totalArea?.toString() || '',
        cultivableArea: farm.cultivableArea?.toString() || '',
        vegetationArea: farm.vegetationArea?.toString() || '',
        producerId: farm.producerId?.toString() || '',
      });
    } else {
      reset({
        name: '',
        city: '',
        state: '',
        totalArea: '',
        cultivableArea: '',
        vegetationArea: '',
        producerId: '',
      });
    }
  }, [farm, reset]);

  const watchedAreas = watch(['totalArea', 'cultivableArea', 'vegetationArea']);
  const [totalArea, cultivableArea, vegetationArea] = watchedAreas;

  const usedArea = (parseFloat(cultivableArea) || 0) + (parseFloat(vegetationArea) || 0);
  const remainingArea = (parseFloat(totalArea) || 0) - usedArea;

  const handleFormSubmit = async (data: any) => {
    try {
      // Convert string values to numbers for areas
      const formattedData = {
        ...data,
        totalArea: parseFloat(data.totalArea),
        cultivableArea: parseFloat(data.cultivableArea),
        vegetationArea: parseFloat(data.vegetationArea),
      };
      await onSubmit(formattedData);
    } catch (error) {
      console.error('Erro ao salvar fazenda:', error);
    }
  };

  return (
    <FormContainer onSubmit={handleSubmit(handleFormSubmit)}>
      <FormTitle>
        {farm ? 'Editar Fazenda' : 'Cadastrar Nova Fazenda'}
      </FormTitle>

      <FormGrid>
        <FullWidthField>
          <FormInput
            label="Nome da Fazenda"
            placeholder="Ex: Fazenda Santa Rita"
            {...register('name')}
            error={getErrorMessage(errors.name)}
            required
            fullWidth
          />
        </FullWidthField>

        <div>
          <FormInput
            label="Cidade"
            placeholder="Ex: Uberlândia"
            {...register('city')}
            error={getErrorMessage(errors.city)}
            required
            fullWidth
          />
        </div>

        <div>
          <Select
            label="Estado (UF)"
            value={watch('state')}
            onChange={(value) => setValue('state', value)}
            options={brazilianStates}
            error={getErrorMessage(errors.state)}
            required
            fullWidth
            placeholder="Selecione o estado"
          />
        </div>

        <FullWidthField>
          <Select
            label="Produtor Responsável"
            value={watch('producerId')}
            onChange={(value) => setValue('producerId', value)}
            options={producerOptions}
            error={getErrorMessage(errors.producerId)}
            required
            fullWidth
            placeholder="Selecione o produtor"
          />
        </FullWidthField>

        <AreaSection>
          <SectionTitle>📏 Informações de Área (hectares)</SectionTitle>
          
          <AreaGrid>
            <div>
              <FormInput
                label="Área Total"
                type="number"
                step="0.01"
                placeholder="Ex: 500.00"
                {...register('totalArea')}
                error={getErrorMessage(errors.totalArea)}
                required
                fullWidth
              />
            </div>

            <div>
              <FormInput
                label="Área Agricultável"
                type="number"
                step="0.01"
                placeholder="Ex: 300.00"
                {...register('cultivableArea')}
                error={getErrorMessage(errors.cultivableArea)}
                required
                fullWidth
              />
            </div>

            <div>
              <FormInput
                label="Área de Vegetação"
                type="number"
                step="0.01"
                placeholder="Ex: 100.00"
                {...register('vegetationArea')}
                error={getErrorMessage(errors.vegetationArea)}
                required
                fullWidth
              />
            </div>
          </AreaGrid>

          {totalArea && (
            <AreaInfo>
              📊 <strong>Resumo das Áreas:</strong><br />
              Área Utilizada: {usedArea.toFixed(2)} ha<br />
              Área Restante: {remainingArea.toFixed(2)} ha<br />
              {remainingArea < 0 && (
                <span style={{ color: '#d32f2f' }}>
                  ⚠️ Atenção: A soma das áreas excede a área total!
                </span>
              )}
            </AreaInfo>
          )}
        </AreaSection>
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
          {farm ? 'Atualizar' : 'Cadastrar'}
        </Button>
      </ButtonGroup>
    </FormContainer>
  );
};

export default FarmForm;
