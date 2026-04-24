import { Module } from '@nestjs/common';
import { PersonService } from './person.service';
import { PersonController } from './person.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { LogModule } from '../log/log.module';
import { NetworkModule } from 'src/common/modules/network.module';

@Module({
  imports: [PrismaModule, LogModule, NetworkModule],
  controllers: [PersonController],
  providers: [PersonService],
})
export class PersonModule { }
