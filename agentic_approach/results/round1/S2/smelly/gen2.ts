import assert from 'node:assert';
import { type DataTable, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';

Given('user profile data', async function (this: ICustomWorld, dataTable: DataTable) {
  const [userData] = dataTable.hashes();
  this.context.createUserDto = userData;
});

When('I send a request to create a user', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    payload: this.context.createUserDto,
  });
});

Then('I receive my user ID', async function (this: ICustomWorld) {
  const response = this.context.latestResponse;
  assert.ok(response, 'No response was received');
  const body = response.json<{ id: string }>();
  assert.strictEqual(typeof body.id, 'string');
  assert.ok(body.id.length > 0, 'User ID is empty');
});

Then('I can see my user in a list of all users', async function (this: ICustomWorld) {
  const createUserDto = this.context.createUserDto;
  assert.ok(createUserDto, 'No user data was provided');

  const response = await this.server.inject({
    method: 'GET',
    url: '/api/v1/users',
  });
  this.context.latestResponse = response;

  const body = response.json<Paginated<UserModel>>();
  const user = body.data.find((item) => item.email === createUserDto.email);
  assert.ok(user, `User with email "${createUserDto.email}" was not found in the list`);
});
