import { User } from "src/generated/prisma/client";

export class UserEntity implements User {
    id: number;
    email: string;
    password: string;
    username: string;
    status: number;
    personId: number;
    createdAt: Date;
    updatedAt: Date;
}
