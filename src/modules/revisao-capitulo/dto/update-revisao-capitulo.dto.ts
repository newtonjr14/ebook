import { PartialType } from '@nestjs/mapped-types';
import { CreateRevisaoCapituloDto } from './create-revisao-capitulo.dto';

export class UpdateRevisaoCapituloDto extends PartialType(CreateRevisaoCapituloDto) {}
