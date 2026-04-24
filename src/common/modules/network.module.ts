import { Module } from '@nestjs/common';
import { NetworkService } from '../services/network.service';


@Module({
  providers: [NetworkService],
  exports: [NetworkService],
  
})
export class NetworkModule {}
