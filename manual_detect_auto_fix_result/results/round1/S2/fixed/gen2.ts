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

Then('I receive my user ID as a string', async function (this: ICustomWorld) {
  const response = this.context.latestResponse;
  assert.ok(response, 'No response received');
  const body = response.json<{ id: string }>();
  assert.strictEqual(typeof body.id, 'string');
});

Then(
  'I can see my user ID in the first page of the paginated list of all users',
  async function (this: ICustomWorld) {
    const createResponse = this.context.latestResponse;
    assert.ok(createResponse, 'No create user response received');
    const { id } = createResponse.json<{ id: string }>();

    const listResponse = await this.server.inject({
      method: 'GET',
      url: '/api/v1/users',
    });
    const page = listResponse.json<Paginated<UserModel>>();

    assert.ok(
      page.data.some((user) => user.id === id),
      `User with id ${id} not found in the first page of users`,
    );
  },
);
