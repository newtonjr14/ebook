import { IsInt, IsOptional, IsString, IsNotEmpty, Min, MaxLength } from "class-validator";
import { Type } from "class-transformer";

export class CreateRevisaoCapituloDto {

    @Type(() => Number)
    @IsInt({ message: 'O ID do capítulo deve ser um número inteiro' })
    @Min(1, { message: 'O ID do capítulo deve ser maior que 0' })
    capituloId: number;

    @Type(() => Number)
    @IsInt({ message: 'O ID do revisor deve ser um número inteiro' })
    @Min(1, { message: 'O ID do revisor deve ser maior que 0' })
    revisorId: number;

    @IsOptional()
    @IsString({ message: 'O parecer deve ser um texto' })
    @IsNotEmpty({ message: 'O parecer não pode ser vazio' })
    @MaxLength(2000, { message: 'O parecer pode ter no máximo 2000 caracteres' })
    parecer?: string;
}