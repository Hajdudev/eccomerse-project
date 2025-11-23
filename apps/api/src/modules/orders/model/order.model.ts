import { User } from 'src/modules/users/model/users.model';

import { Field, Float, ID, ObjectType } from '@nestjs/graphql';

import { OrderStatus } from './order-status.enum';

@ObjectType()
export class Order {
  @Field(() => ID)
  id: string;

  @Field(() => ID)
  userId: string;

  @Field()
  title: string;

  @Field(() => Float)
  price: number;

  @Field({ nullable: true })
  body?: string;

  @Field(() => OrderStatus)
  status: OrderStatus;

  @Field()
  createdAt: string;

  @Field(() => User)
  user: User;
}
