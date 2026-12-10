import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('<step 1>', function (this: ICustomWorld, dataTable: DataTable) {
  const [createUserDto] = dataTable.hashes() as Record<string, string>[];
  this.context.createUserDto = createUserDto;
});

When('<step 2>', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});

Then(
  '<step 3>',
  function (this: ICustomWorld, errorName: string, statusCode: number) {
    const response = this.context.latestResponse;
    assert.ok(response, 'No response was received');
    assert.strictEqual(response.statusCode, statusCode);
    const body = response.json() as { error?: string };
    assert.strictEqual(body.error, errorName);
  },
);
