import { IsInt, IsString } from "class-validator";

export class CreateAutoriaLivroDto {
    @IsInt()
    livroId: number;

    @IsInt()
    pessoaId: number;

    @IsInt()
    ordem: number;

    @IsString()
    funcao: string;
}
