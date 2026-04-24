import { IsInt, IsOptional, IsString } from "class-validator";

export class CreateRevisaoCapituloDto {
    @IsInt()
    capituloId: number;

    @IsInt()
    revisorId: number;

    @IsOptional()
    @IsString()
    parecer?: string;

}
