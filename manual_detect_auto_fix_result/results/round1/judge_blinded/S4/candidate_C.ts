import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('<step 1>', async function (this: ICustomWorld, table: DataTable) {
  this.context.createUserDto = table.hashes()[0];
});

When('<step 2>', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});

When(
  '<step 3>',
  async function (this: ICustomWorld, statusCode: number) {
    const createResponse = this.context.latestResponse;
    assert.ok(createResponse, 'No create user response available');
    const { id } = createResponse.json<{ id: string }>();
    assert.ok(id, 'Created user ID is missing from the response');
    this.context.userId = id;

    const response = await this.server.inject({
      method: 'DELETE',
      url: `/api/v1/users/${id}`,
    });
    this.context.latestResponse = response;

    assert.strictEqual(response.statusCode, statusCode);
  },
);

Then('<step 4>', async function (this: ICustomWorld) {
  const userId = this.context.userId as string;
  assert.ok(userId, 'No user ID stored in context');

  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  const users = response.json<Paginated<UserModel>>();

  assert.ok(
    !users.data.some((user) => user.id === userId),
    `User ${userId} is still present in the list of users`,
  );
});
