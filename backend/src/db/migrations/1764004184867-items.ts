import {MigrationInterface, QueryRunner} from 'typeorm';

export class items1764004184867 implements MigrationInterface {
    name = 'items1764004184867';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "items"
            (
                "id"         int GENERATED ALWAYS AS IDENTITY,
                "name"       character varying,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_item_id" PRIMARY KEY ("id")
            )
        `);
        await  queryRunner.query(`CREATE INDEX idx_items_name ON "items" ("name");
`)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `
                DROP TABLE "items";
            `,
        );
    }
}
