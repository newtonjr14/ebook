import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreatePersonDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    orcid?: string;

    @IsString()
    @IsOptional()
    docOficial?: string;

    @IsString()
    @IsOptional()
    curriculumUrl?: string;

    @IsString()
    @IsOptional()
    affiliation?: string;
}
