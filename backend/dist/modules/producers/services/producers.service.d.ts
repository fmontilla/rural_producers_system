import { Repository } from 'typeorm';
import { Producer } from '../entities/producer.entity';
import { CreateProducerDto } from '../dto/create-producer.dto';
import { UpdateProducerDto } from '../dto/update-producer.dto';
interface FindAllOptions {
    page?: number;
    limit?: number;
    search?: string;
}
export declare class ProducersService {
    private producersRepository;
    constructor(producersRepository: Repository<Producer>);
    create(createProducerDto: CreateProducerDto): Promise<Producer>;
    findAll(options?: FindAllOptions): Promise<{
        data: Producer[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<Producer>;
    update(id: string, updateProducerDto: UpdateProducerDto): Promise<Producer>;
    remove(id: string): Promise<void>;
    findByCpfCnpj(cpfCnpj: string): Promise<Producer | null>;
    private validateCpfCnpj;
    private isValidCPF;
    private isValidCNPJ;
    private isValidUUID;
}
export {};
