import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', async function (this: ICustomWorld, table: DataTable) {
  const [row] = table.hashes();
  assert.ok(row, 'Expected at least one row of user profile data');
  this.context.createUserDto = row;
});

When('I send a request to create a user', async function (this: ICustomWorld) {
  assert.ok(this.context.createUserDto, 'User profile data has not been provided');
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});

Then('I receive my user ID', async function (this: ICustomWorld) {
  const response = this.context.latestResponse;
  assert.ok(response, 'No response has been received');
  const body = response.json<{ id?: unknown }>();
  assert.strictEqual(typeof body.id, 'string', `Expected a user ID in the response, got: ${response.body}`);
  assert.ok((body.id as string).length > 0, 'Expected a non-empty user ID');
});

Then('I can see my user in a list of all users', async function (this: ICustomWorld) {
  const createResponse = this.context.latestResponse;
  assert.ok(createResponse, 'No create user response has been received');
  const { id } = createResponse.json<{ id: string }>();

  const listResponse = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  const users = listResponse.json<Paginated<UserModel>>();

  assert.ok(
    users.data.some((user) => user.id === id),
    `Expected user ${id} to be in the list of all users`,
  );
});
