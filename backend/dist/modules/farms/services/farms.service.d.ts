import { Repository } from 'typeorm';
import { Farm } from '../entities/farm.entity';
import { Producer } from '../../producers/entities/producer.entity';
import { CreateFarmDto } from '../dto/create-farm.dto';
import { UpdateFarmDto } from '../dto/update-farm.dto';
interface FindAllOptions {
    page?: number;
    limit?: number;
    search?: string;
    producerId?: string;
}
export declare class FarmsService {
    private farmsRepository;
    private producersRepository;
    constructor(farmsRepository: Repository<Farm>, producersRepository: Repository<Producer>);
    create(createFarmDto: CreateFarmDto): Promise<Farm>;
    findAll(options?: FindAllOptions): Promise<{
        data: Farm[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<Farm>;
    update(id: string, updateFarmDto: UpdateFarmDto): Promise<Farm>;
    remove(id: string): Promise<void>;
    findByProducer(producerId: string): Promise<Farm[]>;
    getTotalFarmsCount(): Promise<number>;
    getTotalHectares(): Promise<number>;
    getAreaStatistics(): Promise<{
        totalArea: number;
        cultivableArea: number;
        vegetationArea: number;
    }>;
    getFarmsByState(): Promise<{
        state: any;
        count: number;
    }[]>;
    private validateAreaConstraints;
    private validateFarmData;
    private isValidState;
    private isValidUUID;
}
export {};
