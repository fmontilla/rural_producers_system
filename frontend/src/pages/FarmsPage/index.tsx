import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { RootState, AppDispatch } from '../../store';
import { 
  fetchFarms, 
  createFarm, 
  updateFarm, 
  deleteFarm 
} from '../../store/slices/farmsSlice';
import { fetchProducers } from '../../store/slices/producersSlice';
import { addNotification } from '../../store/slices/uiSlice';
import { CreateFarmDto, UpdateFarmDto, Farm } from '../../types';
import Button from '../../components/atoms/Button';
import Input from '../../components/atoms/Input';
import Select from '../../components/atoms/Select';
import FarmForm from '../../components/organisms/FarmForm';
import FarmsList from '../../components/organisms/FarmsList';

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
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
`;

const stateOptions = [
  { value: '', label: 'Todos os estados' },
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

const FarmsPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { farms, loading, error } = useSelector((state: RootState) => state.farms);
  const { producers } = useSelector((state: RootState) => state.producers);
  
  const [showForm, setShowForm] = useState(false);
  const [editingFarm, setEditingFarm] = useState<Farm | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedProducer, setSelectedProducer] = useState('');

  useEffect(() => {
    dispatch(fetchFarms({ 
      search: searchTerm,
      state: selectedState,
      producerId: selectedProducer,
    }));
  }, [dispatch, searchTerm, selectedState, selectedProducer]);

  useEffect(() => {
    // Carregar produtores para os filtros e formulário
    dispatch(fetchProducers({}));
  }, [dispatch]);

  const handleCreateFarm = async (data: CreateFarmDto) => {
    try {
      await dispatch(createFarm(data)).unwrap();
      dispatch(addNotification({
        message: 'Fazenda cadastrada com sucesso!',
        type: 'success',
      }));
      setShowForm(false);
    } catch (error) {
      dispatch(addNotification({
        message: 'Erro ao cadastrar fazenda',
        type: 'error',
      }));
    }
  };

  const handleUpdateFarm = async (data: UpdateFarmDto) => {
    if (!editingFarm) return;
    
    try {
      await dispatch(updateFarm({ 
        id: editingFarm.id, 
        data 
      })).unwrap();
      dispatch(addNotification({
        message: 'Fazenda atualizada com sucesso!',
        type: 'success',
      }));
      setEditingFarm(null);
      setShowForm(false);
    } catch (error) {
      dispatch(addNotification({
        message: 'Erro ao atualizar fazenda',
        type: 'error',
      }));
    }
  };

  const handleDeleteFarm = async (farm: Farm) => {
    if (window.confirm(`Tem certeza que deseja excluir a fazenda "${farm.name}"?`)) {
      try {
        await dispatch(deleteFarm(farm.id)).unwrap();
        dispatch(addNotification({
          message: 'Fazenda excluída com sucesso!',
          type: 'success',
        }));
      } catch (error) {
        dispatch(addNotification({
          message: 'Erro ao excluir fazenda',
          type: 'error',
        }));
      }
    }
  };

  const handleEdit = (farm: Farm) => {
    setEditingFarm(farm);
    setShowForm(true);
  };

  const handleNewFarm = () => {
    setEditingFarm(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingFarm(null);
  };

  const producerOptions = [
    { value: '', label: 'Todos os produtores' },
    ...producers.map(producer => ({
      value: producer.id,
      label: `${producer.name} (${producer.cpfCnpj})`,
    }))
  ];

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Fazendas / Propriedades</PageTitle>
        <SearchContainer>
          <Button onClick={handleNewFarm}>
            Cadastrar Fazenda
          </Button>
        </SearchContainer>
      </PageHeader>

      <FilterContainer>
        <Input
          placeholder="Buscar por nome, cidade..."
          value={searchTerm}
          onChange={setSearchTerm}
          size="medium"
        />
        
        <Select
          placeholder="Filtrar por estado"
          value={selectedState}
          onChange={setSelectedState}
          options={stateOptions}
          size="medium"
        />
        
        <Select
          placeholder="Filtrar por produtor"
          value={selectedProducer}
          onChange={setSelectedProducer}
          options={producerOptions}
          size="medium"
        />

        {(searchTerm || selectedState || selectedProducer) && (
          <Button
            variant="outline"
            size="small"
            onClick={() => {
              setSearchTerm('');
              setSelectedState('');
              setSelectedProducer('');
            }}
          >
            Limpar Filtros
          </Button>
        )}
      </FilterContainer>

      <FarmsList
        farms={farms}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDeleteFarm}
      />

      <Modal isOpen={showForm}>
        <ModalContent>
          <FarmForm
            farm={editingFarm || undefined}
            onSubmit={editingFarm ? handleUpdateFarm : handleCreateFarm}
            onCancel={handleCloseForm}
            loading={loading}
            producers={producers}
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

export default FarmsPage;