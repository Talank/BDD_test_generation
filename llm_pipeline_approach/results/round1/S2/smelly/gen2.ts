import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', async function (this: ICustomWorld, table: DataTable) {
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

Then('I receive my user ID', async function (this: ICustomWorld) {
  const response = this.context.latestResponse;
  assert.ok(response, 'No response received from the create user request');
  assert.ok(
    response.statusCode >= 200 && response.statusCode < 300,
    `Expected a successful status code, got ${response.statusCode}: ${response.body}`,
  );
  const body = response.json<{ id: string }>();
  assert.strictEqual(typeof body.id, 'string');
  assert.ok(body.id.length > 0, 'Received an empty user ID');
});

Then('I can see my user in a list of all users', async function (this: ICustomWorld) {
  const createResponse = this.context.latestResponse;
  assert.ok(createResponse, 'No response received from the create user request');
  const { id } = createResponse.json<{ id: string }>();

  const listResponse = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  assert.strictEqual(listResponse.statusCode, 200);

  const users = listResponse.json<Paginated<UserModel>>();
  assert.ok(
    users.data.some((user) => user.id === id),
    `User with ID ${id} was not found in the list of all users`,
  );
});
