import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', async function (this: ICustomWorld, dataTable: DataTable) {
  const [row] = dataTable.hashes() as Record<string, string>[];
  this.context.createUserDto = row;
});

When('I send a request to create a user', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});

Then(
  'I receive a response with status code {int} and status message {string}',
  async function (this: ICustomWorld, statusCode: number, statusMessage: string) {
    const response = this.context.latestResponse;
    assert.ok(response, 'No response has been received');
    assert.strictEqual(response.statusCode, statusCode);
    assert.strictEqual(response.statusMessage, statusMessage);
  },
);
