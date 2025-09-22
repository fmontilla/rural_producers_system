import React from 'react';
import styled from 'styled-components';
import { Crop } from '../../../types';
import Button from '../../atoms/Button';

interface CropsListProps {
  crops: Crop[];
  loading?: boolean;
  onEdit?: (crop: Crop) => void;
  onDelete?: (crop: Crop) => void;
  onView?: (crop: Crop) => void;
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

const CultureBadge = styled.span<{ culture: string }>`
  display: inline-block;
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  font-weight: 500;
  margin-right: ${({ theme }) => theme.spacing.xs};
  
  ${({ culture, theme }) => {
    switch (culture.toLowerCase()) {
      case 'soja':
        return `
          background-color: ${theme.colors.success}20;
          color: ${theme.colors.success};
        `;
      case 'milho':
        return `
          background-color: #FFB74D20;
          color: #F57C00;
        `;
      case 'café':
        return `
          background-color: #8D6E6320;
          color: #5D4037;
        `;
      case 'algodão':
        return `
          background-color: ${theme.colors.grey[300]};
          color: ${theme.colors.text.primary};
        `;
      case 'cana-de-açúcar':
        return `
          background-color: #4CAF5020;
          color: #2E7D32;
        `;
      default:
        return `
          background-color: ${theme.colors.info}20;
          color: ${theme.colors.info};
        `;
    }
  }}
`;

const YearBadge = styled.span`
  display: inline-block;
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  font-weight: 500;
  background-color: ${({ theme }) => theme.colors.primary.main}20;
  color: ${({ theme }) => theme.colors.primary.main};
`;

const FarmInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const ProducerInfo = styled.div`
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const formatDate = (dateString?: string) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('pt-BR');
};

const CropsList: React.FC<CropsListProps> = ({
  crops,
  loading = false,
  onEdit,
  onDelete,
  onView,
}) => {
  if (loading) {
    return (
      <ListContainer>
        <LoadingState>
          Carregando culturas...
        </LoadingState>
      </ListContainer>
    );
  }

  if (crops.length === 0) {
    return (
      <ListContainer>
        <EmptyState>
          <h3>Nenhuma cultura cadastrada</h3>
          <p>Clique em "Cadastrar Cultura" para adicionar a primeira.</p>
        </EmptyState>
      </ListContainer>
    );
  }

  return (
    <ListContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Cultura</TableHeaderCell>
            <TableHeaderCell>Ano/Safra</TableHeaderCell>
            <TableHeaderCell>Fazenda</TableHeaderCell>
            <TableHeaderCell>Área (ha)</TableHeaderCell>
            <TableHeaderCell>Produtividade</TableHeaderCell>
            <TableHeaderCell>Plantio</TableHeaderCell>
            <TableHeaderCell>Colheita</TableHeaderCell>
            <TableHeaderCell>Ações</TableHeaderCell>
          </TableRow>
        </TableHead>
        <tbody>
          {crops.map((crop) => (
            <TableRow key={crop.id}>
              <TableCell>
                <CultureBadge culture={crop.cultureType}>
                  {crop.cultureType}
                </CultureBadge>
              </TableCell>
              <TableCell>
                <YearBadge>{crop.harvestYear}</YearBadge>
              </TableCell>
              <TableCell>
                <FarmInfo>
                  <div><strong>{crop.farm?.name}</strong></div>
                  <div>{crop.farm?.city}/{crop.farm?.state}</div>
                  <ProducerInfo>
                    Produtor: {crop.farm?.producer?.name}
                  </ProducerInfo>
                </FarmInfo>
              </TableCell>
              <TableCell>
                <strong>{crop.plantedArea} ha</strong>
                {crop.farm && (
                  <div style={{ fontSize: '0.75rem', color: '#666' }}>
                    de {crop.farm.cultivableArea} ha agricultáveis
                  </div>
                )}
              </TableCell>
              <TableCell>
                {crop.productivity ? (
                  <div>
                    <strong>{crop.productivity}</strong>
                    <div style={{ fontSize: '0.75rem', color: '#666' }}>
                      un/ha
                    </div>
                  </div>
                ) : (
                  '-'
                )}
              </TableCell>
              <TableCell>
                {formatDate(crop.plantedDate)}
              </TableCell>
              <TableCell>
                {formatDate(crop.harvestDate)}
              </TableCell>
              <ActionsCell>
                <ButtonGroup>
                  {onView && (
                    <Button
                      size="small"
                      variant="text"
                      onClick={() => onView(crop)}
                    >
                      Ver
                    </Button>
                  )}
                  {onEdit && (
                    <Button
                      size="small"
                      variant="outline"
                      onClick={() => onEdit(crop)}
                    >
                      Editar
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      size="small"
                      variant="text"
                      onClick={() => onDelete(crop)}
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

export default CropsList;
