import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', async function (this: ICustomWorld, table: DataTable) {
  const [profile] = table.hashes();
  this.context.createUserDto = profile;
});

When('I send a request to create a user', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});

When('I successfully send a request to delete my user', async function (this: ICustomWorld) {
  const createResponse = this.context.latestResponse;
  assert.ok(createResponse, 'No create user response available');
  const { id } = createResponse.json<{ id: string }>();
  assert.ok(id, 'Create user response does not contain an id');
  this.context.userId = id;

  const response = await this.server.inject({
    method: 'DELETE',
    url: `/api/v1/users/${id}`,
  });
  this.context.latestResponse = response;

  assert.ok(
    response.statusCode >= 200 && response.statusCode < 300,
    `Expected a successful status code, got ${response.statusCode}: ${response.body}`,
  );
});

Then('I cannot see my user in a list of all users', async function (this: ICustomWorld) {
  const userId = this.context.userId as string;
  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  const users = response.json<Paginated<UserModel>>();
  assert.ok(
    !users.data.some((user) => user.id === userId),
    `User ${userId} is still present in the list of all users`,
  );
});
