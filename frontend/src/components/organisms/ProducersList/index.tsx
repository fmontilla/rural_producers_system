import React from 'react';
import styled from 'styled-components';
import { Producer } from '../../../types';
import Button from '../../atoms/Button';

interface ProducersListProps {
  producers: Producer[];
  loading?: boolean;
  onEdit?: (producer: Producer) => void;
  onDelete?: (producer: Producer) => void;
  onView?: (producer: Producer) => void;
}

const ListContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.background.paper};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.md};
  overflow: hidden;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHead = styled.thead`
  background-color: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.primary.contrastText};
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.background.paper};
    
    th {
      color: ${({ theme }) => theme.colors.text.primary};
    }
  }
`;

const TableRow = styled.tr`
  &:nth-child(even) {
    background-color: ${({ theme }) => theme.colors.grey[50]};
  }
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.grey[100]};
  }
`;

const TableHeaderCell = styled.th`
  padding: ${({ theme }) => theme.spacing.md};
  text-align: left;
  font-weight: 500;
  font-size: ${({ theme }) => theme.typography.body2.fontSize};
`;

const TableCell = styled.td`
  padding: ${({ theme }) => theme.spacing.md};
  border-bottom: 1px solid ${({ theme }) => theme.colors.grey[200]};
  font-size: ${({ theme }) => theme.typography.body2.fontSize};
`;

const TypeBadge = styled.span<{ type: string }>`
  display: inline-block;
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  font-weight: 500;
  
  ${({ type, theme }) =>
    type === 'INDIVIDUAL'
      ? `
          background-color: ${theme.colors.info}20;
          color: ${theme.colors.info};
        `
      : `
          background-color: ${theme.colors.secondary.main}20;
          color: ${theme.colors.secondary.dark};
        `}
`;

const ActionsCell = styled(TableCell)`
  white-space: nowrap;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const EmptyState = styled.div`
  padding: ${({ theme }) => theme.spacing.xxl};
  text-align: center;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const LoadingState = styled.div`
  padding: ${({ theme }) => theme.spacing.xxl};
  text-align: center;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const formatCpfCnpj = (cpfCnpj: string) => {
  if (cpfCnpj.length === 11) {
    return cpfCnpj.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  } else {
    return cpfCnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  }
};

const ProducersList: React.FC<ProducersListProps> = ({
  producers,
  loading = false,
  onEdit,
  onDelete,
  onView,
}) => {
  if (loading) {
    return (
      <ListContainer>
        <LoadingState>
          Carregando produtores...
        </LoadingState>
      </ListContainer>
    );
  }

  if (producers.length === 0) {
    return (
      <ListContainer>
        <EmptyState>
          <h3>Nenhum produtor cadastrado</h3>
          <p>Clique em "Cadastrar Produtor" para adicionar o primeiro.</p>
        </EmptyState>
      </ListContainer>
    );
  }

  return (
    <ListContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Nome</TableHeaderCell>
            <TableHeaderCell>CPF/CNPJ</TableHeaderCell>
            <TableHeaderCell>Tipo</TableHeaderCell>
            <TableHeaderCell>E-mail</TableHeaderCell>
            <TableHeaderCell>Telefone</TableHeaderCell>
            <TableHeaderCell>Fazendas</TableHeaderCell>
            <TableHeaderCell>Ações</TableHeaderCell>
          </TableRow>
        </TableHead>
        <tbody>
          {producers.map((producer) => (
            <TableRow key={producer.id}>
              <TableCell>
                <strong>{producer.name}</strong>
              </TableCell>
              <TableCell>
                {formatCpfCnpj(producer.cpfCnpj)}
              </TableCell>
              <TableCell>
                <TypeBadge type={producer.type}>
                  {producer.type === 'INDIVIDUAL' ? 'Pessoa Física' : 'Pessoa Jurídica'}
                </TypeBadge>
              </TableCell>
              <TableCell>
                {producer.email || '-'}
              </TableCell>
              <TableCell>
                {producer.phone || '-'}
              </TableCell>
              <TableCell>
                {producer.farms?.length || 0}
              </TableCell>
              <ActionsCell>
                <ButtonGroup>
                  {onView && (
                    <Button
                      size="small"
                      variant="text"
                      onClick={() => onView(producer)}
                    >
                      Ver
                    </Button>
                  )}
                  {onEdit && (
                    <Button
                      size="small"
                      variant="outline"
                      onClick={() => onEdit(producer)}
                    >
                      Editar
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      size="small"
                      variant="text"
                      onClick={() => onDelete(producer)}
                    >
                      Excluir
                    </Button>
                  )}
                </ButtonGroup>
              </ActionsCell>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </ListContainer>
  );
};

export default ProducersList;
