import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';

import { CreateUserInput } from './model/create-users.input';
import { User } from './model/users.model';
import { UserService } from './users.service';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => User, { nullable: true })
  getUser(@Args('id', { type: () => ID }) id: string) {
    return this.userService.getUser(id);
  }

  @Query(() => [User])
  listUsers() {
    return this.userService.listUsers();
  }

  @Mutation(() => User)
  createUser(@Args('input') input: CreateUserInput) {
    return this.userService.createUser(input);
  }
}
