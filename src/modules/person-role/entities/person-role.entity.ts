import { PersonRole } from "src/generated/prisma/client";

export class PersonRoleEntity implements PersonRole {
    personId: number;
    roleId: number;
}
