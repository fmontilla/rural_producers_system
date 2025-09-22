import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Check,
} from 'typeorm';
import { Producer } from '../../producers/entities/producer.entity';
import { Crop } from '../../crops/entities/crop.entity';

@Entity('farms')
@Check('area_validation', '"cultivable_area" + "vegetation_area" <= "total_area"')
export class Farm {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  name: string;

  @Column({ length: 100 })
  city: string;

  @Column({ length: 2 })
  state: string;

  @Column({
    name: 'total_area',
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  totalArea: number;

  @Column({
    name: 'cultivable_area',
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  cultivableArea: number;

  @Column({
    name: 'vegetation_area',
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  vegetationArea: number;

  @Column({ name: 'producer_id' })
  producerId: string;

  @ManyToOne(() => Producer, (producer) => producer.farms, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'producer_id' })
  producer: Producer;

  @OneToMany(() => Crop, (crop) => crop.farm, {
    cascade: true,
    eager: false,
  })
  crops: Crop[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
