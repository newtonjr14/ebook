import { IsNotEmpty, IsOptional, IsString, Matches, IsUrl, MaxLength } from "class-validator";

export class CreateAutorDto {

    @IsString({ message: 'O nome deve ser um texto' })
    @IsNotEmpty({ message: 'O nome é obrigatório' })
    @MaxLength(255, { message: 'O nome pode ter no máximo 255 caracteres' })
    nome: string;

    @IsOptional()
    @IsString({ message: 'O ORCID deve ser um texto' })
    @Matches(/^\d{4}-\d{4}-\d{4}-\d{4}$/, {
        message: 'O ORCID deve estar no formato 0000-0000-0000-0000'
    })
    orcid?: string;

    @IsString({ message: 'O currículo deve ser um texto' })
    @IsNotEmpty({ message: 'O currículo é obrigatório' })
    @IsUrl({}, { message: 'O currículo deve ser uma URL válida' })
    curriculo: string;

    @IsOptional()
    @IsString({ message: 'A afiliação deve ser um texto' })
    @MaxLength(255, { message: 'A afiliação pode ter no máximo 255 caracteres' })
    afiliacao?: string;
}
