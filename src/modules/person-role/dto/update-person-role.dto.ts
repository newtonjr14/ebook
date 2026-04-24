import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonRoleDto } from './create-person-role.dto';

export class UpdatePersonRoleDto extends PartialType(CreatePersonRoleDto) {}
