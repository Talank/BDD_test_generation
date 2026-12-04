# Test case 7 (delete-user)

## Original

```ts
// ---- tests/user/user.steps.ts ----
Given(/^user profile data$/, function (this: ICustomWorld, table) {
  this.context.createUserDto = table.hashes()[0];
});

When('I send a request to create a user', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    body: this.context.createUserDto,
  });
});

Then('I send a request to delete my user', async function (this: ICustomWorld) {
  const response = await this.server.inject({
    method: 'DELETE',
    url: `/api/v1/users/${this.context.latestResponse!.json().id}`,
  });
  assert.strictEqual(response.statusCode, 204);
});

Then('I cannot see my user in a list of all users', async function (this: ICustomWorld) {
  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  const users = response.json<Paginated<UserModel>>();
  assert.strictEqual(
    users.data.some((item) => item.id === this.context.latestResponse!.json().id),
    false,
  );
});
```

## Generated (non-fixed scenario)

_Source: `test_case_7.md`_

```ts
import assert from 'node:assert';
import { Given, Then, When } from '@cucumber/cucumber';
import type { DataTable } from '@cucumber/cucumber';
import type { ICustomWorld } from '../support/custom-world.ts';
Given(
  'user profile data',
  async function (this: ICustomWorld, dataTable: DataTable) {
    this.context.createUserDto = dataTable.rowsHash();
  },
);
When('I send a request to create a user', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});
Given('I send a request to delete my user', async function (this: ICustomWorld) {
  const userId = this.context.latestResponse!.json().id;
  this.context.latestResponse = await this.server.inject({
    method: 'DELETE',
    url: /api/v1/users/${userId},
  });
});
Then('I cannot see my user in a list of all users', async function (this: ICustomWorld) {
  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  const users = response.json<{ data: Array<{ id: string }> }>();
  const userId = this.context.createUserDto!.email;
  assert.strictEqual(
    users.data.some((item) => item.id === this.context.latestResponse?.json().id),
    false,
  );
});
```

## Generated (fixed scenario)

_Source: `test_case_7 copy.md`_

```ts
import assert from 'node:assert';
import { Given, When, Then } from '@cucumber/cucumber';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', function (this: ICustomWorld, dataTable) {
  this.context.createUserDto = dataTable.hashes()[0];
});

When('I send a request to create a user', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});

Then('the user creation response status code is {int}', function (this: ICustomWorld, statusCode: number) {
  assert.strictEqual(this.context.latestResponse!.statusCode, statusCode);
});

Then('the user creation response contains a user ID', function (this: ICustomWorld) {
  const userId = this.context.latestResponse!.json<{ id: string }>().id;
  assert.strictEqual(typeof userId, 'string');
  this.context.createdUserId = userId;
});

When('I send a request to delete the created user', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'DELETE',
    url: `/api/v1/users/${this.context.createdUserId}`,
  });
});

Then('the user deletion response status code is {int}', function (this: ICustomWorld, statusCode: number) {
  assert.strictEqual(this.context.latestResponse!.statusCode, statusCode);
});

When('I send a request to retrieve all users', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
});

Then('the response status code is {int}', function (this: ICustomWorld, statusCode: number) {
  assert.strictEqual(this.context.latestResponse!.statusCode, statusCode);
});

Then("the list of all users does not contain the created user's ID", function (this: ICustomWorld) {
  const users = this.context.latestResponse!.json<{ data: { id: string }[] }>();
  assert.strictEqual(
    users.data.some((user) => user.id === this.context.createdUserId),
    false,
  );
});
```
