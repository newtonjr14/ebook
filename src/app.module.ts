import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AutorModule } from './modules/autor/autor.module';
import { PublicacoesModule } from './modules/publicacoes/publicacoes.module';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { LogModule } from './modules/log/log.module';
import { SeedsModule } from './seeds/seeds.module';
import { NetworkModule } from './common/modules/network.module';
import { PersonModule } from './modules/person/person.module';
import { RoleModule } from './modules/role/role.module';
import { PersonRoleModule } from './modules/person-role/person-role.module';
import { CriarLivroModule } from './modules/criar-livro/criar-livro.module';
import { CriarCapituloModule } from './modules/criar-capitulo/criar-capitulo.module';
import { AutoriaLivroModule } from './modules/autoria-livro/autoria-livro.module';
import { RevisaoCapituloModule } from './modules/revisao-capitulo/revisao-capitulo.module';
import { FilesModule } from './modules/files/files.module';
import { ComentariosModule } from './modules/comentarios/comentarios.module';





@Module({

  controllers: [AppController],
  providers: [AppService],
  imports: [FilesModule, AutorModule, PublicacoesModule, UserModule, AuthModule, LogModule, SeedsModule, NetworkModule, PersonModule, RoleModule, PersonRoleModule, CriarLivroModule, CriarCapituloModule, AutoriaLivroModule, RevisaoCapituloModule, ComentariosModule],
})
export class AppModule { }
