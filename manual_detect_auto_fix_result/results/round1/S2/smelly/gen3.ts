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

Then('I receive my user ID', async function (this: ICustomWorld) {
  const response = this.context.latestResponse;
  assert.ok(response, 'No response received');
  const body = response.json<{ id: string }>();
  assert.strictEqual(typeof body.id, 'string');
  assert.ok(body.id.length > 0, 'Received an empty user ID');
});

Then('I can see my user in a list of all users', async function (this: ICustomWorld) {
  const createResponse = this.context.latestResponse;
  assert.ok(createResponse, 'No create user response available');
  const { id } = createResponse.json<{ id: string }>();

  const listResponse = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  this.context.latestResponse = listResponse;

  const users = listResponse.json<Paginated<UserModel>>();
  const myUser = users.data.find((user) => user.id === id);
  assert.ok(myUser, `User with id ${id} not found in the list of all users`);
  assert.strictEqual(myUser.email, this.context.createUserDto?.email);
});
