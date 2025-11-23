import { DynamooseModule } from 'nestjs-dynamoose';

import { Module } from '@nestjs/common';

import { UserSchema } from './schema/users.schema';
import { UserResolver } from './users.resolver';
import { UserService } from './users.service';

@Module({
  imports: [
    DynamooseModule.forFeature([
      {
        name: 'User',
        schema: UserSchema,
      },
    ]),
  ],
  providers: [UserService, UserResolver],
  exports: [UserService],
})
export class UserModule {}
