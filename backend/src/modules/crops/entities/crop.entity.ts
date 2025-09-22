import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Farm } from '../../farms/entities/farm.entity';

@Entity('crops')
export class Crop {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    name: 'harvest_year',
    type: 'int',
  })
  harvestYear: number;

  @Column({
    name: 'culture_type',
    length: 100,
  })
  cultureType: string;

  @Column({
    name: 'planted_area',
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  plantedArea: number;

  @Column({
    name: 'planted_date',
    type: 'date',
    nullable: true,
  })
  plantedDate: Date;

  @Column({
    name: 'harvest_date',
    type: 'date',
    nullable: true,
  })
  harvestDate: Date;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    comment: 'Produtividade estimada em toneladas'
  })
  productivity: number;

  @Column({ name: 'farm_id' })
  farmId: string;

  @ManyToOne(() => Farm, (farm) => farm.crops, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'farm_id' })
  farm: Farm;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
