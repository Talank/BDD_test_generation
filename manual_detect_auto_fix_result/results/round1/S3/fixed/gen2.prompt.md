# ROLE
You write the cucumber-js step definitions for a Gherkin scenario in an existing project.
The scenario says what to test; your code wires each step to the project's existing code.

# RULES
1. Define every step of the scenario, Background included, and nothing else: one step definition per distinct step text.
2. Each step definition does what its step text says, no more and no less.
3. Call only code listed in PROJECT CODE, the Cucumber API, Node.js built-ins and the libraries the
   project already imports. Never invent a function, field, selector or URL.
4. Keep each step's text exactly as written. Values that vary become parameters: quoted text → {string},
   a number → {int} or {float}. In a Scenario Outline, match the values that Examples put in, not `<name>`.
5. Share values between steps the way the project does (through `this`, or through injected binding classes).
   Use `async function`, not arrow functions, when a step uses `this`.
6. Return one complete file in a single ```typescript block. It is saved as `tests/user/generated.steps.ts`:
   write its imports relative to that path, in the style of STEP FILES.

# PROJECT CODE (declarations only)
```ts
// ---- tests/support/common-hooks.ts ----
import { After, Before, type ITestCaseHookParameter, setDefaultTimeout } from '@cucumber/cucumber';
import { getDb } from '#src/shared/db/postgres.ts';
import type { ICustomWorld } from './custom-world.ts';
import { buildApp } from './server.ts';
setDefaultTimeout(process.env.PWDEBUG ? -1 : 60 * 1000);
Before({ tags: '@pending' }, () => 'skipped' as unknown as undefined);
Before({ tags: '@debug' }, function (this: ICustomWorld) { ... });
Before(async function (this: ICustomWorld, { pickle }: ITestCaseHookParameter) { ... });
After(async function (this: ICustomWorld, { result }: ITestCaseHookParameter) { ... });

// ---- tests/support/custom-world.ts ----
import { type IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import type * as messages from '@cucumber/messages';
import type { FastifyInstance, LightMyRequestResponse } from 'fastify';
import type postgres from 'postgres';
export interface TestContext {
  createUserDto?: Record<string, string>;
  latestResponse?: LightMyRequestResponse;
  [key: string]: unknown;
}
export interface ICustomWorld extends World {
  debug: boolean;
  feature?: messages.Pickle;
  testName?: string;
  startTime?: Date;
  db: ReturnType<typeof postgres>;
  server: FastifyInstance;
  context: TestContext;
}
export class CustomWorld extends World implements ICustomWorld {
  constructor(options: IWorldOptions) { ... }
  debug = false;
  server = undefined as unknown as FastifyInstance;
  db = undefined as unknown as ReturnType<typeof postgres>;
  context: TestContext = {};
}
setWorldConstructor(CustomWorld);

// ---- tests/support/server.ts ----
import Fastify, { LogController } from 'fastify';
import server from '../../src/server/index.ts';
export const buildApp = async () => { ... };

// ---- tests/user/create-user/create-user.k6.ts ----
import { check, sleep } from 'k6';
import http, { type RefinedResponse, type ResponseType } from 'k6/http';
import { Counter, Rate, Trend } from 'k6/metrics';
import type { Options } from 'k6/options';
const createUserDuration = new Trend('create_user_duration', true);
const createUserFailRate = new Rate('create_user_fail_rate');
const createdUsers = new Counter('created_users');
export const options: Options = {
  scenarios: {
    seed_users: {
      executor: 'constant-arrival-rate',
      duration: '2s',
      rate: 150,
      timeUnit: '1s',
      preAllocatedVUs: 150,
      maxVUs: 300,
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<500', 'p(99)<1000'],
    http_req_failed: ['rate<0.05'],
    create_user_duration: ['p(95)<500'],
    create_user_fail_rate: ['rate<0.05'],
  },
};
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789';
function randomString(length: number): string { ... }
interface CreateUserResponse {
  id: string;
}
function assertCreated(res: RefinedResponse<ResponseType>): boolean { ... }
export default function () { ... }

// ---- HTTP endpoints of the application ----
// POST /v1/users    (src/modules/user/commands/create-user/create-user.route.ts)
// DELETE /v1/users/:id    (src/modules/user/commands/delete-user/delete-user.route.ts)
// GET /v1/users    (src/modules/user/queries/find-users/find-users.route.ts)
// route prefix /api    (src/server/index.ts)
```

# STEP FILES (the project's other step definitions, bodies removed)
```ts
// ---- tests/user/user.steps.ts ----
import assert from 'node:assert';
import { Before, Given, Then, When } from '@cucumber/cucumber';
import type { UserModel } from '#src/modules/user/database/user.repository.ts';
import type { Paginated } from '#src/shared/db/repository.port.ts';
import type { ICustomWorld } from '../support/custom-world.ts';
Before({ tags: '@user' }, async function (this: ICustomWorld) { ... });
Then('I receive my user ID', function (this: ICustomWorld) { ... });
Then('I can see my user in a list of all users', async function (this: ICustomWorld) { ... });
Then('I send a request to delete my user', async function (this: ICustomWorld) { ... });
Then('I cannot see my user in a list of all users', async function (this: ICustomWorld) { ... });
```

# SCENARIO
```gherkin
Feature: Create a user

  @user
  Scenario Outline: I try to create a user with invalid data
    Given user profile data
      | email   | country   | street   | postalCode   |
      | <Email> | <Country> | <Street> | <PostalCode> |
    When I send a request to create a user
    Then I receive a response with status code 400 and status message "Bad Request"

    Examples:
      | Email          | Country | Street      | PostalCode |
      | johngmail.com  | England | Road Avenue | 29145      |
      | john@gmail.com | 123     | Road Avenue | 29145      |
      | johng@mail.com | England | 123         | 29145      |
      | johng@mail.com | England | Road Avenue | @          |
      | #@!$           | $#@1    | %542        | !321       |
```
