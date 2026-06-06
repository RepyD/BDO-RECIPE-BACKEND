import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlchemyYieldFlagsAndBlueProportion1730000500000 implements MigrationInterface {
  name = 'AlchemyYieldFlagsAndBlueProportion1730000500000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ADD COLUMN IF NOT EXISTS "blue_grade_proportion" numeric(10, 2) NOT NULL DEFAULT 1
    `);

    await queryRunner.query(`
      UPDATE "alchemy_recipes" SET "blue_grade_proportion" = 3
      WHERE "title" LIKE 'Elixir of %'
         OR "title" IN ('Defense Elixir', 'Helix Elixir', 'Grim Reaper''s Elixir')
    `);

    await queryRunner.query(`
      UPDATE "alchemy_recipes" SET "yields_blue" = 1, "yields_green" = 1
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
      ALTER TABLE "alchemy_recipes"
      ALTER COLUMN "yields_blue" TYPE smallint
      USING (CASE WHEN "yields_blue"::numeric > 0 THEN 1 ELSE 0 END::smallint)
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ALTER COLUMN "yields_green" TYPE smallint
      USING (CASE WHEN "yields_green"::numeric > 0 THEN 1 ELSE 0 END::smallint)
    `);

    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ADD CONSTRAINT "CHK_alchemy_recipes_yields_blue" CHECK ("yields_blue" IN (0, 1))
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ADD CONSTRAINT "CHK_alchemy_recipes_yields_green" CHECK ("yields_green" IN (0, 1))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP CONSTRAINT IF EXISTS "CHK_alchemy_recipes_yields_blue"
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP CONSTRAINT IF EXISTS "CHK_alchemy_recipes_yields_green"
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ALTER COLUMN "yields_blue" TYPE numeric(10, 4)
      USING ("yields_blue"::numeric)
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
      ALTER COLUMN "yields_green" TYPE numeric(10, 4)
      USING ("yields_green"::numeric)
    `);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes" DROP COLUMN IF EXISTS "blue_grade_proportion"
    `);
  }
}
