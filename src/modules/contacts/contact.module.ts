import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Contact } from './entities/contact.entity';
import { Email } from './entities/email.entity';
import { Phone } from './entities/phone.entity';
import { WorkExperience } from './entities/work_experience.entity';
import { Education } from './entities/education.entity';
import { ContactController } from './contact.controller';
import { ContactService } from './services/contact.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Contact,
      Email,
      Phone,
      WorkExperience,
      Education,
    ]),
  ],
  controllers: [ContactController],
  providers: [ContactService],
  exports: [ContactService],
})
export class ContactModule {}
