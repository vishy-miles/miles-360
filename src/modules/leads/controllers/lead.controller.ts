import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { LeadService } from '../services/lead.service';
import { LeadDetailService } from '../services/lead_detail.service';

@ApiTags('leads')
@Controller('leads')
export class LeadController {
  constructor(
    private readonly leadService: LeadService,
    private readonly leadDetailService: LeadDetailService,
  ) {}
}
