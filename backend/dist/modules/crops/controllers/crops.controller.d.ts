import { CropsService } from '../services/crops.service';
import { CreateCropDto } from '../dto/create-crop.dto';
import { UpdateCropDto } from '../dto/update-crop.dto';
export declare class CropsController {
    private readonly cropsService;
    constructor(cropsService: CropsService);
    create(createCropDto: CreateCropDto): Promise<import("../entities/crop.entity").Crop>;
    findAll(page?: number, limit?: number, search?: string, farmId?: string, harvestYear?: number, cultureType?: string): Promise<{
        data: import("../entities/crop.entity").Crop[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    getStatistics(): Promise<{
        cultureStatistics: {
            culture: any;
            count: number;
            totalArea: number;
        }[];
        harvestYearStatistics: {
            year: number;
            count: number;
            totalArea: number;
        }[];
        totalProductivity: number;
    }>;
    findByFarm(farmId: string): Promise<import("../entities/crop.entity").Crop[]>;
    findByHarvestYear(year: number): Promise<import("../entities/crop.entity").Crop[]>;
    findOne(id: string): Promise<import("../entities/crop.entity").Crop>;
    update(id: string, updateCropDto: UpdateCropDto): Promise<import("../entities/crop.entity").Crop>;
    remove(id: string): Promise<void>;
}
