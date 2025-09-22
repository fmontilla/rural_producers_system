import { ProducersService } from '../services/producers.service';
import { CreateProducerDto } from '../dto/create-producer.dto';
import { UpdateProducerDto } from '../dto/update-producer.dto';
export declare class ProducersController {
    private readonly producersService;
    constructor(producersService: ProducersService);
    create(createProducerDto: CreateProducerDto): Promise<import("../entities/producer.entity").Producer>;
    findAll(page?: string, limit?: string, search?: string): Promise<{
        data: import("../entities/producer.entity").Producer[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<import("../entities/producer.entity").Producer>;
    update(id: string, updateProducerDto: UpdateProducerDto): Promise<import("../entities/producer.entity").Producer>;
    remove(id: string): Promise<void>;
}
