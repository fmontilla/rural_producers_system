import { Producer } from '../../producers/entities/producer.entity';
import { Crop } from '../../crops/entities/crop.entity';
export declare class Farm {
    id: string;
    name: string;
    city: string;
    state: string;
    totalArea: number;
    cultivableArea: number;
    vegetationArea: number;
    producerId: string;
    producer: Producer;
    crops: Crop[];
    createdAt: Date;
    updatedAt: Date;
}
