import { 
  IsNotEmpty, 
  IsOptional, 
  IsString, 
  MaxLength, 
  Matches, 
  IsUrl 
} from "class-validator";

export class CreatePersonDto {

    @IsString({ message: 'O nome deve ser um texto' })
    @IsNotEmpty({ message: 'O nome é obrigatório' })
    @MaxLength(255, { message: 'O nome pode ter no máximo 255 caracteres' })
    name: string;

    @IsOptional()
    @IsString({ message: 'O ORCID deve ser um texto' })
    @Matches(/^\d{4}-\d{4}-\d{4}-\d{4}$/, {
        message: 'O ORCID deve estar no formato 0000-0000-0000-0000'
    })
    orcid?: string;

    @IsOptional()
    @IsString({ message: 'O documento oficial deve ser um texto' })
    @MaxLength(50, { message: 'O documento oficial pode ter no máximo 50 caracteres' })
    docOficial?: string;

    @IsOptional()
    @IsString({ message: 'A URL do currículo deve ser um texto' })
    @IsUrl({}, { message: 'A URL do currículo deve ser válida' })
    @MaxLength(500, { message: 'A URL do currículo pode ter no máximo 500 caracteres' })
    curriculumUrl?: string;

    @IsOptional()
    @IsString({ message: 'A afiliação deve ser um texto' })
    @MaxLength(255, { message: 'A afiliação pode ter no máximo 255 caracteres' })
    affiliation?: string;
}