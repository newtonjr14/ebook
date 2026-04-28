
import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength, Matches } from "class-validator";
import { Type } from "class-transformer";

export class CreateRoleDto {

    @IsString({ message: 'O código deve ser um texto' })
    @IsNotEmpty({ message: 'O código é obrigatório' })
    @MaxLength(50, { message: 'O código pode ter no máximo 50 caracteres' })
    @Matches(/^[A-Z_]+$/, {
        message: 'O código deve conter apenas letras maiúsculas e underline (ex: ADMIN_USER)'
    })
    code: string;

    @IsString({ message: 'O nome deve ser um texto' })
    @IsNotEmpty({ message: 'O nome é obrigatório' })
    @MaxLength(100, { message: 'O nome pode ter no máximo 100 caracteres' })
    name: string;

    @IsOptional()
    @IsString({ message: 'A descrição deve ser um texto' })
    @MaxLength(255, { message: 'A descrição pode ter no máximo 255 caracteres' })
    description?: string;
}