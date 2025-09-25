import {
  Entity,
  Column,
  OneToMany,
  ManyToOne,
  JoinColumn,
  Index,
  OneToOne,
  Unique,
} from 'typeorm';
import { Contact } from 'src/modules/contacts/entities/contact.entity';
import { LeadProgramInterest } from './lead_program_interest.entity';
import { LeadSpoc } from './lead_spoc.entity';
import { LeadCallStatus } from '../enums/lead_status.enum';
import { UUID } from 'crypto';
import { ClientAwareEntity } from 'src/common/entities/client_aware.entity';

@Entity()
@Unique('UQ_lead_contact_client', ['contact_id', 'client_id'])
export class Lead extends ClientAwareEntity {
  @Index()
  @ManyToOne(() => Contact, { nullable: true })
  @JoinColumn({ name: 'contact_id' })
  contact: Contact;

  @Column({ type: 'integer', nullable: true })
  contact_id: number;

  @Column({ type: 'uuid', default: () => 'gen_random_uuid()', unique: true })
  lead_uuid: UUID;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @OneToOne(() => LeadSpoc, (leadSpoc) => leadSpoc.owner_relation)
  @JoinColumn({ name: 'owner_spoc_id' })
  owner_spoc: LeadSpoc;

  @Column({ type: 'integer', nullable: true })
  owner_spoc_id: number;

  @Column({ type: 'timestamp with time zone', nullable: true })
  next_followup_date: Date;

  @Column({ type: 'boolean', nullable: true, default: false })
  is_DND: boolean;

  @Index()
  @Column({
    type: 'timestamp with time zone',
    nullable: true,
  })
  last_call_date: Date;

  @OneToMany(
    () => LeadProgramInterest,
    (leadProgramInterest) => leadProgramInterest.lead,
  )
  program_interests: LeadProgramInterest[];

  @Column({ type: 'integer', nullable: true })
  parent_lead_id: number;

  @ManyToOne(() => Lead, (lead) => lead.child_leads)
  @JoinColumn({ name: 'parent_lead_id' })
  parent_lead: Lead;

  @OneToMany(() => Lead, (lead) => lead.parent_lead)
  child_leads: Lead[];

  @OneToMany(() => LeadSpoc, (leadSpoc) => leadSpoc.lead)
  spocs: LeadSpoc[];

  @Column({
    type: 'enum',
    enum: LeadCallStatus,
    default: LeadCallStatus.NOTCALLED,
    nullable: true,
  })
  lead_call_status: LeadCallStatus;
}
