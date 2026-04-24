import { PartialType } from '@nestjs/mapped-types';
import { CreateAutoriaLivroDto } from './create-autoria-livro.dto';

export class UpdateAutoriaLivroDto extends PartialType(CreateAutoriaLivroDto) {}
