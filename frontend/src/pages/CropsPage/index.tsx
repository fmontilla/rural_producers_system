import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { RootState, AppDispatch } from '../../store';
import { 
  fetchCrops, 
  createCrop, 
  updateCrop, 
  deleteCrop 
} from '../../store/slices/cropsSlice';
import { fetchFarms } from '../../store/slices/farmsSlice';
import { addNotification } from '../../store/slices/uiSlice';
import { CreateCropDto, UpdateCropDto, Crop } from '../../types';
import Button from '../../components/atoms/Button';
import Input from '../../components/atoms/Input';
import Select from '../../components/atoms/Select';
import CropForm from '../../components/organisms/CropForm';
import CropsList from '../../components/organisms/CropsList';

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};
`;

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.typography.h3.fontSize};
  font-weight: ${({ theme }) => theme.typography.h3.fontWeight};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0;
`;

const SearchContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  align-items: center;
  flex-wrap: wrap;
`;

const FilterContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  align-items: center;
  flex-wrap: wrap;
  padding: ${({ theme }) => theme.spacing.lg};
  background-color: ${({ theme }) => theme.colors.background.paper};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

const Modal = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
  align-items: center;
  justify-content: center;
  z-index: ${({ theme }) => theme.zIndex.modal};
  padding: ${({ theme }) => theme.spacing.lg};
`;

const ModalContent = styled.div`
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
`;

const StatsCard = styled.div`
  background-color: ${({ theme }) => theme.colors.background.paper};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  border: 1px solid ${({ theme }) => theme.colors.grey[200]};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const StatValue = styled.div`
  font-size: ${({ theme }) => theme.typography.h4.fontSize};
  font-weight: ${({ theme }) => theme.typography.h4.fontWeight};
  color: ${({ theme }) => theme.colors.primary.main};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const StatLabel = styled.div`
  font-size: ${({ theme }) => theme.typography.body2.fontSize};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const cultureOptions = [
  { value: '', label: 'Todas as culturas' },
  { value: 'Soja', label: 'Soja' },
  { value: 'Milho', label: 'Milho' },
  { value: 'Café', label: 'Café' },
  { value: 'Algodão', label: 'Algodão' },
  { value: 'Cana-de-açúcar', label: 'Cana-de-açúcar' },
  { value: 'Feijão', label: 'Feijão' },
  { value: 'Arroz', label: 'Arroz' },
  { value: 'Trigo', label: 'Trigo' },
  { value: 'Outros', label: 'Outros' },
];

const yearOptions = [
  { value: '', label: 'Todos os anos' },
  { value: '2024', label: '2024' },
  { value: '2023', label: '2023' },
  { value: '2022', label: '2022' },
  { value: '2021', label: '2021' },
];

const CropsPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { crops, loading, error, statistics } = useSelector((state: RootState) => state.crops);
  const { farms } = useSelector((state: RootState) => state.farms);
  
  const [showForm, setShowForm] = useState(false);
  const [editingCrop, setEditingCrop] = useState<Crop | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCulture, setSelectedCulture] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedFarm, setSelectedFarm] = useState('');

  useEffect(() => {
    dispatch(fetchCrops({ 
      search: searchTerm,
      cultureType: selectedCulture,
      harvestYear: selectedYear ? parseInt(selectedYear) : undefined,
      farmId: selectedFarm,
    }));
  }, [dispatch, searchTerm, selectedCulture, selectedYear, selectedFarm]);

  useEffect(() => {
    // Carregar fazendas para os filtros e formulário
    dispatch(fetchFarms({}));
  }, [dispatch]);

  const handleCreateCrop = async (data: CreateCropDto) => {
    try {
      await dispatch(createCrop(data)).unwrap();
      dispatch(addNotification({
        message: 'Cultura cadastrada com sucesso!',
        type: 'success',
      }));
      setShowForm(false);
    } catch (error) {
      dispatch(addNotification({
        message: 'Erro ao cadastrar cultura',
        type: 'error',
      }));
    }
  };

  const handleUpdateCrop = async (data: UpdateCropDto) => {
    if (!editingCrop) return;
    
    try {
      await dispatch(updateCrop({ 
        id: editingCrop.id, 
        data 
      })).unwrap();
      dispatch(addNotification({
        message: 'Cultura atualizada com sucesso!',
        type: 'success',
      }));
      setEditingCrop(null);
      setShowForm(false);
    } catch (error) {
      dispatch(addNotification({
        message: 'Erro ao atualizar cultura',
        type: 'error',
      }));
    }
  };

  const handleDeleteCrop = async (crop: Crop) => {
    if (window.confirm(`Tem certeza que deseja excluir a cultura "${crop.cultureType} ${crop.harvestYear}"?`)) {
      try {
        await dispatch(deleteCrop(crop.id)).unwrap();
        dispatch(addNotification({
          message: 'Cultura excluída com sucesso!',
          type: 'success',
        }));
      } catch (error) {
        dispatch(addNotification({
          message: 'Erro ao excluir cultura',
          type: 'error',
        }));
      }
    }
  };

  const handleEdit = (crop: Crop) => {
    setEditingCrop(crop);
    setShowForm(true);
  };

  const handleNewCrop = () => {
    setEditingCrop(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingCrop(null);
  };

  const farmOptions = [
    { value: '', label: 'Todas as fazendas' },
    ...farms.map(farm => ({
      value: farm.id,
      label: `${farm.name} (${farm.city}/${farm.state})`,
    }))
  ];

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Culturas / Safras</PageTitle>
        <SearchContainer>
          <Button onClick={handleNewCrop}>
            Cadastrar Cultura
          </Button>
        </SearchContainer>
      </PageHeader>

      {statistics && (
        <StatsGrid>
          <StatsCard>
            <StatValue>{crops.length}</StatValue>
            <StatLabel>Total de Culturas</StatLabel>
          </StatsCard>
          <StatsCard>
            <StatValue>{statistics.cultureStatistics?.length || 0}</StatValue>
            <StatLabel>Tipos de Cultura</StatLabel>
          </StatsCard>
          <StatsCard>
            <StatValue>
              {crops.reduce((sum, crop) => sum + crop.plantedArea, 0).toLocaleString('pt-BR')} ha
            </StatValue>
            <StatLabel>Área Total Plantada</StatLabel>
          </StatsCard>
          <StatsCard>
            <StatValue>
              {statistics.totalProductivity?.toFixed(1) || '0.0'}
            </StatValue>
            <StatLabel>Produtividade Total</StatLabel>
          </StatsCard>
        </StatsGrid>
      )}

      <FilterContainer>
        <Input
          placeholder="Buscar por cultura..."
          value={searchTerm}
          onChange={setSearchTerm}
          size="medium"
        />
        
        <Select
          placeholder="Filtrar por cultura"
          value={selectedCulture}
          onChange={setSelectedCulture}
          options={cultureOptions}
          size="medium"
        />
        
        <Select
          placeholder="Filtrar por ano"
          value={selectedYear}
          onChange={setSelectedYear}
          options={yearOptions}
          size="medium"
        />
        
        <Select
          placeholder="Filtrar por fazenda"
          value={selectedFarm}
          onChange={setSelectedFarm}
          options={farmOptions}
          size="medium"
        />

        {(searchTerm || selectedCulture || selectedYear || selectedFarm) && (
          <Button
            variant="outline"
            size="small"
            onClick={() => {
              setSearchTerm('');
              setSelectedCulture('');
              setSelectedYear('');
              setSelectedFarm('');
            }}
          >
            Limpar Filtros
          </Button>
        )}
      </FilterContainer>

      <CropsList
        crops={crops}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDeleteCrop}
      />

      <Modal isOpen={showForm}>
        <ModalContent>
          <CropForm
            crop={editingCrop || undefined}
            onSubmit={editingCrop ? handleUpdateCrop : handleCreateCrop}
            onCancel={handleCloseForm}
            loading={loading}
            farms={farms}
          />
        </ModalContent>
      </Modal>

      {error && (
        <div style={{ color: 'red', textAlign: 'center' }}>
          Erro: {error}
        </div>
      )}
    </PageContainer>
  );
};

export default CropsPage;