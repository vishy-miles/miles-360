import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class LeadLevelService {
  private readonly logger = new Logger(LeadLevelService.name);
}
