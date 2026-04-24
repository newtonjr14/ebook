import { Role } from "src/generated/prisma/client";

export class RoleEntity implements Role {
    name: string;
    id: number;
    code: string;
    description: string | null;
    active: boolean;
}
