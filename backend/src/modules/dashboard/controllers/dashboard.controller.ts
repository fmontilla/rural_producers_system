import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { DashboardService } from '../services/dashboard.service';

@ApiTags('dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  @ApiOperation({ 
    summary: 'Obter dados completos do dashboard',
    description: 'Retorna todas as estatísticas consolidadas para o dashboard principal'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Dados do dashboard retornados com sucesso.',
    schema: {
      type: 'object',
      properties: {
        summary: {
          type: 'object',
          properties: {
            totalProducers: { type: 'number', example: 10 },
            totalFarms: { type: 'number', example: 25 },
            totalHectares: { type: 'number', example: 5000 },
            totalProductivity: { type: 'number', example: 15000 },
          }
        },
        landUse: {
          type: 'object',
          properties: {
            totalArea: { type: 'number', example: 5000 },
            cultivableArea: { type: 'number', example: 4000 },
            vegetationArea: { type: 'number', example: 1000 },
            cultivablePercentage: { type: 'number', example: 80 },
            vegetationPercentage: { type: 'number', example: 20 },
          }
        },
        distributions: {
          type: 'object',
          properties: {
            farmsByState: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  label: { type: 'string', example: 'SP' },
                  value: { type: 'number', example: 15 },
                  percentage: { type: 'number', example: 60 },
                }
              }
            },
            cultureTypes: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  label: { type: 'string', example: 'Soja' },
                  value: { type: 'number', example: 10 },
                  totalArea: { type: 'number', example: 500 },
                  percentage: { type: 'number', example: 50 },
                }
              }
            },
            landUseChart: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  label: { type: 'string', example: 'Área Agricultável' },
                  value: { type: 'number', example: 4000 },
                  percentage: { type: 'number', example: 80 },
                }
              }
            }
          }
        }
      }
    }
  })
  getDashboard() {
    return this.dashboardService.getDashboardStatistics();
  }

  @Get('activity')
  @ApiOperation({ 
    summary: 'Obter atividade recente',
    description: 'Retorna as últimas atividades registradas no sistema'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Atividade recente retornada com sucesso.' 
  })
  getRecentActivity() {
    return this.dashboardService.getRecentActivity();
  }
}
