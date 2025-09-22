import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { RootState, AppDispatch } from '../../store';
import { fetchDashboardStatistics } from '../../store/slices/dashboardSlice';
import Button from '../../components/atoms/Button';
import ChartCard from '../../components/molecules/ChartCard';

const DashboardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
`;

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.typography.h3.fontSize};
  font-weight: ${({ theme }) => theme.typography.h3.fontWeight};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const StatCard = styled.div`
  background-color: ${({ theme }) => theme.colors.background.paper};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  box-shadow: ${({ theme }) => theme.shadows.md};
  border: 1px solid ${({ theme }) => theme.colors.grey[200]};
`;

const StatValue = styled.div`
  font-size: ${({ theme }) => theme.typography.h2.fontSize};
  font-weight: ${({ theme }) => theme.typography.h2.fontWeight};
  color: ${({ theme }) => theme.colors.primary.main};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const StatLabel = styled.div`
  font-size: ${({ theme }) => theme.typography.body1.fontSize};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xxl};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xxl};
  color: ${({ theme }) => theme.colors.error};
`;

const WelcomeSection = styled.div`
  background-color: ${({ theme }) => theme.colors.background.paper};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  box-shadow: ${({ theme }) => theme.shadows.md};
  border: 1px solid ${({ theme }) => theme.colors.grey[200]};
  text-align: center;
`;

const WelcomeTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.h4.fontSize};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const WelcomeText = styled.p`
  font-size: ${({ theme }) => theme.typography.body1.fontSize};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  line-height: 1.6;
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const Dashboard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { statistics, loading, error } = useSelector((state: RootState) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboardStatistics());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchDashboardStatistics());
  };

  if (loading) {
    return (
      <DashboardContainer>
        <PageTitle>Dashboard</PageTitle>
        <LoadingMessage>Carregando estatísticas...</LoadingMessage>
      </DashboardContainer>
    );
  }

  if (error) {
    return (
      <DashboardContainer>
        <PageTitle>Dashboard</PageTitle>
        <ErrorMessage>
          Erro ao carregar dados: {error}
          <br />
          <Button onClick={handleRefresh} variant="outline" size="small">
            Tentar novamente
          </Button>
        </ErrorMessage>
      </DashboardContainer>
    );
  }

  return (
    <DashboardContainer>
      <PageTitle>Dashboard</PageTitle>
      
      {!statistics ? (
        <WelcomeSection>
          <WelcomeTitle>🌾 Bem-vindo ao Sistema de Produtores Rurais!</WelcomeTitle>
          <WelcomeText>
            Sistema completo para gerenciamento de produtores rurais, fazendas e culturas plantadas.
            Aqui você pode cadastrar produtores, gerenciar propriedades, registrar safras e acompanhar 
            estatísticas em tempo real.
          </WelcomeText>
          <Button onClick={handleRefresh}>
            Carregar Dados do Dashboard
          </Button>
        </WelcomeSection>
      ) : (
        <>
          <StatsGrid>
            <StatCard>
              <StatValue>{statistics.summary.totalProducers}</StatValue>
              <StatLabel>Total de Produtores</StatLabel>
            </StatCard>
            
            <StatCard>
              <StatValue>{statistics.summary.totalFarms}</StatValue>
              <StatLabel>Total de Fazendas</StatLabel>
            </StatCard>
            
            <StatCard>
              <StatValue>{statistics.summary.totalHectares.toLocaleString()} ha</StatValue>
              <StatLabel>Total de Hectares</StatLabel>
            </StatCard>
            
            <StatCard>
              <StatValue>{statistics.summary.totalProductivity.toLocaleString()} t</StatValue>
              <StatLabel>Produtividade Total</StatLabel>
            </StatCard>
          </StatsGrid>

          <StatsGrid>
            <StatCard>
              <StatValue>{statistics.landUse.cultivablePercentage}%</StatValue>
              <StatLabel>Área Agricultável</StatLabel>
            </StatCard>
            
            <StatCard>
              <StatValue>{statistics.landUse.vegetationPercentage}%</StatValue>
              <StatLabel>Área de Vegetação</StatLabel>
            </StatCard>
            
            <StatCard>
              <StatValue>{statistics.metrics.averageFarmSize} ha</StatValue>
              <StatLabel>Tamanho Médio das Fazendas</StatLabel>
            </StatCard>
            
            <StatCard>
              <StatValue>{statistics.metrics.farmsPerProducer}</StatValue>
              <StatLabel>Fazendas por Produtor</StatLabel>
            </StatCard>
          </StatsGrid>

          <ChartsGrid>
            <ChartCard
              title="Distribuição por Estado"
              data={statistics.distributions.farmsByState}
            />
            
            <ChartCard
              title="Tipos de Cultura"
              data={statistics.distributions.cultureTypes}
            />
            
            <ChartCard
              title="Uso do Solo"
              data={statistics.distributions.landUseChart}
            />
          </ChartsGrid>
        </>
      )}
    </DashboardContainer>
  );
};

export default Dashboard;
