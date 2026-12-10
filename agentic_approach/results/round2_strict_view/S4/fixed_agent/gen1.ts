import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', async function (this: ICustomWorld, table: DataTable) {
  const [userData] = table.hashes();
  assert.ok(userData, 'Expected at least one row of user profile data');
  this.context.createUserDto = userData;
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
  assert.ok(id, 'Created user ID is missing from the create user response');
  this.context.deletedUserId = id;

  const deleteResponse = await this.server.inject({
    method: 'DELETE',
    url: `/api/v1/users/${id}`,
  });
  this.context.latestResponse = deleteResponse;

  assert.ok(
    deleteResponse.statusCode >= 200 && deleteResponse.statusCode < 300,
    `Expected a successful delete, got status ${deleteResponse.statusCode}: ${deleteResponse.body}`,
  );
});

Then('I cannot see my user in a list of all users', async function (this: ICustomWorld) {
  const deletedUserId = this.context.deletedUserId as string | undefined;
  assert.ok(deletedUserId, 'No deleted user ID available');

  const listResponse = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  this.context.latestResponse = listResponse;
  assert.strictEqual(listResponse.statusCode, 200);

  const users = listResponse.json<Paginated<UserModel>>();
  assert.ok(
    !users.data.some((user) => user.id === deletedUserId),
    `User ${deletedUserId} should not appear in the list of all users`,
  );
});
