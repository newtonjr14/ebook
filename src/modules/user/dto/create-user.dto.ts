import { Type } from "class-transformer";
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
  MaxLength,
  ValidateIf,
  ValidateNested,
  MinLength
} from "class-validator";
import { CreatePersonDto } from "src/modules/person/dto/create-person.dto";

export class CreateUserDto {

    @IsEmail({}, { message: 'O email deve ser válido' })
    @IsNotEmpty({ message: 'O email é obrigatório' })
    @MaxLength(255, { message: 'O email pode ter no máximo 255 caracteres' })
    email: string;

    @IsString({ message: 'O username deve ser um texto' })
    @IsNotEmpty({ message: 'O username é obrigatório' })
    @MaxLength(100, { message: 'O username pode ter no máximo 100 caracteres' })
    username: string;

    @IsString({ message: 'A senha deve ser um texto' })
    @IsNotEmpty({ message: 'A senha é obrigatória' })
    @MinLength(6, { message: 'A senha deve ter no mínimo 6 caracteres' })
    @MaxLength(100, { message: 'A senha pode ter no máximo 100 caracteres' })
    password: string;

    @IsOptional()
    @Type(() => Number)
    @IsInt({ message: 'O personId deve ser um número inteiro' })
    @Min(1, { message: 'O personId deve ser maior que 0' })
    personId?: number;

    @ValidateIf(o => !o.personId)
    @IsNotEmpty({ message: 'Os dados da pessoa são obrigatórios quando personId não for informado' })
    @ValidateNested()
    @Type(() => CreatePersonDto)
    person?: CreatePersonDto;
}