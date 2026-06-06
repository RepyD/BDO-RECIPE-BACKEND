import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Icon } from './Icon';
import { RecipeIngredient } from './RecipeIngredient';

@Entity({ name: 'alchemy_recipes' })
export class AlchemyRecipe {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 500 })
  title!: string;

  @Column({ type: 'text', name: 'effect_description', nullable: true })
  effectDescription!: string | null;

  /**
   * 0/1 — when 1, alchemy mastery product increase changes expected base output and
   * a fixed-rate high-grade line applies (see app yield formulas).
   */
  @Column({ type: 'smallint', name: 'mastery_effect' })
  masteryEffect!: number;

  @Column({ name: 'icon_id', type: 'int', nullable: true })
  iconId!: number | null;

  @ManyToOne(() => Icon, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'icon_id' })
  icon!: Icon | null;

  @OneToMany(() => RecipeIngredient, (ri) => ri.parentRecipe)
  ingredientRows!: RecipeIngredient[];
}
