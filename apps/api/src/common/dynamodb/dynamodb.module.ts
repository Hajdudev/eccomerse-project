import { DynamooseModule } from 'nestjs-dynamoose';

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    DynamooseModule.forRoot({
      local: process.env.IS_DDB_LOCAL === 'true',
      aws: { region: process.env.REGION },
      table: {
        create: process.env.IS_DDB_LOCAL === 'true',
        prefix: `${process.env.SERVICE || 'svc'}-${process.env.STAGE || 'dev'}-`,
        suffix: '-table',
      },
    }),
  ],
  exports: [DynamooseModule],
})
export class DynamoDBModule {}
