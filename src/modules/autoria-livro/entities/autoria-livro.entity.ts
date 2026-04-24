import { AutoriaLivro } from "src/generated/prisma/client";

export class AutoriaLivroEntity implements AutoriaLivro {
    livroId: number;
    pessoaId: number;
    ordem: number;
    funcao: string;
    
}
