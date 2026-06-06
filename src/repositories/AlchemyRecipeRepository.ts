import { Repository } from 'typeorm';
import AppDataSource from '../config/data-source';
import { AlchemyRecipe } from '../entities/AlchemyRecipe';

export class AlchemyRecipeRepository {
  private get repository(): Repository<AlchemyRecipe> {
    return AppDataSource.getRepository(AlchemyRecipe);
  }

  async findAllOrdered(): Promise<AlchemyRecipe[]> {
    return this.repository.find({ order: { title: 'ASC' }, relations: ['icon'] });
  }

  async findById(id: number): Promise<AlchemyRecipe | null> {
    return this.repository.findOne({ where: { id } });
  }

  async findByIdWithIngredientLines(id: number): Promise<AlchemyRecipe | null> {
    return this.repository
      .createQueryBuilder('r')
      .leftJoinAndSelect('r.icon', 'rIcon')
      .leftJoinAndSelect('r.ingredientRows', 'ri')
      .leftJoinAndSelect('ri.baseMaterial', 'bm')
      .leftJoinAndSelect('bm.icon', 'bmIcon')
      .leftJoinAndSelect('ri.ingredientRecipe', 'sub')
      .leftJoinAndSelect('sub.icon', 'subIcon')
      .where('r.id = :id', { id })
      .orderBy('ri.sort_order', 'ASC')
      .getOne();
  }

  /** Same relations as findByIdWithIngredientLines, for all ids in one query. */
  async findByIdsWithIngredientLines(ids: number[]): Promise<AlchemyRecipe[]> {
    if (ids.length === 0) {
      return [];
    }
    const rows = await this.repository
      .createQueryBuilder('r')
      .leftJoinAndSelect('r.icon', 'rIcon')
      .leftJoinAndSelect('r.ingredientRows', 'ri')
      .leftJoinAndSelect('ri.baseMaterial', 'bm')
      .leftJoinAndSelect('bm.icon', 'bmIcon')
      .leftJoinAndSelect('ri.ingredientRecipe', 'sub')
      .leftJoinAndSelect('sub.icon', 'subIcon')
      .where('r.id IN (:...ids)', { ids })
      .orderBy('r.id', 'ASC')
      .addOrderBy('ri.sort_order', 'ASC')
      .getMany();
    return rows;
  }
}
