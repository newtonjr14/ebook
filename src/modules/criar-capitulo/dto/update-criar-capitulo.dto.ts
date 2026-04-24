import { PartialType } from '@nestjs/mapped-types';
import { CreateCriarCapituloDto } from './create-criar-capitulo.dto';

export class UpdateCriarCapituloDto extends PartialType(CreateCriarCapituloDto) {}
