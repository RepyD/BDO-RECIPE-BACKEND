import { MigrationInterface, QueryRunner } from 'typeorm';

export class IconFolderPathAndFileName1730001010000 implements MigrationInterface {
  name = 'IconFolderPathAndFileName1730001010000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "icons"
      ADD COLUMN IF NOT EXISTS "folder_path" character varying(512)
    `);
    await queryRunner.query(`
      ALTER TABLE "icons"
      ADD COLUMN IF NOT EXISTS "file_name" character varying(255)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "icons" DROP COLUMN IF EXISTS "file_name"`);
    await queryRunner.query(`ALTER TABLE "icons" DROP COLUMN IF EXISTS "folder_path"`);
  }
}
