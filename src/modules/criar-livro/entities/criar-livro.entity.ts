import { Livro } from "src/generated/prisma/client";

export class CriarLivroEntity implements Livro {
    id: number;
    titulo: string;
    resumo: string | null;
    dataPublicacao: Date | null;
    idioma: string;
    acessoAberto: boolean;
    doi: string | null;
    eIsbn: string;
    licenca: string;
    createdAt: Date;
    updatedAt: Date;
}
