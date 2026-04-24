import { IsBoolean } from "class-validator";

export class UpdateRoleStatusDto {
    @IsBoolean()
    active: boolean;
}