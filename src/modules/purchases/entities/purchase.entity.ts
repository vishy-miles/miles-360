import { ClientAwareEntity } from 'src/common/entities/client_aware.entity';
import { Program } from 'src/modules/programs/entities/program.entity';
import {
  Entity,
  OneToMany,
  Column,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { PurchaseType } from '../enums/purchase_type.enum';
import { Transaction } from './transaction.entity';
import { LeadProgramInterest } from 'src/modules/leads/entities/lead_program_interest.entity';

@Entity()
export class Purchase extends ClientAwareEntity {
  @Index()
  @ManyToOne(() => Program)
  @JoinColumn({ name: 'program_id' })
  program: Program;

  @Column({ type: 'integer', nullable: true })
  program_id: number;

  //   @OneToMany(
  //     () => MaterialStatus,
  //     (materialStatus) => materialStatus.purchase,
  //     { cascade: true },
  //   )
  //   materials: MaterialStatus[];

  @Column({ type: 'numeric', default: 0, precision: 10, scale: 2 })
  paid_amount: number;

  @Column({ type: 'numeric', default: 0, precision: 10, scale: 2 })
  agreed_amount: number;

  @Column({ type: 'enum', enum: PurchaseType, nullable: true })
  purchase_type: PurchaseType;

  @OneToMany(() => Transaction, (transaction) => transaction.purchase)
  transactions: Transaction[];

  @Index()
  @ManyToOne(() => LeadProgramInterest)
  @JoinColumn({ name: 'lead_program_interest_id' })
  lead_program_interest: LeadProgramInterest;

  @Column({ type: 'integer', nullable: true })
  lead_program_interest_id: number;

  //todo: add as required
  //   @OneToOne(() => Enrolment, (enrolment) => enrolment.purchase)
  //   @JoinColumn({ name: 'enrollment_id' })
  //   enrollment: Enrolment;

  //   @Column({ type: 'integer', nullable: true })
  //   enrollment_id: number;

  @Column({ type: 'boolean', default: false })
  isDefaulter: boolean;

  @Column({ type: 'timestamp with time zone', nullable: true })
  defaulter_date: Date;

  @Column({ type: 'boolean', default: false, nullable: true })
  is_from_lms: boolean;
}
