import { PartialType } from '@nestjs/mapped-types';
import { CreatePublicacoeDto } from './create-publicacoe.dto';

export class UpdatePublicacoeDto extends PartialType(CreatePublicacoeDto) {}
