import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { LogModule } from '../log/log.module';
import { NetworkModule } from 'src/common/modules/network.module';

@Module({
  controllers: [UserController],
  providers: [UserService],
  imports: [PrismaModule, LogModule, NetworkModule],
  exports: [UserService]

})
export class UserModule { }
