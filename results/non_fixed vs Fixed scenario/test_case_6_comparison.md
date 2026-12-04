# Test case 6 (create-user)

## Original

```ts
// ---- tests/shared/common.steps.ts ----
Then(
  /^I receive an error "(.*)" with status code (\d+)$/,
  async function (this: ICustomWorld, errorMessage: string, statusCode: string) {
    assert.strictEqual(this.context.latestResponse!.statusCode, +statusCode);
    assert.strictEqual(this.context.latestResponse!.statusMessage, errorMessage);
  },
);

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

Then('I receive my user ID', function (this: ICustomWorld) {
  assert.deepStrictEqual(typeof this.context.latestResponse!.json().id, 'string');
});

Then('I can see my user in a list of all users', async function (this: ICustomWorld) {
  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  const users = response.json<Paginated<UserModel>>();
  assert.strictEqual(
    users.data.some((item) => item.id === this.context.latestResponse!.json().id),
    true,
  );
});
```

## Generated (non-fixed scenario)

_Source: `test_case_6.md`_

```ts
import assert from 'node:assert';
import { Given, Then, When } from '@cucumber/cucumber';
import type { DataTable } from '@cucumber/cucumber';
import type { ICustomWorld } from '../support/custom-world.ts';
Given('user profile data', async function (this: ICustomWorld, table: DataTable) {
  this.context.createUserDto = table.rowsHash();
});
When('I send a request to create a user', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});
Then('I receive my user ID', async function (this: ICustomWorld) {
  assert.strictEqual(this.context.latestResponse!.statusCode, 201);
  assert.ok(this.context.latestResponse!.json().id);
});
Then('I can see my user in a list of all users', async function (this: ICustomWorld) {
  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  const users = response.json<{ data: Array<{ id: string }> }>();
  assert.ok(
    users.data.some((item) => item.id === this.context.latestResponse!.json().id),
  );
});
Then(
  'I receive an error {string} with status code {int}',
  async function (this: ICustomWorld, message: string, statusCode: number) {
    assert.strictEqual(this.context.latestResponse!.statusCode, statusCode);
    assert.strictEqual(this.context.latestResponse!.json().message, message);
  },
);
```

## Generated (fixed scenario)

_Source: `test_case_6 copy.md`_

```ts
import assert from 'node:assert';
import { Given, When, Then } from '@cucumber/cucumber';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given(
  'no user exists with email {string}',
  async function (this: ICustomWorld, email: string) {
    await this.db`DELETE FROM users WHERE email = ${email}`;
  },
);

Given(
  'user profile data',
  async function (this: ICustomWorld, dataTable) {
    this.context.createUserDto = dataTable.hashes()[0];
  },
);

When(
  'I send a POST request to "/api/v1/users" with the user profile data',
  async function (this: ICustomWorld) {
    this.context.latestResponse = await this.server.inject({
      method: 'POST',
      url: '/api/v1/users',
      payload: this.context.createUserDto,
    });
  },
);

Then(
  'the response contains a user ID as a non-empty string',
  async function (this: ICustomWorld) {
    const id = this.context.latestResponse!.json().id;

    assert.strictEqual(typeof id, 'string');
    assert.ok(id.length > 0);

    this.context.createdUserId = id;
  },
);

Then(
  'the response status code is {int}',
  async function (this: ICustomWorld, statusCode: number) {
    assert.strictEqual(this.context.latestResponse!.statusCode, statusCode);
  },
);

When(
  'I send a GET request to "/api/v1/users"',
  async function (this: ICustomWorld) {
    this.context.latestResponse = await this.server.inject({
      method: 'GET',
      url: '/api/v1/users',
    });
  },
);

Then(
  'the returned user list contains a user with the email {string}',
  async function (this: ICustomWorld, email: string) {
    const users = this.context.latestResponse!.json<Paginated<UserModel>>();

    assert.ok(users.data.some((user) => user.email === email));
  },
);

Then(
  'the returned user has the ID received in the creation response',
  async function (this: ICustomWorld) {
    const users = this.context.latestResponse!.json<Paginated<UserModel>>();

    assert.ok(
      users.data.some((user) => user.id === this.context.createdUserId),
    );
  },
);

Then(
  'the response status message is {string}',
  async function (this: ICustomWorld, message: string) {
    assert.strictEqual(this.context.latestResponse!.json().message, message);
  },
);
```
