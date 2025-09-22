import React from 'react';
import styled from 'styled-components';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface ChartData {
  label: string;
  value: number;
  percentage: number;
  [key: string]: any;
}

interface ChartCardProps {
  title: string;
  data: ChartData[];
  colors?: string[];
}

const ChartContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.background.paper};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  box-shadow: ${({ theme }) => theme.shadows.md};
  border: 1px solid ${({ theme }) => theme.colors.grey[200]};
`;

const ChartTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.h5.fontSize};
  font-weight: ${({ theme }) => theme.typography.h5.fontWeight};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0 0 ${({ theme }) => theme.spacing.lg} 0;
  text-align: center;
`;

const ChartWrapper = styled.div`
  height: 300px;
  width: 100%;
`;

const NoDataMessage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: ${({ theme }) => theme.typography.body1.fontSize};
`;

const CustomTooltip = styled.div`
  background-color: ${({ theme }) => theme.colors.background.paper};
  border: 1px solid ${({ theme }) => theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing.sm};
  box-shadow: ${({ theme }) => theme.shadows.md};
`;

const TooltipLabel = styled.div`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const TooltipValue = styled.div`
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: ${({ theme }) => theme.typography.body2.fontSize};
`;

const DEFAULT_COLORS = [
  '#2E7D32', // Primary green
  '#66BB6A', // Light green
  '#FF8F00', // Secondary orange
  '#FFB74D', // Light orange
  '#2196F3', // Blue
  '#64B5F6', // Light blue
  '#9C27B0', // Purple
  '#BA68C8', // Light purple
];

const renderCustomTooltip = (props: any) => {
  if (props.active && props.payload && props.payload.length) {
    const data = props.payload[0].payload;
    return (
      <CustomTooltip>
        <TooltipLabel>{data.label}</TooltipLabel>
        <TooltipValue>
          Quantidade: {data.value}
        </TooltipValue>
        <TooltipValue>
          Percentual: {data.percentage}%
        </TooltipValue>
      </CustomTooltip>
    );
  }
  return null;
};

const ChartCard: React.FC<ChartCardProps> = ({
  title,
  data,
  colors = DEFAULT_COLORS,
}) => {
  if (!data || data.length === 0) {
    return (
      <ChartContainer>
        <ChartTitle>{title}</ChartTitle>
        <NoDataMessage>
          Nenhum dado disponível
        </NoDataMessage>
      </ChartContainer>
    );
  }

  return (
    <ChartContainer>
      <ChartTitle>{title}</ChartTitle>
      <ChartWrapper>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ percentage }) => `${percentage}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              nameKey="label"
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={colors[index % colors.length]} 
                />
              ))}
            </Pie>
            <Tooltip content={renderCustomTooltip} />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value, entry) => (
                <span style={{ color: entry.color }}>
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </ChartWrapper>
    </ChartContainer>
  );
};

export default ChartCard;
