import { ComentarioCapitulo } from "src/generated/prisma/client";

export class ComentarioEntity implements ComentarioCapitulo {
    id: number;
    texto: string;
    userId: number;
    capituloId: number;
    createdAt: Date;

}
