import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUsernameToUser1777280305511 implements MigrationInterface {
    name = 'AddUsernameToUser1777280305511'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "username" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "username"`);
    }

}
