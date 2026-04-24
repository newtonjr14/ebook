import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { UserSeedService } from './user.seed';

@Module({
    imports: [PrismaModule],
    providers: [UserSeedService]
    
})
export class SeedsModule {}
