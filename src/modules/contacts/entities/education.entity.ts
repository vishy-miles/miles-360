import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { Contact } from './contact.entity';

@Entity()
export class Education extends BaseEntity {
  @Column({ type: 'varchar', length: 100 })
  institution: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  degree: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  field_of_study: string;

  @Column({ type: 'date', nullable: true })
  start_date: Date;

  @Column({ type: 'date', nullable: true })
  end_date: Date;

  @Column({ type: 'boolean', default: false })
  is_current: boolean;

  @Column({ type: 'varchar', length: 255, nullable: true })
  description: string;

  @Column({ type: 'integer' })
  contact_id: number;

  @ManyToOne(() => Contact, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'contact_id' })
  contact: Contact;
}
