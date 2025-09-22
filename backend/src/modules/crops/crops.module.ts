import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Crop } from './entities/crop.entity';
import { Farm } from '../farms/entities/farm.entity';
import { CropsController } from './controllers/crops.controller';
import { CropsService } from './services/crops.service';

@Module({
  imports: [TypeOrmModule.forFeature([Crop, Farm])],
  controllers: [CropsController],
  providers: [CropsService],
  exports: [CropsService],
})
export class CropsModule {}
