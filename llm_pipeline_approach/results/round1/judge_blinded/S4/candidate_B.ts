import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('<step 1>', function (this: ICustomWorld, table: DataTable) {
  this.context.createUserDto = table.hashes()[0];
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
  this.context.userId = id;

  this.context.latestResponse = await this.server.inject({
    method: 'DELETE',
    url: `/api/v1/users/${id}`,
  });
});

Then('<step 4>', async function (this: ICustomWorld) {
  const userId = this.context.userId as string;
  assert.ok(userId, 'No user ID available');

  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });

  assert.strictEqual(response.statusCode, 200);
  assert.ok(
    !response.body.includes(userId),
    `User ${userId} is still present in the list of all users`,
  );
});
