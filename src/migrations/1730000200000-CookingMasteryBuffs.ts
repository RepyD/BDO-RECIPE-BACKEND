import { MigrationInterface, QueryRunner, Table } from 'typeorm';

/** [mastery, productInc, byProductInc, rareInc, massChance, imperial] — all as percentage points. */
const COOKING_MASTERY_BUFF_ROWS: readonly (readonly number[])[] = [
  [0, 0, 0, 0, 0, 0],
  [50, 0.64, 0.64, 0.25, 10.89, 1.85],
  [100, 0.96, 0.96, 0.36, 11.76, 2.96],
  [150, 1.35, 1.35, 0.49, 12.67, 4.33],
  [200, 1.8, 1.8, 0.64, 13.62, 5.95],
  [250, 2.31, 2.31, 0.81, 14.59, 7.84],
  [300, 2.89, 2.89, 1.0, 15.6, 9.99],
  [350, 3.53, 3.53, 1.21, 16.65, 12.39],
  [400, 4.24, 4.24, 1.44, 17.72, 15.05],
  [450, 5.02, 5.02, 1.69, 18.84, 17.98],
  [500, 5.86, 5.86, 1.96, 19.98, 21.16],
  [550, 6.76, 6.76, 2.25, 21.16, 24.6],
  [600, 7.73, 7.73, 2.56, 22.37, 28.3],
  [650, 8.76, 8.76, 2.89, 23.62, 32.26],
  [700, 9.86, 9.86, 3.24, 24.9, 36.48],
  [750, 11.02, 11.02, 3.61, 26.21, 40.96],
  [800, 12.25, 12.25, 4.0, 27.56, 45.7],
  [850, 13.54, 13.54, 4.41, 28.94, 50.69],
  [900, 14.9, 14.9, 4.84, 30.58, 55.95],
  [950, 16.32, 16.32, 5.29, 32.26, 61.47],
  [1000, 17.81, 17.81, 5.76, 33.99, 67.24],
  [1050, 19.36, 19.36, 6.25, 35.76, 73.27],
  [1100, 20.98, 20.98, 6.76, 37.58, 79.57],
  [1150, 22.66, 22.66, 7.29, 39.44, 86.12],
  [1200, 24.4, 24.4, 7.84, 41.34, 92.93],
  [1250, 26.21, 26.21, 8.41, 44.22, 95.84],
  [1300, 28.09, 28.09, 9.0, 47.2, 98.8],
  [1350, 30.03, 30.03, 9.61, 50.27, 101.81],
  [1400, 32.04, 32.04, 10.24, 53.44, 104.86],
  [1450, 34.11, 34.11, 10.89, 56.7, 107.95],
  [1500, 36.24, 36.24, 11.56, 60.06, 111.09],
  [1550, 38.44, 38.44, 12.25, 63.52, 114.28],
  [1600, 40.7, 40.7, 12.96, 67.08, 117.51],
  [1650, 43.03, 43.03, 13.69, 70.73, 120.78],
  [1700, 45.43, 45.43, 14.44, 74.48, 124.1],
  [1750, 47.89, 47.89, 15.21, 78.32, 127.46],
  [1800, 50.41, 50.41, 16.0, 82.26, 130.87],
  [1850, 53.0, 53.0, 16.81, 86.3, 134.33],
  [1900, 55.65, 55.65, 17.64, 90.44, 137.83],
  [1950, 58.37, 58.37, 18.49, 99.5, 141.37],
  [2000, 61.15, 61.15, 19.36, 100.0, 144.96],
  [2050, 61.92, 61.92, 19.6, 100.0, 146.77],
  [2100, 62.68, 62.68, 19.84, 100.0, 148.59],
  [2150, 63.45, 63.45, 20.09, 100.0, 150.4],
  [2200, 64.21, 64.21, 20.33, 100.0, 152.21],
  [2250, 64.98, 64.98, 20.57, 100.0, 154.02],
  [2300, 65.74, 65.74, 20.81, 100.0, 155.84],
  [2350, 66.51, 66.51, 21.05, 100.0, 157.65],
  [2400, 67.27, 67.27, 21.3, 100.0, 159.46],
  [2450, 68.04, 68.04, 21.54, 100.0, 161.27],
  [2500, 68.8, 68.8, 21.78, 100.0, 163.09],
  [2550, 69.57, 69.57, 22.02, 100.0, 164.9],
  [2600, 70.33, 70.33, 22.26, 100.0, 166.71],
  [2650, 71.09, 71.09, 22.51, 100.0, 168.52],
  [2700, 71.86, 71.86, 22.75, 100.0, 170.34],
  [2750, 72.62, 72.62, 22.99, 100.0, 172.15],
  [2800, 73.39, 73.39, 23.23, 100.0, 173.96],
  [2850, 74.15, 74.15, 23.47, 100.0, 175.77],
  [2900, 74.92, 74.92, 23.72, 100.0, 177.59],
  [2950, 75.68, 75.68, 23.96, 100.0, 179.4],
  [3000, 76.45, 76.45, 24.2, 100.0, 181.25],
];

export class CookingMasteryBuffs1730000200000 implements MigrationInterface {
  name = 'CookingMasteryBuffs1730000200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'cooking_mastery_buffs',
        columns: [
          { name: 'mastery', type: 'int', isPrimary: true, isNullable: false },
          {
            name: 'product_increase_amount',
            type: 'numeric',
            precision: 10,
            scale: 4,
            isNullable: false,
          },
          {
            name: 'by_product_amount_increase',
            type: 'numeric',
            precision: 10,
            scale: 4,
            isNullable: false,
          },
          {
            name: 'rare_product_amount_increase',
            type: 'numeric',
            precision: 10,
            scale: 4,
            isNullable: false,
          },
          {
            name: 'mass_product_chance',
            type: 'numeric',
            precision: 10,
            scale: 4,
            isNullable: false,
          },
          {
            name: 'imperial_silver_bonus',
            type: 'numeric',
            precision: 10,
            scale: 4,
            isNullable: false,
          },
        ],
      }),
      true,
    );

    const valuesSql = COOKING_MASTERY_BUFF_ROWS.map(
      ([m, p, b, r, mass, i]) => `(${m}, ${p}, ${b}, ${r}, ${mass}, ${i})`,
    ).join(',\n');

    await queryRunner.query(`
      INSERT INTO "cooking_mastery_buffs" (
        "mastery",
        "product_increase_amount",
        "by_product_amount_increase",
        "rare_product_amount_increase",
        "mass_product_chance",
        "imperial_silver_bonus"
      ) VALUES
      ${valuesSql}
      ON CONFLICT ("mastery") DO UPDATE SET
        "product_increase_amount" = EXCLUDED."product_increase_amount",
        "by_product_amount_increase" = EXCLUDED."by_product_amount_increase",
        "rare_product_amount_increase" = EXCLUDED."rare_product_amount_increase",
        "mass_product_chance" = EXCLUDED."mass_product_chance",
        "imperial_silver_bonus" = EXCLUDED."imperial_silver_bonus"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('cooking_mastery_buffs');
  }
}
