import { Repository } from 'typeorm';
import AppDataSource from '../config/data-source';
import { BaseMaterial } from '../entities/BaseMaterial';

export class BaseMaterialRepository {
  private get repository(): Repository<BaseMaterial> {
    return AppDataSource.getRepository(BaseMaterial);
  }

  async findById(id: number): Promise<BaseMaterial | null> {
    return this.repository.findOne({ where: { id }, relations: ['icon'] });
  }
}
