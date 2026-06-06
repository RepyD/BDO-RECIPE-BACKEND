import { MigrationInterface, QueryRunner } from 'typeorm';

export class BaseMaterialAcquisitionNotes1730000900000 implements MigrationInterface {
  name = 'BaseMaterialAcquisitionNotes1730000900000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "base_materials"
      ADD COLUMN IF NOT EXISTS "acquisition_notes" text
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "base_materials" DROP COLUMN IF EXISTS "acquisition_notes"
    `);
  }
}
