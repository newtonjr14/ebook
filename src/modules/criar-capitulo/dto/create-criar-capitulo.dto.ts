import { 
  IsInt, 
  IsString, 
  IsOptional, 
  IsDateString, 
  IsNotEmpty, 
  Min, 
  MaxLength 
} from "class-validator";
import { Type } from "class-transformer";

export class CreateCriarCapituloDto {

    @Type(() => Number)
    @IsInt({ message: 'O ID do livro deve ser um número inteiro' })
    @Min(1, { message: 'O ID do livro deve ser maior que 0' })
    livroId: number;

    @IsString({ message: 'O título deve ser um texto' })
    @IsNotEmpty({ message: 'O título é obrigatório' })
    @MaxLength(255, { message: 'O título pode ter no máximo 255 caracteres' })
    titulo: string;

    @IsOptional()
    @IsString({ message: 'O resumo deve ser um texto' })
    @MaxLength(1000, { message: 'O resumo pode ter no máximo 1000 caracteres' })
    resumo?: string;

    @Type(() => Number)
    @IsInt({ message: 'A ordem deve ser um número inteiro' })
    @Min(1, { message: 'A ordem deve ser maior que 0' })
    ordem: number;

    @IsOptional()
    @IsDateString({}, { message: 'A data de publicação deve estar em formato válido (ISO 8601)' })
    dataPublicacao?: Date;
}
