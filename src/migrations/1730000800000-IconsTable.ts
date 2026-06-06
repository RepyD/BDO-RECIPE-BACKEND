import { MigrationInterface, QueryRunner } from 'typeorm';

export class IconsTable1730000800000 implements MigrationInterface {
  name = 'IconsTable1730000800000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "icons" (
        "id" SERIAL NOT NULL,
        "image_url" character varying(2048),
        CONSTRAINT "PK_icons_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "base_materials"
      ADD COLUMN IF NOT EXISTS "icon_id" integer
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ADD COLUMN IF NOT EXISTS "icon_id" integer
    `);

    await queryRunner.query(`
      ALTER TABLE "base_materials"
      DROP CONSTRAINT IF EXISTS "FK_base_materials_icon_id"
    `);
    await queryRunner.query(`
      ALTER TABLE "base_materials"
      ADD CONSTRAINT "FK_base_materials_icon_id"
      FOREIGN KEY ("icon_id") REFERENCES "icons"("id")
      ON DELETE SET NULL ON UPDATE NO ACTION
    `);

    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      DROP CONSTRAINT IF EXISTS "FK_alchemy_recipes_icon_id"
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ADD CONSTRAINT "FK_alchemy_recipes_icon_id"
      FOREIGN KEY ("icon_id") REFERENCES "icons"("id")
      ON DELETE SET NULL ON UPDATE NO ACTION
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP CONSTRAINT IF EXISTS "FK_alchemy_recipes_icon_id"
    `);
    await queryRunner.query(`
      ALTER TABLE "base_materials" DROP CONSTRAINT IF EXISTS "FK_base_materials_icon_id"
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP COLUMN IF EXISTS "icon_id"
    `);
    await queryRunner.query(`
      ALTER TABLE "base_materials" DROP COLUMN IF EXISTS "icon_id"
    `);
    await queryRunner.query(`DROP TABLE IF EXISTS "icons"`);
  }
}
