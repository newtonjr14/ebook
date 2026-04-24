
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import * as bcrypt from 'bcrypt'; // 1. Importe o bcrypt

@Injectable()
export class AuthService {
    constructor(
        private usersService: UserService,
        private jwtService: JwtService
    ) { }

    async validateUser(username: string, pass: string) {
        const user = await this.usersService.findForUsername(username);


        if (user && await bcrypt.compare(pass, user.password)) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }

    /*async login(user: any) {
        const payload = { username: user.username, sub: user.id };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }*/

    async login(user: any) {
        const payload = { username: user.username, sub: user.id };

        const token = this.jwtService.sign(payload);

        const { password, ...safeUser } = user;

        return {
            accessToken: token,
            userData: {
                id: safeUser.id,
                name: safeUser.person?.name,
                email: safeUser.email,
                username: safeUser.username,
                status: safeUser.status,
                doc_oficial: safeUser.person?.docOficial, // 👈 aqui no seu caso é ORCID
            },
            roles:
                safeUser.person?.personRoles?.map((pr) => ({
                    name: pr.role.name,
                    code: pr.role.code,
                })) || [],
        };
    }
}
