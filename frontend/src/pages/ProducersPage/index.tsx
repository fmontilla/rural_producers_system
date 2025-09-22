import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { RootState, AppDispatch } from '../../store';
import { 
  fetchProducers, 
  createProducer, 
  updateProducer, 
  deleteProducer 
} from '../../store/slices/producersSlice';
import { addNotification } from '../../store/slices/uiSlice';
import { CreateProducerDto, UpdateProducerDto, Producer } from '../../types';
import Button from '../../components/atoms/Button';
import Input from '../../components/atoms/Input';
import ProducerForm from '../../components/organisms/ProducerForm';
import ProducersList from '../../components/organisms/ProducersList';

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
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
`;

const ProducersPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { producers, loading, error } = useSelector((state: RootState) => state.producers);
  
  const [showForm, setShowForm] = useState(false);
  const [editingProducer, setEditingProducer] = useState<Producer | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchProducers({ search: searchTerm }));
  }, [dispatch, searchTerm]);

  const handleCreateProducer = async (data: CreateProducerDto) => {
    try {
      await dispatch(createProducer(data)).unwrap();
      dispatch(addNotification({
        message: 'Produtor cadastrado com sucesso!',
        type: 'success',
      }));
      setShowForm(false);
    } catch (error) {
      dispatch(addNotification({
        message: 'Erro ao cadastrar produtor',
        type: 'error',
      }));
    }
  };

  const handleUpdateProducer = async (data: UpdateProducerDto) => {
    if (!editingProducer) return;
    
    try {
      await dispatch(updateProducer({ 
        id: editingProducer.id, 
        data 
      })).unwrap();
      dispatch(addNotification({
        message: 'Produtor atualizado com sucesso!',
        type: 'success',
      }));
      setEditingProducer(null);
      setShowForm(false);
    } catch (error) {
      dispatch(addNotification({
        message: 'Erro ao atualizar produtor',
        type: 'error',
      }));
    }
  };

  const handleDeleteProducer = async (producer: Producer) => {
    if (window.confirm(`Tem certeza que deseja excluir o produtor "${producer.name}"?`)) {
      try {
        await dispatch(deleteProducer(producer.id)).unwrap();
        dispatch(addNotification({
          message: 'Produtor excluído com sucesso!',
          type: 'success',
        }));
      } catch (error) {
        dispatch(addNotification({
          message: 'Erro ao excluir produtor',
          type: 'error',
        }));
      }
    }
  };

  const handleEdit = (producer: Producer) => {
    setEditingProducer(producer);
    setShowForm(true);
  };

  const handleNewProducer = () => {
    setEditingProducer(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProducer(null);
  };

  const handleSearch = (value: string) => {
    setSearchTerm(value);
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Produtores Rurais</PageTitle>
        <SearchContainer>
          <Input
            placeholder="Buscar por nome, CPF/CNPJ..."
            value={searchTerm}
            onChange={handleSearch}
            size="medium"
          />
          <Button onClick={handleNewProducer}>
            Cadastrar Produtor
          </Button>
        </SearchContainer>
      </PageHeader>

      <ProducersList
        producers={producers}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDeleteProducer}
      />

      <Modal isOpen={showForm}>
        <ModalContent>
          <ProducerForm
            producer={editingProducer || undefined}
            onSubmit={editingProducer ? handleUpdateProducer : handleCreateProducer}
            onCancel={handleCloseForm}
            loading={loading}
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

export default ProducersPage;
