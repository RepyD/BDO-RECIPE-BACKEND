import { MigrationInterface, QueryRunner } from 'typeorm';
import {
  collectBaseMaterialNames,
  HARMONY_INGREDIENT_LINKS,
  HARMONY_RECIPE_ROWS,
} from '../seeds/harmonyDraughtCatalog';

export class BaseMaterialsAndRecipeIngredients1730000400000 implements MigrationInterface {
  name = 'BaseMaterialsAndRecipeIngredients1730000400000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "base_materials" (
        "id" SERIAL NOT NULL,
        "name" character varying(255) NOT NULL,
        CONSTRAINT "UQ_base_materials_name" UNIQUE ("name"),
        CONSTRAINT "PK_base_materials_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "recipe_ingredients" (
        "id" SERIAL NOT NULL,
        "parent_recipe_id" integer NOT NULL,
        "sort_order" integer NOT NULL,
        "quantity" numeric(10, 2) NOT NULL DEFAULT 1,
        "base_material_id" integer,
        "ingredient_recipe_id" integer,
        CONSTRAINT "PK_recipe_ingredients_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_recipe_ingredients_parent" FOREIGN KEY ("parent_recipe_id") REFERENCES "alchemy_recipes"("id") ON DELETE CASCADE ON UPDATE NO ACTION,
        CONSTRAINT "FK_recipe_ingredients_base_material" FOREIGN KEY ("base_material_id") REFERENCES "base_materials"("id") ON DELETE RESTRICT ON UPDATE NO ACTION,
        CONSTRAINT "FK_recipe_ingredients_ingredient_recipe" FOREIGN KEY ("ingredient_recipe_id") REFERENCES "alchemy_recipes"("id") ON DELETE RESTRICT ON UPDATE NO ACTION,
        CONSTRAINT "CHK_recipe_ingredients_one_target" CHECK (
          ("base_material_id" IS NOT NULL AND "ingredient_recipe_id" IS NULL)
          OR ("base_material_id" IS NULL AND "ingredient_recipe_id" IS NOT NULL)
        ),
        CONSTRAINT "UQ_recipe_ingredients_line" UNIQUE ("parent_recipe_id", "sort_order")
      )
    `);

    const dropCols = [
      'use_recipes',
      'ingredient_1',
      'ingredient_2',
      'ingredient_3',
      'ingredient_4',
      'ingredient_5',
      'ingredient_6',
      'ingredient_7',
      'ingredient_8',
      'ingredient_9',
      'ingredient_10',
    ];
    for (const col of dropCols) {
      await queryRunner.query(`ALTER TABLE "alchemy_recipes" DROP COLUMN IF EXISTS "${col}"`);
    }

    await queryRunner.query(`DELETE FROM "alchemy_recipes"`);

    for (const r of HARMONY_RECIPE_ROWS) {
      await queryRunner.query(
        `INSERT INTO "alchemy_recipes" ("title", "yields_blue", "yields_green") VALUES ($1, $2, $3)`,
        [r.title, r.yieldsBlue, r.yieldsGreen],
      );
    }

    const recipeRows = (await queryRunner.query(
      `SELECT "id", "title" FROM "alchemy_recipes"`,
    )) as { id: number; title: string }[];
    const titleToRecipeId = new Map(recipeRows.map((x) => [x.title, x.id]));
    const recipeTitleSet = new Set(HARMONY_RECIPE_ROWS.map((x) => x.title));

    for (const name of collectBaseMaterialNames()) {
      await queryRunner.query(`INSERT INTO "base_materials" ("name") VALUES ($1) ON CONFLICT ("name") DO NOTHING`, [
        name,
      ]);
    }

    const matRows = (await queryRunner.query(`SELECT "id", "name" FROM "base_materials"`)) as {
      id: number;
      name: string;
    }[];
    const nameToMaterialId = new Map(matRows.map((x) => [x.name, x.id]));

    for (const link of HARMONY_INGREDIENT_LINKS) {
      const parentId = titleToRecipeId.get(link.parentTitle);
      if (parentId == null) {
        throw new Error(`Missing parent recipe title: ${link.parentTitle}`);
      }

      if (recipeTitleSet.has(link.ingredientTitle)) {
        const subId = titleToRecipeId.get(link.ingredientTitle);
        if (subId == null) {
          throw new Error(`Missing ingredient recipe title: ${link.ingredientTitle}`);
        }
        await queryRunner.query(
          `INSERT INTO "recipe_ingredients" ("parent_recipe_id", "sort_order", "quantity", "base_material_id", "ingredient_recipe_id") VALUES ($1, $2, $3, NULL, $4)`,
          [parentId, link.sortOrder, link.quantity, subId],
        );
      } else {
        const matId = nameToMaterialId.get(link.ingredientTitle);
        if (matId == null) {
          throw new Error(`Missing base material name: ${link.ingredientTitle}`);
        }
        await queryRunner.query(
          `INSERT INTO "recipe_ingredients" ("parent_recipe_id", "sort_order", "quantity", "base_material_id", "ingredient_recipe_id") VALUES ($1, $2, $3, $4, NULL)`,
          [parentId, link.sortOrder, link.quantity, matId],
        );
      }
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "recipe_ingredients"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "base_materials"`);
    await queryRunner.query(`DELETE FROM "alchemy_recipes"`);
    await queryRunner.query(`
      ALTER TABLE "alchemy_recipes"
        ADD COLUMN IF NOT EXISTS "use_recipes" jsonb NOT NULL DEFAULT '[]'::jsonb
    `);
    for (let i = 1; i <= 10; i += 1) {
      await queryRunner.query(
        `ALTER TABLE "alchemy_recipes" ADD COLUMN IF NOT EXISTS "ingredient_${i}" character varying(255)`,
      );
    }
  }
}
