import { IsInt, IsString, IsOptional, IsDateString, IsIn } from "class-validator";

export class CreateCriarCapituloDto {

    @IsInt()
    livroId: number;

    @IsString()
    titulo: string;

    @IsOptional()
    @IsString()
    resumo?: string;

    @IsInt()
    ordem: number;

    @IsDateString()
    @IsOptional()
    dataPublicacao?: Date;
}
