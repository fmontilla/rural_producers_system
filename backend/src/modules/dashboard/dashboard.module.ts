import { Module } from '@nestjs/common';
import { DashboardController } from './controllers/dashboard.controller';
import { DashboardService } from './services/dashboard.service';
import { ProducersModule } from '../producers/producers.module';
import { FarmsModule } from '../farms/farms.module';
import { CropsModule } from '../crops/crops.module';

@Module({
  imports: [ProducersModule, FarmsModule, CropsModule],
  controllers: [DashboardController],
  providers: [DashboardService],
  exports: [DashboardService],
})
export class DashboardModule {}
