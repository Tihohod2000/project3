
import type {
    TypeOrmModuleOptions,
    TypeOrmOptionsFactory,
} from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';

@Injectable()
export default class TypeOrmConfigService implements TypeOrmOptionsFactory {
    createTypeOrmOptions(): TypeOrmModuleOptions & {
        seeds: string[];
        factories: string[];
    } {
        const masterDb = {
            host: process.env.DB_HOST,
            port: Number(process.env.DB_PORT),
            username: process.env.DB_USERNAME,
            password: process.env.DB_PASSWORD,
            schema: process.env.DB_SCHEMA,
            database: process.env.DB_DATABASE,
        };
        const commonOpts: TypeOrmModuleOptions & {
            seeds: string[];
            factories: string[];
        } = {
            type: 'postgres',
            entities: [__dirname + '../**/*.entity{.ts,.js}'],
            autoLoadEntities: true,
            synchronize: false,
            logging: false,
            migrations: ['dist/src/db/migrations/**/*{.ts,.js}'],
            seeds: ['dist/src/db/seeds/**/*{.ts,.js}'],
            factories: ['src/database/factories/**/*{.ts,.js}'],
        };
        return { ...commonOpts, ...masterDb };
    }
}
