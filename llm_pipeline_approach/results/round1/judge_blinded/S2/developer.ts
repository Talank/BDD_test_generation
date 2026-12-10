// tests/user/user.steps.ts
Given('<step 1>', function (this: ICustomWorld, table) {
  this.context.createUserDto = table.hashes()[0];
});

// tests/user/user.steps.ts
When('<step 2>', async function (this: ICustomWorld) {
  this.context.latestResponse = await this.server.inject({
    method: 'POST',
    url: '/api/v1/users',
    body: this.context.createUserDto,
  });
});

// tests/user/user.steps.ts
Then('<step 3>', function (this: ICustomWorld) {
  assert.deepStrictEqual(typeof this.context.latestResponse!.json().id, 'string');
});

// tests/user/user.steps.ts
Then('<step 4>', async function (this: ICustomWorld) {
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
