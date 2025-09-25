import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class LeadDetailService {
  private readonly logger = new Logger(LeadDetailService.name);

  constructor() {}
}
