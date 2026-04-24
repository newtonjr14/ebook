import { IsBoolean, IsDateString, IsOptional, IsString } from "class-validator";

export class CreateCriarLivroDto {
    @IsString()
    titulo: string;

    @IsOptional()
    @IsString()
    resumo?: string;

    @IsOptional()
    @IsDateString()
    dataPublicacao?: string;

    @IsString()
    idioma: string;

    @IsOptional()
    @IsBoolean()
    acessoAberto?: boolean;

    @IsOptional()
    @IsString()
    doi?: string;

    @IsString()
    eIsbn: string;

    @IsString()
    licenca: string;
}
