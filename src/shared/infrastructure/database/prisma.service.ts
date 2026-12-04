import {
    Injectable,
    OnModuleInit,
    OnModuleDestroy
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from './generated/client.js';

@Injectable()
export class PrismaService extends PrismaClient
    implements OnModuleInit, OnModuleDestroy {

    constructor(config: ConfigService) {
        const adapter = new PrismaMariaDb({
            host: config.getOrThrow<string>('MYSQL_HOST'),
            port: Number(config.getOrThrow('MYSQL_PORT')),
            user: config.getOrThrow<string>('MYSQL_USER'),
            password: config.getOrThrow<string>('MYSQL_PASSWORD'),
            database: config.getOrThrow<string>('MYSQL_DATABASE'),
            connectionLimit: 5
        });

        super({ adapter });
    }

    async onModuleInit(): Promise<void> {
        await this.$connect();
    }

    async onModuleDestroy(): Promise<void> {
        await this.$disconnect();
    }
}