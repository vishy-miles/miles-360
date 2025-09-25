import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lead } from './entities/lead.entity';
import { LeadProgramInterest } from './entities/lead_program_interest.entity';
import { LeadProgramInterestService } from './services/lead_program_interest.service';
import { LeadService } from './services/lead.service';
import { ContactModule } from '../contacts/contact.module';
import { LeadLevel } from './entities/lead_level.entity';
import { LeadSpoc } from './entities/lead_spoc.entity';
import { LeadLevelService } from './services/lead_level.service';
import { LeadContactService } from './services/lead_contact.service';
import { LeadDetailService } from './services/lead_detail.service';
import { LeadLevelHistory } from './entities/lead_level_history.entity';

// Import all controllers
import { LeadController } from './controllers/lead.controller';
import { LeadProgramInterestController } from './controllers/lead-program-interest.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Lead,
      LeadProgramInterest,
      LeadLevel,
      LeadSpoc,
      LeadLevelHistory,
    ]),
    ContactModule,
  ],
  controllers: [LeadController, LeadProgramInterestController],
  providers: [
    LeadService,
    LeadProgramInterestService,
    LeadLevelService,
    LeadContactService,
    LeadDetailService,
    // Add the subscriber to providers
  ],
  exports: [
    LeadService,
    LeadProgramInterestService,
    LeadLevelService,
    LeadContactService,
    LeadDetailService,
  ],
})
export class LeadModule {}
