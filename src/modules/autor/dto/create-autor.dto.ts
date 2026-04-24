import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateAutorDto {
    
    @IsString()
    @IsNotEmpty()
    nome: string;

    @IsString()
    @IsOptional()
    orcid?: string;

    @IsString()
    @IsNotEmpty()
    curriculo: string;
    
    @IsString()
    @IsOptional()
    afiliacao? : string;    
}
