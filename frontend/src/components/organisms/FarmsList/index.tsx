import React from 'react';
import styled from 'styled-components';
import { Farm } from '../../../types';
import Button from '../../atoms/Button';

interface FarmsListProps {
  farms: Farm[];
  loading?: boolean;
  onEdit?: (farm: Farm) => void;
  onDelete?: (farm: Farm) => void;
  onView?: (farm: Farm) => void;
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

const AreaBadge = styled.span<{ type: 'total' | 'cultivable' | 'vegetation' }>`
  display: inline-block;
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  font-weight: 500;
  margin-right: ${({ theme }) => theme.spacing.xs};
  
  ${({ type, theme }) => {
    switch (type) {
      case 'total':
        return `
          background-color: ${theme.colors.primary.main}20;
          color: ${theme.colors.primary.main};
        `;
      case 'cultivable':
        return `
          background-color: ${theme.colors.success}20;
          color: ${theme.colors.success};
        `;
      case 'vegetation':
        return `
          background-color: ${theme.colors.info}20;
          color: ${theme.colors.info};
        `;
      default:
        return '';
    }
  }}
`;

const LocationInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const ProducerInfo = styled.div`
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const FarmsList: React.FC<FarmsListProps> = ({
  farms,
  loading = false,
  onEdit,
  onDelete,
  onView,
}) => {
  if (loading) {
    return (
      <ListContainer>
        <LoadingState>
          Carregando fazendas...
        </LoadingState>
      </ListContainer>
    );
  }

  if (farms.length === 0) {
    return (
      <ListContainer>
        <EmptyState>
          <h3>Nenhuma fazenda cadastrada</h3>
          <p>Clique em "Cadastrar Fazenda" para adicionar a primeira.</p>
        </EmptyState>
      </ListContainer>
    );
  }

  return (
    <ListContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Fazenda</TableHeaderCell>
            <TableHeaderCell>Localização</TableHeaderCell>
            <TableHeaderCell>Produtor</TableHeaderCell>
            <TableHeaderCell>Áreas (ha)</TableHeaderCell>
            <TableHeaderCell>Culturas</TableHeaderCell>
            <TableHeaderCell>Ações</TableHeaderCell>
          </TableRow>
        </TableHead>
        <tbody>
          {farms.map((farm) => (
            <TableRow key={farm.id}>
              <TableCell>
                <strong>{farm.name}</strong>
              </TableCell>
              <TableCell>
                <LocationInfo>
                  <div>{farm.city}, {farm.state}</div>
                </LocationInfo>
              </TableCell>
              <TableCell>
                <div>{farm.producer?.name}</div>
                <ProducerInfo>
                  {farm.producer?.type === 'INDIVIDUAL' ? 'Pessoa Física' : 'Pessoa Jurídica'}
                </ProducerInfo>
              </TableCell>
              <TableCell>
                <div>
                  <AreaBadge type="total">
                    Total: {farm.totalArea} ha
                  </AreaBadge>
                </div>
                <div>
                  <AreaBadge type="cultivable">
                    Agricultável: {farm.cultivableArea} ha
                  </AreaBadge>
                </div>
                <div>
                  <AreaBadge type="vegetation">
                    Vegetação: {farm.vegetationArea} ha
                  </AreaBadge>
                </div>
              </TableCell>
              <TableCell>
                {farm.crops?.length || 0}
              </TableCell>
              <ActionsCell>
                <ButtonGroup>
                  {onView && (
                    <Button
                      size="small"
                      variant="text"
                      onClick={() => onView(farm)}
                    >
                      Ver
                    </Button>
                  )}
                  {onEdit && (
                    <Button
                      size="small"
                      variant="outline"
                      onClick={() => onEdit(farm)}
                    >
                      Editar
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      size="small"
                      variant="text"
                      onClick={() => onDelete(farm)}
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

export default FarmsList;
