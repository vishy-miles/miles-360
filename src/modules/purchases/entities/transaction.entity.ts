import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { Purchase } from './purchase.entity';
import { ClientAwareEntity } from 'src/common/entities/client_aware.entity';

export enum CurrencyType {
  INR = 'INR',
  USD = 'USD',
}
@Entity()
export class Transaction extends ClientAwareEntity {
  @Column({ type: 'varchar', nullable: true })
  transaction_type: string;

  @Column({ type: 'varchar', nullable: true })
  cheque_number: string;

  @Column({ type: 'timestamp with time zone', nullable: true })
  pdc_date: Date;

  @Column({ type: 'varchar', nullable: true })
  transaction_id: string;

  @Column({ type: 'varchar', nullable: true })
  utr_number: string;

  @Column({ type: 'varchar', nullable: true })
  t_id: string;

  @Column({ type: 'varchar', nullable: true })
  city: string;

  @Column({ type: 'varchar', nullable: true })
  reciept_number: string;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'timestamp with time zone', nullable: true })
  reciept_date: Date;

  @Index()
  @ManyToOne(() => Purchase)
  @JoinColumn({ name: 'purchaseId' })
  purchase: Purchase;

  @Column({ type: 'integer', nullable: true })
  purchaseId: number;

  //   @Index()
  //   @ManyToOne(() => PaymentLink, { nullable: true })
  //   @JoinColumn({ name: 'payment_link_id' })
  //   paymentLink: PaymentLink;

  @Column({ type: 'jsonb', nullable: true })
  response: any;

  @Column({ type: 'varchar', nullable: true })
  mr_vr_number: string;

  @Column({ type: 'date', nullable: true })
  mr_vr_date: Date;

  @Column({ type: 'boolean', name: 'is_created_from_split', default: false })
  isCreatedFromSplit: boolean;

  @Column({ type: 'boolean', name: 'is_splitted', default: false })
  isSplitted: boolean;

  @Index()
  @ManyToOne(
    () => Transaction,
    (transaction) => transaction.childTransactions,
    { nullable: true },
  )
  @JoinColumn({ name: 'parent_id' })
  parentTransactionId: Transaction;

  @OneToMany(
    () => Transaction,
    (transaction) => transaction.parentTransactionId,
  )
  childTransactions: Transaction[];

  @Column('jsonb', { nullable: true })
  transferHistory: {
    fromPurchase: number;
    toPurchase: number;
    transferTime: Date;
  }[];

  @Column({ type: 'jsonb', nullable: true, default: {} })
  gateway_response: any;

  @Column({ type: 'int', nullable: true, default: 1 })
  hit_count: number;

  @Column({
    type: 'enum',
    enum: CurrencyType,
    default: CurrencyType.INR,
  })
  currencyType: CurrencyType;
}
