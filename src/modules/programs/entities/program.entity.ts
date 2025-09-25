import { Entity, Column, OneToMany } from 'typeorm';
import { LeadProgramInterest } from 'src/modules/leads/entities/lead_program_interest.entity';
import { NetEnquiry } from 'src/modules/net-enquiries/entities/net_enquiry.entity';
import { ClientAwareEntity } from 'src/common/entities/client_aware.entity';

@Entity()
export class Program extends ClientAwareEntity {
  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  code: string;

  @OneToMany(() => NetEnquiry, (netEnquiry) => netEnquiry.program)
  netEnquiries: NetEnquiry[];

  @OneToMany(
    () => LeadProgramInterest,
    (leadProgramInterest) => leadProgramInterest.program,
  )
  leadProgramInterests: LeadProgramInterest[];
}
