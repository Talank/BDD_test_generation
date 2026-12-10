import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('<step 1>', function (this: ICustomWorld, dataTable: DataTable) {
  this.context.createUserDto = dataTable.hashes()[0];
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
    assert.ok(this.context.latestResponse, 'No user creation response available');
    const { id } = this.context.latestResponse.json<{ id: string }>();
    assert.ok(id, 'No user ID received from the user creation response');
    this.context.deletedUserId = id;

    const response = await this.server.inject({
      method: 'DELETE',
      url: `/api/v1/users/${id}`,
    });
    this.context.latestResponse = response;

    assert.strictEqual(response.statusCode, statusCode);
  },
);

Then('<step 4>', async function (this: ICustomWorld) {
  const userId = this.context.deletedUserId as string | undefined;
  assert.ok(userId, 'No deleted user ID available');

  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  this.context.latestResponse = response;

  assert.strictEqual(response.statusCode, 200);
  assert.ok(
    !response.body.includes(userId),
    `User ${userId} is still present in the list of all users`,
  );
});
