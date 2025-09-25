import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity } from 'typeorm';

@Entity()
export class Client extends BaseEntity {
  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  //to handle configs for google meets, call dates, etc to be considered from lead table or lead program interest table
  @Column({ type: 'jsonb', nullable: true })
  configuration: Record<string, any>;
}
