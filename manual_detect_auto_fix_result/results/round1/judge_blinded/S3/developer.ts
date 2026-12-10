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

// tests/shared/common.steps.ts
Then(
  '<step 3>',
  async function (this: ICustomWorld, errorMessage: string, statusCode: string) {
    assert.strictEqual(this.context.latestResponse!.statusCode, +statusCode);
    assert.strictEqual(this.context.latestResponse!.statusMessage, errorMessage);
  },
);
