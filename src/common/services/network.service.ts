import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import axios from 'axios';

@Injectable()
export class NetworkService implements OnModuleInit {
    private logger = new Logger(NetworkService.name);
    public ipPublico: string | null = null;

    async onModuleInit() {
        //pega o ip na inicialização
        await this.getIpPublico();

        //atualizar o ip a cada 10 minutos
        setInterval(() => this.getIpPublico(), 10 * 60 * 1000);
    }

    private async getIpPublico() {
        try {
            const res = await axios.get('https://api.ipify.org?format=json');
            if (this.ipPublico !== res.data.ip) {
                this.logger.log(`IP público atualizado: ${res.data.ip}`);
            }
            this.ipPublico = res.data.ip;

        } catch (err) {
            this.logger.warn('Não foi possível obter o IP público do servidor');
            this.ipPublico = null;
        }
    }

}