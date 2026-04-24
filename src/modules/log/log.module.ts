import { Module } from '@nestjs/common';
import { LogService } from './log.service';
import { PrismaModule } from 'src/prisma/prisma.module';


@Module({
  providers: [LogService],
  imports: [PrismaModule],
  exports: [LogService]

})
export class LogModule { }
