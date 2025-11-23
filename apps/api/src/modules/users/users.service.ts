import { InjectModel, Model } from 'nestjs-dynamoose';

import { Injectable } from '@nestjs/common';

import { CreateUserInput } from './model/create-users.input';
import { User } from './model/users.model';

@Injectable()
export class UserService {
  constructor(
    @InjectModel('User')
    private readonly userModel: Model<User>,
  ) {}

  async createUser(input: CreateUserInput): Promise<User> {
    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    const item = {
      PK: `USER#${id}`,
      SK: `USER#${id}`,
      id,
      username: input.username,
      email: input.email,
      createdAt,
      entityType: 'USER',
    };

    await this.userModel.create(item);
    return item;
  }

  async getUser(id: string): Promise<User | null> {
    return this.userModel.get({
      PK: `USER#${id}`,
      SK: `USER#${id}`,
    });
  }

  async listUsers(): Promise<User[]> {
    const result = await this.userModel.scan('entityType').eq('USER').exec();
    return result;
  }
}
