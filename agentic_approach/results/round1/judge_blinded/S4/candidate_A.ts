import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('<step 1>', async function (this: ICustomWorld, table: DataTable) {
  const [userData] = table.hashes() as Record<string, string>[];
  this.context.createUserDto = userData;
});

When('<step 2>', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});

Given('<step 3>', async function (this: ICustomWorld) {
  const createResponse = this.context.latestResponse;
  assert.ok(createResponse, 'No create user response available');
  const { id } = createResponse.json<{ id: string }>();
  this.context.deletedUserId = id;

  this.context.latestResponse = await this.server.inject({
    method: 'DELETE',
    url: `/api/v1/users/${id}`,
  });
});

Then('<step 4>', async function (this: ICustomWorld) {
  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  this.context.latestResponse = response;

  const users = response.json<Paginated<UserModel>>();
  const deletedUserId = this.context.deletedUserId as string;
  assert.ok(
    !users.data.some((user) => user.id === deletedUserId),
    `User ${deletedUserId} is still present in the list of all users`,
  );
});
