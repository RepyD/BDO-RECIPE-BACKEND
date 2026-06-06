import { Column, Entity, PrimaryColumn } from 'typeorm';

/** Percentage stats are stored as points (5.76 = 5.76%). Rows: mastery 0–3000 step 50. */
@Entity({ name: 'alchemy_mastery_buffs' })
export class AlchemyMasteryBuff {
  /** Alchemy mastery bracket (0–3000, steps of 50). */
  @PrimaryColumn({ type: 'int' })
  mastery!: number;

  @Column({ type: 'numeric', precision: 10, scale: 4, name: 'product_increase_amount' })
  productIncreaseAmount!: number;

  @Column({ type: 'numeric', precision: 10, scale: 4, name: 'chance_common_item' })
  chanceCommonItem!: number;

  @Column({ type: 'numeric', precision: 10, scale: 4, name: 'chance_special_items' })
  chanceSpecialItems!: number;

  @Column({ type: 'numeric', precision: 10, scale: 4, name: 'chance_rare_items' })
  chanceRareItems!: number;

  @Column({ type: 'numeric', precision: 10, scale: 4, name: 'imperial_silver_bonus' })
  imperialSilverBonus!: number;
}
