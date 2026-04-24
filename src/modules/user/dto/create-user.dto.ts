import { Type } from "class-transformer";
import { IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, ValidateIf } from "class-validator";
import { CreatePersonDto } from "src/modules/person/dto/create-person.dto";

export class CreateUserDto {

    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    @IsString()
    username: string;

    @IsNotEmpty()
    @IsString()
    password: string;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    personId?: number;

    @ValidateIf(o => !o.personId)
    person?: CreatePersonDto;
}
