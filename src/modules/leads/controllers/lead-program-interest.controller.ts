import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { LeadProgramInterestService } from '../services/lead_program_interest.service';

@ApiTags('leads/program-interests')
@Controller('leads')
export class LeadProgramInterestController {
  constructor(
    private readonly leadProgramInterestService: LeadProgramInterestService,
  ) {}
}
