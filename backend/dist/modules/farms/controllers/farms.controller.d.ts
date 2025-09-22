import { FarmsService } from '../services/farms.service';
import { CreateFarmDto } from '../dto/create-farm.dto';
import { UpdateFarmDto } from '../dto/update-farm.dto';
export declare class FarmsController {
    private readonly farmsService;
    constructor(farmsService: FarmsService);
    create(createFarmDto: CreateFarmDto): Promise<import("../entities/farm.entity").Farm>;
    findAll(page?: number, limit?: number, search?: string, producerId?: string): Promise<{
        data: import("../entities/farm.entity").Farm[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    getStatistics(): Promise<{
        totalFarms: number;
        totalHectares: number;
        areaStatistics: {
            totalArea: number;
            cultivableArea: number;
            vegetationArea: number;
        };
        farmsByState: {
            state: any;
            count: number;
        }[];
    }>;
    findByProducer(producerId: string): Promise<import("../entities/farm.entity").Farm[]>;
    findOne(id: string): Promise<import("../entities/farm.entity").Farm>;
    update(id: string, updateFarmDto: UpdateFarmDto): Promise<import("../entities/farm.entity").Farm>;
    remove(id: string): Promise<void>;
}
