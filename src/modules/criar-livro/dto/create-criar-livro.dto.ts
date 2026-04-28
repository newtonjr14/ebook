import {
  IsBoolean,
  IsDateString,
  IsOptional,
  IsString,
  IsNotEmpty,
  MaxLength,
  Matches
} from "class-validator";
import { Type } from "class-transformer";

export class CreateCriarLivroDto {

    @IsString({ message: 'O título deve ser um texto' })
    @IsNotEmpty({ message: 'O título é obrigatório' })
    @MaxLength(255, { message: 'O título pode ter no máximo 255 caracteres' })
    titulo: string;

    @IsOptional()
    @IsString({ message: 'O resumo deve ser um texto' })
    @MaxLength(2000, { message: 'O resumo pode ter no máximo 2000 caracteres' })
    resumo?: string;

    @IsOptional()
    @IsDateString({}, { message: 'A data de publicação deve estar em formato válido (ISO 8601)' })
    dataPublicacao?: string;

    @IsString({ message: 'O idioma deve ser um texto' })
    @IsNotEmpty({ message: 'O idioma é obrigatório' })
    @MaxLength(50, { message: 'O idioma pode ter no máximo 50 caracteres' })
    idioma: string;

    @IsOptional()
    @Type(() => Boolean)
    @IsBoolean({ message: 'O campo acessoAberto deve ser verdadeiro ou falso' })
    acessoAberto?: boolean;

    @IsOptional()
    @IsString({ message: 'O DOI deve ser um texto' })
    @MaxLength(255, { message: 'O DOI pode ter no máximo 255 caracteres' })
    doi?: string;

    @IsString({ message: 'O e-ISBN deve ser um texto' })
    @IsNotEmpty({ message: 'O e-ISBN é obrigatório' })
    @Matches(/^(97(8|9))?\d{9}(\d|X)$/, {
        message: 'O e-ISBN deve estar em um formato válido'
    })
    eIsbn: string;

    @IsString({ message: 'A licença deve ser um texto' })
    @IsNotEmpty({ message: 'A licença é obrigatória' })
    @MaxLength(100, { message: 'A licença pode ter no máximo 100 caracteres' })
    licenca: string;
}
