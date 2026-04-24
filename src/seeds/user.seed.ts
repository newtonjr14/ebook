import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "src/generated/prisma/client";
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserSeedService implements OnModuleInit { //registrar no AppModule
    private readonly logger = new Logger(UserSeedService.name);

    constructor(private readonly prisma: PrismaClient) { }

    async onModuleInit() {
        await this.usuarioPadrao();
    }

    private async usuarioPadrao() {
        const email = process.env.DEFAULT_ADMIN_EMAIL || 'admin@system.com';
        const password = process.env.DEFAULT_ADMIN_PASSWORD || 'admin123';
        const name = process.env.DEFAULT_ADMIN_NAME || 'Administrador';
        const username = process.env.DEFAULT_ADMIN_USERNAME || 'admin';

        // 1. Verifica se ROLE ADMIN existe
        let adminRole = await this.prisma.role.findUnique({
            where: { code: 'ADMIN' }
        });

        if (!adminRole) {
            adminRole = await this.prisma.role.create({
                data: {
                    code: 'ADMIN',
                    name: 'Administrador',
                    description: 'Acesso total ao sistema'
                }
            });

            this.logger.log('Role ADMIN criada');
        }

        // 2. Verifica se usuário já existe
        const existeUser = await this.prisma.user.findUnique({
            where: { username },
            include: {
                person: true
            }
        });

        if (existeUser) {

            // 3. GARANTE que ele tem a role ADMIN
            const personId = existeUser.personId;

            await this.prisma.personRole.upsert({
                where: {
                    personId_roleId: {
                        personId,
                        roleId: adminRole.id
                    }
                },
                update: {},
                create: {
                    personId,
                    roleId: adminRole.id
                }
            });

            this.logger.log(`Usuário já existe e foi garantido como ADMIN: ${username}`);
            return;
        }

        // 4. Cria usuário com person
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await this.prisma.user.create({
            data: {
                email,
                username,
                password: hashedPassword,
                person: {
                    create: {
                        name,
                        affiliation: 'System',
                        orcid: null,
                        curriculumUrl: null
                    }
                }
            },
            include: {
                person: true
            }
        });

        // 5. Vincula à ROLE ADMIN
        await this.prisma.personRole.create({
            data: {
                personId: user.personId,
                roleId: adminRole.id
            }
        });

        this.logger.log(`Usuário padrão criado e vinculado como ADMIN: ${user.username}`);
    }

}