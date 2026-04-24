import { Revisao } from "src/generated/prisma/client";

export class RevisaoCapituloEntity implements Revisao {
    id: number;
    capituloId: number;
    revisorId: number;
    status: string;
    parecer: string | null;
    dataRevisao: Date | null;
    livroId: number | null;
    
}
