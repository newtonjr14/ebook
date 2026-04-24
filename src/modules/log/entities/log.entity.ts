import { Log } from "src/generated/prisma/client";

export class LogEntity implements Log {
    id: number;
    createdAt: Date;
    userId: number;
    userName: string;
    tableName: string;
    action: string;
    oldValue: string | null;
    newValue: string;
    ipRede: string | null;
    ipPc: string | null;
    api: string;

}
