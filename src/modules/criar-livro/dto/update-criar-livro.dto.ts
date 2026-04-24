import { PartialType } from '@nestjs/mapped-types';
import { CreateCriarLivroDto } from './create-criar-livro.dto';

export class UpdateCriarLivroDto extends PartialType(CreateCriarLivroDto) {}
