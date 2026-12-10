import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', async function (this: ICustomWorld, table: DataTable) {
  const [row] = table.hashes();
  assert.ok(row, 'Expected one row of user profile data');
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

Then('I receive my user ID as a string', async function (this: ICustomWorld) {
  const response = this.context.latestResponse;
  assert.ok(response, 'No response has been received');
  const body = response.json<{ id: unknown }>();
  assert.strictEqual(typeof body.id, 'string');
  this.context.userId = body.id;
});

Then(
  'I can see my user ID in the first page of the paginated list of all users',
  async function (this: ICustomWorld) {
    const userId = this.context.userId;
    assert.strictEqual(typeof userId, 'string', 'No user ID has been received');
    const response = await this.server.inject({
      method: 'GET',
      url: '/api/v1/users',
    });
    const page = response.json<Paginated<UserModel>>();
    assert.ok(
      page.data.some((user) => user.id === userId),
      `User ${String(userId)} was not found in the first page of users`,
    );
  },
);
