import { Autor } from "src/generated/prisma/client";

export class AutorEntity implements Autor {
    id: number;
    nome: string;
    orcid: string | null;
    curriculo: string;
    afiliacao: string | null;
    status: number;
    createdAt: Date;
    updatedAt: Date;
}
