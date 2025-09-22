import { Farm } from '../../farms/entities/farm.entity';
export declare class Producer {
    id: string;
    cpfCnpj: string;
    name: string;
    email: string;
    phone: string;
    type: 'INDIVIDUAL' | 'COMPANY';
    farms: Farm[];
    createdAt: Date;
    updatedAt: Date;
}
