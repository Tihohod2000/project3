import {MigrationInterface, QueryRunner} from 'typeorm';

export class itemsfill1764004184868 implements MigrationInterface {
    name = 'itemsfill1764004184868';

    public async up(queryRunner: QueryRunner): Promise<void> {
        for (let i = 1; i <= 50000; i++) {
            const name = `test${i}`
            await queryRunner.query(`
                insert into "items" ("name")
                values ('${name}')
            `);
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {

    }
}
