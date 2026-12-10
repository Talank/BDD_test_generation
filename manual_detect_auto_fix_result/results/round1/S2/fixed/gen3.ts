import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', async function (this: ICustomWorld, table: DataTable) {
  const [userProfile] = table.hashes();
  assert.ok(userProfile, 'Expected one row of user profile data');
  this.context.createUserDto = userProfile;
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
  assert.ok(response, 'Expected a response to the create user request');
  const body = response.json<{ id: unknown }>();
  assert.strictEqual(typeof body.id, 'string');
  this.context.userId = body.id;
});

Then(
  'I can see my user ID in the first page of the paginated list of all users',
  async function (this: ICustomWorld) {
    const userId = this.context.userId;
    assert.ok(userId, 'Expected a user ID from the create user response');

    this.context.latestResponse = await this.server.inject({
      method: 'GET',
      url: '/api/v1/users',
    });

    const page = this.context.latestResponse.json<Paginated<UserModel>>();
    const ids = page.data.map((user) => user.id);
    assert.ok(ids.includes(userId as string), `Expected user ID ${String(userId)} in the first page of users`);
  },
);
