import { Injectable } from '@nestjs/common';

import { LogContextDto } from './dto/log-context.dto';
import { Prisma, PrismaClient } from 'src/generated/prisma/client';
import { Action } from 'src/common/enums/audit/actions.enum';

@Injectable()
export class LogService {
  constructor(private readonly prisma: PrismaClient) { }



  async createLog(
    context: LogContextDto,
    tableName: string,
    action: Action,
    newValue?: any,
    oldValue?: any,
    prisma?: Prisma.TransactionClient
  ) {
    const client = prisma ?? this.prisma;

    const logData = {
      userId: context.userId,
      userName: context.userName,
      tableName: tableName,
      action: action,
      newValue: newValue ? JSON.stringify(newValue) : null,
      oldValue: oldValue ? JSON.stringify(oldValue) : null,
      ipRede: context.ipRede,
      ipPc: context.ipPc,
      api: context.api
    };

    return await client.log.create({
      data: logData
    });
  }

}
