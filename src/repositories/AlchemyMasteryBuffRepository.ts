import { Repository } from 'typeorm';
import AppDataSource from '../config/data-source';
import { AlchemyMasteryBuff } from '../entities/AlchemyMasteryBuff';

export class AlchemyMasteryBuffRepository {
  private get repository(): Repository<AlchemyMasteryBuff> {
    return AppDataSource.getRepository(AlchemyMasteryBuff);
  }

  async findByBracketMastery(masteryBracket: number): Promise<AlchemyMasteryBuff | null> {
    return this.repository.findOne({ where: { mastery: masteryBracket } });
  }
}
