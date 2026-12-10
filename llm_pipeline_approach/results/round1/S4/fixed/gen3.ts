import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', function (this: ICustomWorld, table: DataTable) {
  const [row] = table.hashes();
  this.context.createUserDto = row;
});

When('I send a request to create a user', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});

When(
  'I send a request to delete my user and receive a {int} No Content response',
  async function (this: ICustomWorld, statusCode: number) {
    const createResponse = this.context.latestResponse;
    assert.ok(createResponse, 'No create user response available');
    const { id } = createResponse.json<{ id: string }>();
    assert.ok(id, 'Created user ID is missing');
    this.context.deletedUserId = id;

    this.context.latestResponse = await this.server.inject({
      method: 'DELETE',
      url: `/api/v1/users/${id}`,
    });

    assert.strictEqual(this.context.latestResponse.statusCode, statusCode);
  },
);

Then('I cannot see my user in a list of all users', async function (this: ICustomWorld) {
  const deletedUserId = this.context.deletedUserId as string;
  assert.ok(deletedUserId, 'Deleted user ID is missing');

  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  this.context.latestResponse = response;

  const users = response.json<Paginated<UserModel>>();
  assert.ok(
    !users.data.some((user) => user.id === deletedUserId),
    `User ${deletedUserId} is still present in the list of users`,
  );
});
