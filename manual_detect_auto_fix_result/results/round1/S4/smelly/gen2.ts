import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', function (this: ICustomWorld, table: DataTable) {
  const [userData] = table.hashes();
  this.context.createUserDto = userData;
});

When('I send a request to create a user', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});

Given('I send a request to delete my user', async function (this: ICustomWorld) {
  assert.ok(this.context.latestResponse, 'No create user response available');
  const { id } = this.context.latestResponse.json<{ id: string }>();
  this.context.deletedUserId = id;
  this.context.latestResponse = await this.server.inject({
    method: 'DELETE',
    url: `/api/v1/users/${id}`,
  });
});

Then('I cannot see my user in a list of all users', async function (this: ICustomWorld) {
  const deletedUserId = this.context.deletedUserId as string;
  const res = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  const body = res.json<Paginated<UserModel>>();
  assert.ok(
    !body.data.some((user) => user.id === deletedUserId),
    `User ${deletedUserId} is still present in the list of users`,
  );
});
