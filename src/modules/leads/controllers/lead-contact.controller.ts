import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { LeadContactService } from '../services/lead_contact.service';

@ApiTags('leads/contact')
@Controller('leads/contact')
export class LeadContactController {
  constructor(private readonly leadContactService: LeadContactService) {}
}
