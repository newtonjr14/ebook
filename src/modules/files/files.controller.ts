import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  Get,
  Param,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FilesService } from './files.service';

@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) { }

  /*@Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  upload(@UploadedFile() file: Express.Multer.File) {
    return this.filesService.upload(file);
  }*/

  @Get(':id')
  getFile(@Param('id') id: string) {
    return this.filesService.getArquivo(Number(id));
  }


  @Post('upload-arquivo/:capituloId')
  @UseInterceptors(FileInterceptor('file'))
  uploadCapitulo(
    @UploadedFile() file: Express.Multer.File,
    @Param('capituloId') capituloId: string,
  ) {
    return this.filesService.uploadCapitulo(file, Number(capituloId));
  }
  


}