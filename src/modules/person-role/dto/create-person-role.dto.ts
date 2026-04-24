import { IsInt } from "class-validator";


export class CreatePersonRoleDto {
    @IsInt()
    personId: number;

    @IsInt()
    roleId: number;
}
