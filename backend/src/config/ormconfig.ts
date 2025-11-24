import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    schema: process.env.DB_SCHEMA,
    database: process.env.DB_DATABASE,
    entities: ['dist/modules/**/**/*.entity{.ts,.js}'],
    synchronize: false,
    migrations: ['dist/db/migrations/*{.ts,.js}'],
});

