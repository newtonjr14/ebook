import { IsInt, IsString, IsNotEmpty, Min, MaxLength } from "class-validator";

export class CreateAutoriaLivroDto {

    @IsInt({ message: 'O ID do livro deve ser um número inteiro' })
    @Min(1, { message: 'O ID do livro deve ser maior que 0' })
    livroId: number;

    @IsInt({ message: 'O ID da pessoa deve ser um número inteiro' })
    @Min(1, { message: 'O ID da pessoa deve ser maior que 0' })
    pessoaId: number;

    @IsInt({ message: 'A ordem deve ser um número inteiro' })
    @Min(1, { message: 'A ordem deve ser maior que 0' })
    ordem: number;

    @IsString({ message: 'A função deve ser um texto' })
    @IsNotEmpty({ message: 'A função é obrigatória' })
    @MaxLength(100, { message: 'A função pode ter no máximo 100 caracteres' })
    funcao: string;
}
