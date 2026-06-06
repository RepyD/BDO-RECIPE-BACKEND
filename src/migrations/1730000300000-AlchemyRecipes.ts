import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlchemyRecipes1730000300000 implements MigrationInterface {
  name = 'AlchemyRecipes1730000300000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "alchemy_recipes" (
        "id" SERIAL NOT NULL,
        "title" character varying(500) NOT NULL,
        "use_recipes" jsonb NOT NULL DEFAULT '[]'::jsonb,
        "yields_blue" numeric(10, 4) NOT NULL,
        "yields_green" numeric(10, 4) NOT NULL,
        "ingredient_1" character varying(255),
        "ingredient_2" character varying(255),
        "ingredient_3" character varying(255),
        "ingredient_4" character varying(255),
        "ingredient_5" character varying(255),
        "ingredient_6" character varying(255),
        "ingredient_7" character varying(255),
        "ingredient_8" character varying(255),
        "ingredient_9" character varying(255),
        "ingredient_10" character varying(255),
        CONSTRAINT "PK_alchemy_recipes_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      INSERT INTO "alchemy_recipes" (
        "title", "use_recipes", "yields_blue", "yields_green",
        "ingredient_1", "ingredient_2", "ingredient_3", "ingredient_4", "ingredient_5",
        "ingredient_6", "ingredient_7", "ingredient_8", "ingredient_9", "ingredient_10"
      ) VALUES
      (
        'Clear Liquid Reagent',
        '[]'::jsonb,
        1.2500,
        2.5000,
        'Purified Water',
        'Wild Herb',
        'Sunrise Herb',
        'Silver Azalea',
        'Fire Flake Flower',
        NULL, NULL, NULL, NULL, NULL
      ),
      (
        'Pure Powder Reagent',
        '[1]'::jsonb,
        1.8000,
        3.2000,
        'Clear Liquid Reagent (craft)',
        'Dry Mane Grass',
        'Fire Flake Flower',
        'Silver Azalea',
        'Sunrise Herb',
        NULL, NULL, NULL, NULL, NULL
      ),
      (
        'Gem Polisher',
        '[1,2]'::jsonb,
        0.8500,
        1.1000,
        'Clear Liquid Reagent (craft)',
        'Pure Powder Reagent (craft)',
        'Powder of Darkness',
        'Sturdy Alchemy Catalyst',
        NULL, NULL, NULL, NULL, NULL, NULL
      ),
      (
        'Elixir of Demihuman Hunt',
        '[]'::jsonb,
        3.0000,
        5.5000,
        'Pure Powder Reagent',
        'Trace of Savagery',
        'Bear Blood',
        'Fir Sap',
        'Legendary Beast''s Blood',
        'Black Stone Powder',
        NULL, NULL, NULL, NULL
      ),
      (
        'Imperial Crafting Delivery: Alchemy Box',
        '[3]'::jsonb,
        0.0000,
        0.0000,
        'Gem Polisher (packed)',
        'Black Stone Powder',
        NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "alchemy_recipes"`);
  }
}
