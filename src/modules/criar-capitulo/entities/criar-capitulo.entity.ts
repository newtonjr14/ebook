import { Capitulo } from "src/generated/prisma/client";

export class CriarCapituloEntity implements Capitulo {
    id: number;
    livroId: number;
    titulo: string;
    resumo: string | null;
    ordem: number;
    status: string;
    dataPublicacao: Date | null;

}
