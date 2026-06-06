import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlchemyRecipeEffectDescription1730001000000 implements MigrationInterface {
  name = 'AlchemyRecipeEffectDescription1730001000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ADD COLUMN IF NOT EXISTS "effect_description" text
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP COLUMN IF EXISTS "effect_description"
    `);
  }
}
