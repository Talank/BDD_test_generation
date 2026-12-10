import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', async function (this: ICustomWorld, table: DataTable) {
  const [row] = table.hashes();
  this.context.createUserDto = row;
});

When('I send a request to create a user', async function (this: ICustomWorld) {
  const response = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
  this.context.latestResponse = response;
});

Given('I send a request to delete my user', async function (this: ICustomWorld) {
  const createResponse = this.context.latestResponse;
  assert.ok(createResponse, 'No create user response found');
  const { id } = createResponse.json() as { id: string };
  assert.ok(id, 'Create user response does not contain a user ID');
  this.context.deletedUserId = id;

  const response = await this.server.inject({
    method: 'DELETE',
    url: `/api/v1/users/${id}`,
  });
  this.context.latestResponse = response;
});

Then('I cannot see my user in a list of all users', async function (this: ICustomWorld) {
  const deletedUserId = this.context.deletedUserId as string;
  assert.ok(deletedUserId, 'No deleted user ID found');

  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  this.context.latestResponse = response;

  const users = response.json() as Paginated<UserModel>;
  const found = users.data.some((user) => user.id === deletedUserId);
  assert.strictEqual(found, false, `User ${deletedUserId} is still in the list of users`);
});
