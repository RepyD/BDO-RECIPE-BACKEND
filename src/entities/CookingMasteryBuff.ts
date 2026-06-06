import { Column, Entity, PrimaryColumn } from 'typeorm';

/** Percentage stats as points (0.64 = 0.64%). Rows: mastery 0–3000 step 50. */
@Entity({ name: 'cooking_mastery_buffs' })
export class CookingMasteryBuff {
  /** Cooking mastery bracket (0–3000, steps of 50). */
  @PrimaryColumn({ type: 'int' })
  mastery!: number;

  @Column({ type: 'numeric', precision: 10, scale: 4, name: 'product_increase_amount' })
  productIncreaseAmount!: number;

  @Column({ type: 'numeric', precision: 10, scale: 4, name: 'by_product_amount_increase' })
  byProductAmountIncrease!: number;

  @Column({ type: 'numeric', precision: 10, scale: 4, name: 'rare_product_amount_increase' })
  rareProductAmountIncrease!: number;

  @Column({ type: 'numeric', precision: 10, scale: 4, name: 'mass_product_chance' })
  massProductChance!: number;

  @Column({ type: 'numeric', precision: 10, scale: 4, name: 'imperial_silver_bonus' })
  imperialSilverBonus!: number;
}
