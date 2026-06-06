import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Replaces yields_blue / yields_green / blue_grade_proportion with a single
 * mastery_effect flag (0/1). See AlchemyRecipe entity and frontend yield math.
 */
export class AlchemyMasteryEffectColumn1730000600000 implements MigrationInterface {
  name = 'AlchemyMasteryEffectColumn1730000600000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ADD COLUMN IF NOT EXISTS "mastery_effect" smallint NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      UPDATE "alchemy_recipes"
      SET "mastery_effect" = 1
      WHERE "yields_blue"::numeric > 0 OR "yields_green"::numeric > 0
    `);

    await queryRunner.query(`
      UPDATE "alchemy_recipes" SET "mastery_effect" = 1
      WHERE "title" LIKE 'Elixir of %'
         OR "title" IN ('Defense Elixir', 'Helix Elixir', 'Grim Reaper''s Elixir')
    `);

    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP CONSTRAINT IF EXISTS "CHK_alchemy_recipes_yields_blue"
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP CONSTRAINT IF EXISTS "CHK_alchemy_recipes_yields_green"
    `);

    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP COLUMN IF EXISTS "blue_grade_proportion"
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP COLUMN IF EXISTS "yields_blue"
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP COLUMN IF EXISTS "yields_green"
    `);

    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP CONSTRAINT IF EXISTS "CHK_alchemy_recipes_mastery_effect"
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ADD CONSTRAINT "CHK_alchemy_recipes_mastery_effect" CHECK ("mastery_effect" IN (0, 1))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP CONSTRAINT IF EXISTS "CHK_alchemy_recipes_mastery_effect"
    `);

    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ADD COLUMN IF NOT EXISTS "yields_blue" numeric(10, 4) NOT NULL DEFAULT 0
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ADD COLUMN IF NOT EXISTS "yields_green" numeric(10, 4) NOT NULL DEFAULT 0
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ADD COLUMN IF NOT EXISTS "blue_grade_proportion" numeric(10, 2) NOT NULL DEFAULT 1
    `);

    await queryRunner.query(`
      UPDATE "alchemy_recipes"
      SET "yields_blue" = CASE WHEN "mastery_effect" = 1 THEN 1 ELSE 0 END,
          "yields_green" = CASE WHEN "mastery_effect" = 1 THEN 1 ELSE 0 END
    `);

    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP COLUMN IF EXISTS "mastery_effect"
    `);
  }
}
