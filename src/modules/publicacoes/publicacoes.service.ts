import { Injectable } from '@nestjs/common';
import { CreatePublicacoeDto } from './dto/create-publicacoe.dto';
import { UpdatePublicacoeDto } from './dto/update-publicacoe.dto';

@Injectable()
export class PublicacoesService {
  create(createPublicacoeDto: CreatePublicacoeDto) {
    return 'This action adds a new publicacoe';
  }

  findAll() {
    return `This action returns all publicacoes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} publicacoe`;
  }

  update(id: number, updatePublicacoeDto: UpdatePublicacoeDto) {
    return `This action updates a #${id} publicacoe`;
  }

  remove(id: number) {
    return `This action removes a #${id} publicacoe`;
  }
}
