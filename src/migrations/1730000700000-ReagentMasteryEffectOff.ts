import { MigrationInterface, QueryRunner } from 'typeorm';

/** Clear Liquid / Pure Powder are not mastery-scaled in-game for this calculator. */
export class ReagentMasteryEffectOff1730000700000 implements MigrationInterface {
  name = 'ReagentMasteryEffectOff1730000700000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "alchemy_recipes"
      SET "mastery_effect" = 0
      WHERE "title" IN ('Clear Liquid Reagent', 'Pure Powder Reagent')
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "alchemy_recipes"
      SET "mastery_effect" = 1
      WHERE "title" IN ('Clear Liquid Reagent', 'Pure Powder Reagent')
    `);
  }
}
