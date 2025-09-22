import { Repository } from 'typeorm';
import { Crop } from '../entities/crop.entity';
import { Farm } from '../../farms/entities/farm.entity';
import { CreateCropDto } from '../dto/create-crop.dto';
import { UpdateCropDto } from '../dto/update-crop.dto';
interface FindAllOptions {
    page?: number;
    limit?: number;
    search?: string;
    farmId?: string;
    harvestYear?: number;
    cultureType?: string;
}
export declare class CropsService {
    private cropsRepository;
    private farmsRepository;
    constructor(cropsRepository: Repository<Crop>, farmsRepository: Repository<Farm>);
    create(createCropDto: CreateCropDto): Promise<Crop>;
    findAll(options?: FindAllOptions): Promise<{
        data: Crop[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<Crop>;
    update(id: string, updateCropDto: UpdateCropDto): Promise<Crop>;
    remove(id: string): Promise<void>;
    findByFarm(farmId: string): Promise<Crop[]>;
    findByHarvestYear(year: number): Promise<Crop[]>;
    getCultureStatistics(): Promise<{
        culture: any;
        count: number;
        totalArea: number;
    }[]>;
    getHarvestYearStatistics(): Promise<{
        year: number;
        count: number;
        totalArea: number;
    }[]>;
    getTotalProductivity(): Promise<number>;
    private validateCropData;
    validatePlantedArea(farmId: string, harvestYear: number, plantedArea: number, excludeId?: string): boolean;
    private isValidUUID;
}
export {};
