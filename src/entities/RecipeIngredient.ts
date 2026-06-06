import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { AlchemyRecipe } from './AlchemyRecipe';
import { BaseMaterial } from './BaseMaterial';

/** One line in a recipe: either a base material or another recipe (sub-craft). */
@Entity({ name: 'recipe_ingredients' })
export class RecipeIngredient {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'parent_recipe_id', type: 'int' })
  parentRecipeId!: number;

  @ManyToOne(() => AlchemyRecipe, (r) => r.ingredientRows, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'parent_recipe_id' })
  parentRecipe!: AlchemyRecipe;

  @Column({ name: 'sort_order', type: 'int' })
  sortOrder!: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  quantity!: number;

  @Column({ name: 'base_material_id', type: 'int', nullable: true })
  baseMaterialId!: number | null;

  @ManyToOne(() => BaseMaterial, { nullable: true, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'base_material_id' })
  baseMaterial!: BaseMaterial | null;

  @Column({ name: 'ingredient_recipe_id', type: 'int', nullable: true })
  ingredientRecipeId!: number | null;

  @ManyToOne(() => AlchemyRecipe, { nullable: true, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'ingredient_recipe_id' })
  ingredientRecipe!: AlchemyRecipe | null;
}
