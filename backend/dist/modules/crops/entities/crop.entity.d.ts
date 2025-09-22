import { Farm } from '../../farms/entities/farm.entity';
export declare class Crop {
    id: string;
    harvestYear: number;
    cultureType: string;
    plantedArea: number;
    plantedDate: Date;
    harvestDate: Date;
    productivity: number;
    farmId: string;
    farm: Farm;
    createdAt: Date;
    updatedAt: Date;
}
