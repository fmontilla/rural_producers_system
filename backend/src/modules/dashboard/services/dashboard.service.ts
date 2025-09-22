import { Injectable } from '@nestjs/common';
import { ProducersService } from '../../producers/services/producers.service';
import { FarmsService } from '../../farms/services/farms.service';
import { CropsService } from '../../crops/services/crops.service';

@Injectable()
export class DashboardService {
  constructor(
    private readonly producersService: ProducersService,
    private readonly farmsService: FarmsService,
    private readonly cropsService: CropsService,
  ) {}

  async getDashboardStatistics() {
    const [
      totalProducers,
      totalFarms,
      totalHectares,
      totalProductivity,
      areaStatistics,
      farmsByState,
      cultureStatistics,
      harvestYearStatistics,
    ] = await Promise.all([
      this.getProducersCount(),
      this.farmsService.getTotalFarmsCount(),
      this.farmsService.getTotalHectares(),
      this.cropsService.getTotalProductivity(),
      this.farmsService.getAreaStatistics(),
      this.farmsService.getFarmsByState(),
      this.cropsService.getCultureStatistics(),
      this.cropsService.getHarvestYearStatistics(),
    ]);

    return {
      summary: {
        totalProducers,
        totalFarms,
        totalHectares,
        totalProductivity,
      },
      
      landUse: {
        totalArea: areaStatistics.totalArea,
        cultivableArea: areaStatistics.cultivableArea,
        vegetationArea: areaStatistics.vegetationArea,
        cultivablePercentage: areaStatistics.totalArea > 0 
          ? Math.round((areaStatistics.cultivableArea / areaStatistics.totalArea) * 100)
          : 0,
        vegetationPercentage: areaStatistics.totalArea > 0
          ? Math.round((areaStatistics.vegetationArea / areaStatistics.totalArea) * 100) 
          : 0,
      },
      
      distributions: {
        farmsByState: farmsByState.map(item => ({
          label: item.state,
          value: item.count,
          percentage: totalFarms > 0 ? Math.round((item.count / totalFarms) * 100) : 0,
        })),
        
        cultureTypes: cultureStatistics.map(item => ({
          label: item.culture,
          value: item.count,
          totalArea: item.totalArea,
          percentage: cultureStatistics.reduce((sum, c) => sum + c.count, 0) > 0
            ? Math.round((item.count / cultureStatistics.reduce((sum, c) => sum + c.count, 0)) * 100)
            : 0,
        })),
        
        landUseChart: [
          {
            label: 'Área Agricultável',
            value: areaStatistics.cultivableArea,
            percentage: areaStatistics.totalArea > 0 
              ? Math.round((areaStatistics.cultivableArea / areaStatistics.totalArea) * 100)
              : 0,
          },
          {
            label: 'Área de Vegetação',
            value: areaStatistics.vegetationArea,
            percentage: areaStatistics.totalArea > 0
              ? Math.round((areaStatistics.vegetationArea / areaStatistics.totalArea) * 100)
              : 0,
          },
        ],
      },
      
      harvestYears: harvestYearStatistics,
      
      metrics: {
        averageFarmSize: totalFarms > 0 ? Math.round((totalHectares / totalFarms) * 100) / 100 : 0,
        averageProductivityPerHectare: areaStatistics.cultivableArea > 0 
          ? Math.round((totalProductivity / areaStatistics.cultivableArea) * 100) / 100 
          : 0,
        farmsPerProducer: totalProducers > 0 ? Math.round((totalFarms / totalProducers) * 100) / 100 : 0,
      },
    };
  }

  private async getProducersCount(): Promise<number> {
    const result = await this.producersService.findAll({ page: 1, limit: 1 });
    return result.total;
  }

  async getRecentActivity() {
    const [recentProducers, recentFarms, recentCrops] = await Promise.all([
      this.producersService.findAll({ page: 1, limit: 5 }),
      this.farmsService.findAll({ page: 1, limit: 5 }),
      this.cropsService.findAll({ page: 1, limit: 5 }),
    ]);

    return {
      recentProducers: recentProducers.data.map(p => ({
        id: p.id,
        name: p.name,
        type: p.type,
        createdAt: p.createdAt,
      })),
      
      recentFarms: recentFarms.data.map(f => ({
        id: f.id,
        name: f.name,
        city: f.city,
        state: f.state,
        totalArea: f.totalArea,
        producerName: f.producer?.name,
        createdAt: f.createdAt,
      })),
      
      recentCrops: recentCrops.data.map(c => ({
        id: c.id,
        cultureType: c.cultureType,
        harvestYear: c.harvestYear,
        plantedArea: c.plantedArea,
        farmName: c.farm?.name,
        producerName: c.farm?.producer?.name,
        createdAt: c.createdAt,
      })),
    };
  }
}
