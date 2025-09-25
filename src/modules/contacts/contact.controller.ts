import { ContactService } from './services/contact.service';
import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('contacts')
@Controller('contacts')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Get('')
  async getContacts() {
    // return this.contactService.getContactByEmail(email);
  }
}
