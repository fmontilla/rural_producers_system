import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import styled from 'styled-components';
import { Crop, CreateCropDto, UpdateCropDto, Farm } from '../../../types';
import Input from '../../atoms/Input';
import FormInput from '../../atoms/FormInput';
import Select from '../../atoms/Select';
import Button from '../../atoms/Button';
import { getErrorMessage } from '../../../utils/formHelpers';

interface CropFormProps {
  crop?: Crop;
  onSubmit: (data: any) => Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
  farms: Farm[];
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

const CropSection = styled.div`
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

const CropInfo = styled.div`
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
  harvestYear: yup
    .number()
    .required('Ano da safra é obrigatório')
    .min(2020, 'Ano deve ser a partir de 2020')
    .max(2030, 'Ano deve ser até 2030'),
  cultureType: yup
    .string()
    .required('Tipo de cultura é obrigatório')
    .min(2, 'Tipo de cultura deve ter pelo menos 2 caracteres'),
  plantedArea: yup
    .number()
    .required('Área plantada é obrigatória')
    .min(0.1, 'Área plantada deve ser maior que 0'),
  plantedDate: yup
    .string()
    .optional(),
  harvestDate: yup
    .string()
    .optional(),
  productivity: yup
    .number()
    .optional()
    .min(0, 'Produtividade deve ser maior ou igual a 0'),
  farmId: yup
    .string()
    .required('Fazenda é obrigatória'),
});

const cultureOptions = [
  { value: 'Soja', label: 'Soja' },
  { value: 'Milho', label: 'Milho' },
  { value: 'Café', label: 'Café' },
  { value: 'Algodão', label: 'Algodão' },
  { value: 'Cana-de-açúcar', label: 'Cana-de-açúcar' },
  { value: 'Feijão', label: 'Feijão' },
  { value: 'Arroz', label: 'Arroz' },
  { value: 'Trigo', label: 'Trigo' },
  { value: 'Mandioca', label: 'Mandioca' },
  { value: 'Banana', label: 'Banana' },
  { value: 'Laranja', label: 'Laranja' },
  { value: 'Outros', label: 'Outros' },
];

const CropForm: React.FC<CropFormProps> = ({
  crop,
  onSubmit,
  onCancel,
  loading = false,
  farms,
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
      harvestYear: crop?.harvestYear || new Date().getFullYear(),
      cultureType: crop?.cultureType || '',
      plantedArea: crop?.plantedArea || '',
      plantedDate: crop?.plantedDate ? crop.plantedDate.split('T')[0] : '',
      harvestDate: crop?.harvestDate ? crop.harvestDate.split('T')[0] : '',
      productivity: crop?.productivity || '',
      farmId: crop?.farmId || '',
    },
  });

  const [farmOptions, setFarmOptions] = useState<Array<{value: string, label: string}>>([]);
  const [selectedFarm, setSelectedFarm] = useState<Farm | null>(null);

  useEffect(() => {
    const options = farms.map(farm => ({
      value: farm.id,
      label: `${farm.name} (${farm.city}/${farm.state}) - ${farm.cultivableArea} ha`,
    }));
    setFarmOptions(options);
  }, [farms]);

  const watchedFarmId = watch('farmId');
  const watchedPlantedArea = watch('plantedArea');

  useEffect(() => {
    if (watchedFarmId) {
      const farm = farms.find(f => f.id === watchedFarmId);
      setSelectedFarm(farm || null);
    }
  }, [watchedFarmId, farms]);

  // Atualizar formulário quando crop mudar
  useEffect(() => {
    if (crop) {
      reset({
        harvestYear: crop.harvestYear || new Date().getFullYear(),
        cultureType: crop.cultureType || '',
        plantedArea: crop.plantedArea?.toString() || '',
        plantedDate: crop.plantedDate ? crop.plantedDate.split('T')[0] : '',
        harvestDate: crop.harvestDate ? crop.harvestDate.split('T')[0] : '',
        productivity: crop.productivity?.toString() || '',
        farmId: crop.farmId?.toString() || '',
      });
    } else {
      reset({
        harvestYear: new Date().getFullYear(),
        cultureType: '',
        plantedArea: '',
        plantedDate: '',
        harvestDate: '',
        productivity: '',
        farmId: '',
      });
    }
  }, [crop, reset]);

  const handleFormSubmit = async (data: any) => {
    try {
      const formattedData = {
        ...data,
        harvestYear: parseInt(data.harvestYear),
        plantedArea: parseFloat(data.plantedArea),
        productivity: data.productivity ? parseFloat(data.productivity) : undefined,
        plantedDate: data.plantedDate || undefined,
        harvestDate: data.harvestDate || undefined,
      };
      await onSubmit(formattedData);
    } catch (error) {
      console.error('Erro ao salvar cultura:', error);
    }
  };

  const isAreaExceeded = selectedFarm && watchedPlantedArea && 
    parseFloat(watchedPlantedArea) > selectedFarm.cultivableArea;

  return (
    <FormContainer onSubmit={handleSubmit(handleFormSubmit)}>
      <FormTitle>
        {crop ? 'Editar Cultura/Safra' : 'Cadastrar Nova Cultura/Safra'}
      </FormTitle>

      <FormGrid>
        <div>
          <FormInput
            label="Ano da Safra"
            type="number"
            placeholder="Ex: 2024"
            {...register('harvestYear')}
            error={getErrorMessage(errors.harvestYear)}
            required
            fullWidth
          />
        </div>

        <div>
          <Select
            label="Tipo de Cultura"
            value={watch('cultureType')}
            onChange={(value) => setValue('cultureType', value)}
            options={cultureOptions}
            error={getErrorMessage(errors.cultureType)}
            required
            fullWidth
            placeholder="Selecione a cultura"
          />
        </div>

        <FullWidthField>
          <Select
            label="Fazenda"
            value={watch('farmId')}
            onChange={(value) => setValue('farmId', value)}
            options={farmOptions}
            error={getErrorMessage(errors.farmId)}
            required
            fullWidth
            placeholder="Selecione a fazenda"
          />
        </FullWidthField>

        <CropSection>
          <SectionTitle>🌾 Informações da Cultura</SectionTitle>
          
          <FormGrid>
            <div>
              <FormInput
                label="Área Plantada (ha)"
                type="number"
                step="0.01"
                placeholder="Ex: 150.00"
                {...register('plantedArea')}
                error={getErrorMessage(errors.plantedArea)}
                required
                fullWidth
              />
            </div>

            <div>
              <FormInput
                label="Produtividade (un/ha)"
                type="number"
                step="0.01"
                placeholder="Ex: 60.5"
                {...register('productivity')}
                error={getErrorMessage(errors.productivity)}
                fullWidth
              />
            </div>

            <div>
              <FormInput
                label="Data de Plantio"
                type="date"
                {...register('plantedDate')}
                error={getErrorMessage(errors.plantedDate)}
                fullWidth
              />
            </div>

            <div>
              <FormInput
                label="Data de Colheita"
                type="date"
                {...register('harvestDate')}
                error={getErrorMessage(errors.harvestDate)}
                fullWidth
              />
            </div>
          </FormGrid>

          {selectedFarm && (
            <CropInfo>
              🏞️ <strong>Fazenda Selecionada:</strong><br />
              Nome: {selectedFarm.name}<br />
              Localização: {selectedFarm.city}/{selectedFarm.state}<br />
              Área Agricultável: {selectedFarm.cultivableArea} ha<br />
              {watchedPlantedArea && (
                <>
                  Área Plantada: {watchedPlantedArea} ha<br />
                  {isAreaExceeded && (
                    <span style={{ color: '#d32f2f' }}>
                      ⚠️ Atenção: Área plantada excede a área agricultável da fazenda!
                    </span>
                  )}
                </>
              )}
            </CropInfo>
          )}
        </CropSection>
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
          disabled={loading || isAreaExceeded}
        >
          {crop ? 'Atualizar' : 'Cadastrar'}
        </Button>
      </ButtonGroup>
    </FormContainer>
  );
};

export default CropForm;
