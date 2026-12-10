import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', async function (this: ICustomWorld, table: DataTable) {
  this.context.createUserDto = table.hashes()[0];
});

When('I send a request to create a user', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});

Given('I send a request to delete my user', async function (this: ICustomWorld) {
  const createdUser = this.context.latestResponse?.json<{ id: string }>();
  assert.ok(createdUser?.id, 'No user ID available from the create user response');
  this.context.deletedUserId = createdUser.id;
  this.context.latestResponse = await this.server.inject({
    method: 'DELETE',
    url: `/api/v1/users/${createdUser.id}`,
  });
});

Then('I cannot see my user in a list of all users', async function (this: ICustomWorld) {
  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  const users = response.json<Paginated<UserModel>>();
  const deletedUserId = this.context.deletedUserId as string;
  assert.ok(
    !users.data.some((user) => user.id === deletedUserId),
    `User ${deletedUserId} is still present in the list of all users`,
  );
});
