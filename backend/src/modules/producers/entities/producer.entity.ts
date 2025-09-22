import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Farm } from '../../farms/entities/farm.entity';

@Entity('producers')
export class Producer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'cpf_cnpj', unique: true, length: 14 })
  cpfCnpj: string;

  @Column({ length: 255 })
  name: string;

  @Column({ length: 255, nullable: true })
  email: string;

  @Column({ length: 20, nullable: true })
  phone: string;

  @Column({
    type: 'enum',
    enum: ['INDIVIDUAL', 'COMPANY'],
    default: 'INDIVIDUAL',
  })
  type: 'INDIVIDUAL' | 'COMPANY';

  @OneToMany(() => Farm, (farm) => farm.producer, {
    cascade: true,
    eager: false,
  })
  farms: Farm[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
