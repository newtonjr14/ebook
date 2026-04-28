import { IsInt, Min } from "class-validator";
import { Type } from "class-transformer";

export class CreatePersonRoleDto {

    @Type(() => Number)
    @IsInt({ message: 'O ID da pessoa deve ser um número inteiro' })
    @Min(1, { message: 'O ID da pessoa deve ser maior que 0' })
    personId: number;

    @Type(() => Number)
    @IsInt({ message: 'O ID da role deve ser um número inteiro' })
    @Min(1, { message: 'O ID da role deve ser maior que 0' })
    roleId: number;
}