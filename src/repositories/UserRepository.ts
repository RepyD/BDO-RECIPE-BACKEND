import { Repository } from 'typeorm';
import AppDataSource from '../config/data-source';
import { User } from '../entities/User';

export class UserRepository {
  private get repository(): Repository<User> {
    return AppDataSource.getRepository(User);
  }

  async findByUsername(username: string): Promise<User | null> {
    return this.repository.findOne({ where: { username } });
  }

  async findById(id: number): Promise<User | null> {
    return this.repository.findOne({ where: { id } });
  }
}
