import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', async function (this: ICustomWorld, table: DataTable) {
  const [row] = table.hashes();
  assert.ok(row, 'Expected a data table row with user profile data');
  this.context.createUserDto = row;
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
  assert.ok(response, 'Expected a response from the create user request');
  const body = response.json<{ id: string }>();
  assert.strictEqual(typeof body.id, 'string');
  assert.ok(body.id.length > 0, 'Expected a non-empty user ID');
});

Then('I can see my user in a list of all users', async function (this: ICustomWorld) {
  const createResponse = this.context.latestResponse;
  assert.ok(createResponse, 'Expected a response from the create user request');
  const { id } = createResponse.json<{ id: string }>();

  const listResponse = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  const users = listResponse.json<Paginated<UserModel>>();

  assert.ok(
    users.data.some((user) => user.id === id),
    `Expected user with ID ${id} to be in the list of all users`,
  );
});
