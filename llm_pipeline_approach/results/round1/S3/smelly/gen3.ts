import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', function (this: ICustomWorld, dataTable: DataTable) {
  const [createUserDto] = dataTable.hashes() as Record<string, string>[];
  this.context.createUserDto = createUserDto;
});

When('I send a request to create a user', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});

Then(
  'I receive an error {string} with status code {int}',
  function (this: ICustomWorld, errorName: string, statusCode: number) {
    const response = this.context.latestResponse;
    assert.ok(response, 'No response was received');
    assert.strictEqual(response.statusCode, statusCode);
    const body = response.json() as { error?: string };
    assert.strictEqual(body.error, errorName);
  },
);
