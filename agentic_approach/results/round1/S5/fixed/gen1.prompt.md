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
6. Return one complete file in a single ```typescript block. It is saved as `cucumber-tsflow-specs/src/step_definitions/generated.steps.ts`:
   write its imports relative to that path, in the style of STEP FILES.

# PROJECT CODE (declarations only)
```ts
// ---- cucumber-tsflow-specs/src/step_definitions/prepare.ts ----
import { formatterHelpers, ITestCaseHookParameter } from "@cucumber/cucumber";
import { after, before, binding } from "cucumber-tsflow";
import fsExtra from "fs-extra";
import path from "path";
import { TestRunner } from "../support/runner";
const projectPath = path.join(__dirname, "..", "..", "..");
const projectNodeModulePath = path.join(projectPath, "node_modules");
const cucumberPath = path.join(projectNodeModulePath, "@cucumber", "cucumber");
const tsNodePath = path.join(projectNodeModulePath, "ts-node");
const projectLibPath = path.join(projectPath, "cucumber-tsflow");
const log4jsPath = path.join(projectLibPath, "node_modules", "log4js");
@binding([TestRunner])
class Prepare {
  public constructor(private readonly runner: TestRunner) { ... }
  @before()
  public setupTestDir({ gherkinDocument, pickle }: ITestCaseHookParameter) { ... }
  @after()
  public tearDownTestDir() { ... }
  private setupNodeModules() { ... }
  private writeDefaultFiles(tags: string[]) { ... }
}
export = Prepare;

// ---- cucumber-tsflow-specs/src/support/formatter_output_helpers.ts ----
import * as messages from "@cucumber/messages";
interface IJsonFeature {
  elements: IJsonScenario[];
  uri: string;
}
interface IJsonScenario {
  steps: IJsonStep[];
}
interface IJsonStep {
  match?: {
    location?: string;
  };
  result?: {
    duration?: number;
    error_message?: string;
  };
}
function valueOrDefault<T>(value: T | null | undefined, defaultValue: T): T { ... }
function normalizeExceptionAndUri(exception: string, cwd: string): string { ... }
function normalizeMessage(obj: any, cwd: string): void { ... }
export function normalizeMessageOutput(
  envelopeObjects: messages.Envelope[],
  cwd: string,
): messages.Envelope[] { ... }
export function stripMetaMessages(
  envelopeObjects: messages.Envelope[],
): messages.Envelope[] { ... }
export function normalizeJsonOutput(str: string, cwd: string): IJsonFeature[] { ... }
export const ignorableKeys = [
  "meta",
  "uri",
  "line",
  "astNodeId",
  "astNodeIds",
  "hookId",
  "id",
  "pickleId",
  "pickleStepId",
  "stepDefinitionIds",
  "testCaseId",
  "testCaseStartedId",
  "testStepId",
  "nanos",
  "seconds",
  "message",
];

// ---- cucumber-tsflow-specs/src/support/helpers.ts ----
import { formatterHelpers } from "@cucumber/cucumber";
import * as messages from "@cucumber/messages";
import * as assert from "node:assert";
import util, { inspect } from "util";
const { getGherkinStepMap } = formatterHelpers.GherkinDocumentParser;
const { getPickleStepMap, getStepKeyword } = formatterHelpers.PickleParser;
function doesHaveValue<T>(value: T | null | undefined): value is T { ... }
export function parseEnvString(str: string): NodeJS.ProcessEnv { ... }
export function dump(val: unknown): string { ... }
export interface IStepTextAndResult {
  text: string;
  result: messages.TestStepResult;
}
export type SimpleAttachment = Pick<
  messages.Attachment,
  "body" | "mediaType" | "contentEncoding"
>;
export class Extractor {
  public constructor(private readonly envelopes: messages.Envelope[]) { ... }
  public static logsFromAttachments(
    attachments: messages.Attachment[],
  ): string[] { ... }
  public static simplifyAttachment(
    attachment: messages.Attachment,
  ): SimpleAttachment { ... }
  public getPickleNamesInOrderOfExecution(): string[] { ... }
  public getPickleStep(
    pickleName: string,
    stepText: string,
  ): messages.PickleStep { ... }
  public getHookByName(hookName: string): messages.Hook { ... }
  public getHookExecutions(
    pickleName: string,
    hookId: string,
  ): messages.TestStep[] { ... }
  public getTestCaseResult(pickleName: string): messages.TestStepResult { ... }
  public getTestStepResults(
    pickleName: string,
    attempt = 0,
  ): IStepTextAndResult[] { ... }
  public getAttachmentsForStep(
    pickleName: string,
    stepText: string,
  ): messages.Attachment[] { ... }
  public getAttachmentsForHook(
    pickleName: string,
    isBeforeHook: boolean,
  ): messages.Attachment[] { ... }
  private getPickle(pickleName: string): messages.Pickle { ... }
  private getGherkinDocument(uri: string): messages.GherkinDocument { ... }
  private getTestCase(pickleId: string): messages.TestCase { ... }
  private getTestCaseStarted(
    testCaseId: string,
    attempt = 0,
  ): messages.TestCaseStarted { ... }
  private getPickleStepByStepText(
    pickle: messages.Pickle,
    gherkinDocument: messages.GherkinDocument,
    stepText: string,
  ): messages.PickleStep { ... }
  private getTestStepAttachments(
    testCaseStartedId: string,
    testStepId: string,
  ): messages.Attachment[] { ... }
}

// ---- cucumber-tsflow-specs/src/support/runner.ts ----
import * as messageStreams from "@cucumber/message-streams";
import * as messages from "@cucumber/messages";
import assert from "assert";
import { execFile } from "child_process";
import expect from "expect";
import path from "path";
import { Writable } from "stream";
import { finished } from "stream/promises";
import stripAnsi from "strip-ansi";
import VError from "verror";
import { Extractor } from "./helpers";
import { TestDir } from "./testDir";
const projectPath = path.join(__dirname, "..", "..", "..");
const cucumberBinPath = path.join(
  projectPath,
  "node_modules",
  ".bin",
  "cucumber-js",
);
interface IRunResult {
  error: any;
  stderr: string;
  stdout: string;
}
interface ILastRun {
  error: any;
  errorOutput: string;
  envelopes: messages.Envelope[];
  output: string;
}
export class TestRunner {
  public readonly dir = new TestDir();
  public sharedEnv?: NodeJS.ProcessEnv;
  public spawn: boolean = false;
  public debug: boolean = false;
  public worldParameters?: any;
  public verifiedLastRunError!: boolean;
  private _lastRun?: ILastRun;
  public get lastRun(): ILastRun { ... }
  public get extractor(): Extractor { ... }
  public async run(
    envOverride: NodeJS.ProcessEnv | null = null,
  ): Promise<void> { ... }
}

// ---- cucumber-tsflow-specs/src/support/testDir.ts ----
import assert from "assert";
import fs, { ReadStream, WriteStream } from "fs";
import path from "path";
export class TestDir {
  private _path?: string;
  public get path(): string { ... }
  public set path(newPath: string) { ... }
  public readFileStream(
    ...pathParts: string[] | [string[]]
  ): ReadStream | null { ... }
  public writeFileStream(...pathParts: string[] | [string[]]): WriteStream { ... }
  public readFile(...pathParts: string[] | [string[]]): string | null { ... }
  public writeFile(pathParts: string | string[], data: string): void { ... }
  public mkdir(...pathParts: string[] | [string[]]): string { ... }
  private getPath(...pathParts: string[] | [string[]]): string { ... }
}
```

# STEP FILES (the project's other step definitions, bodies removed)
```ts
// ---- cucumber-tsflow-specs/src/step_definitions/cucumber_steps.ts ----
import { binding, then, when } from "cucumber-tsflow";
import expect from "expect";
import { parseEnvString } from "../support/helpers";
import { TestRunner } from "../support/runner";
function escapeRegex(text: string): string { ... }
function createFlexibleOutputRegex(text: string): RegExp { ... }
function countMatches(output: string, text: string): number { ... }
function expectOutputToContain(output: string, text: string): void { ... }
@binding([TestRunner])
class CucumberSteps {
  public constructor(private readonly runner: TestRunner) { ... }
  @when("my env includes {string}")
  public setEnvironment(envString: string) { ... }
  @when("I run cucumber-js with env `{}`")
  public async runCucumberWithEnv(envString: string) { ... }
  @then("it fails")
  public ensureFailure() { ... }
  @then("the output contains {string}")
  @then("the output contains text:")
  public checkStdoutContains(text: string) { ... }
  @then("the output contains {string} once")
  @then("the output contains text once:")
  public checkStdoutContainsOnce(text: string) { ... }
  @then("the output does not contain {string}")
  @then("the output does not contain text:")
  public checkStdoutDoesNotContains(text: string) { ... }
  @then("the error output contains {string}")
  @then("the error output contains text:")
  public checkStderrContains(text: string) { ... }
  @then("the error output does not contain {string}")
  @then("the error output does not contain text:")
  public checkStderrDoesNotContains(text: string) { ... }
}
export = CucumberSteps;

// ---- cucumber-tsflow-specs/src/step_definitions/file_steps.ts ----
import { binding, given } from "cucumber-tsflow";
import { TestRunner } from "../support/runner";
@binding([TestRunner])
class FileSteps {
  public constructor(private readonly runner: TestRunner) { ... }
  @given("an empty file named {string}")
  public newEmptyFile(filePath: string) { ... }
  @given("a directory named {string}")
  public async newDir(filePath: string) { ... }
}
export = FileSteps;

// ---- cucumber-tsflow-specs/src/step_definitions/scenario_steps.ts ----
import { DataTable } from "@cucumber/cucumber";
import * as messages from "@cucumber/messages";
import { binding, then } from "cucumber-tsflow";
import expect from "expect";
import { Extractor } from "../support/helpers";
import { TestRunner } from "../support/runner";
const ENCODING_MAP: { [key: string]: messages.AttachmentContentEncoding } = {
  IDENTITY: messages.AttachmentContentEncoding.IDENTITY,
  BASE64: messages.AttachmentContentEncoding.BASE64,
};
@binding([TestRunner])
class ScenarioSteps {
  public constructor(private readonly runner: TestRunner) { ... }
  @then("it runs {int} scenarios")
  public checkScenarioCount(expectedCount: number) { ... }
  @then("it runs the scenario {string}")
  public checkRunSingleScenario(scenario: string) { ... }
  @then("it runs the scenarios:")
  public checkScenarios(table: DataTable) { ... }
  @then("scenario {string} has status {string}")
  public checkScenarioStatus(name: string, status: string) { ... }
  @then("scenario {string} step {string} has the attachments:")
  public checkStepAttachment(
    pickleName: string,
    stepText: string,
    table: DataTable,
  ) { ... }
  @then("scenario {string} {string} hook has the attachments:")
  public checkHookAttachment(
    pickleName: string,
    hookKeyword: string,
    table: DataTable,
  ) { ... }
  @then("scenario {string} step {string} has the logs:")
  public checkStepLogs(pickleName: string, stepName: string, logs: DataTable) { ... }
  @then("scenario {string} step {string} has no attachments")
  public checkNoStepLogs(pickleName: string, stepName: string) { ... }
}
export = ScenarioSteps;
```

# SCENARIO
```gherkin
Feature: Support for Cucumber hooks

    @newApis
    Scenario: Binding named hooks
        Given a file named "features/a.feature" with:
            """feature
            Feature: Feature
                Scenario: example
                    Given a step
            """
        And a file named "step_definitions/steps.ts" with:
            """ts
            import {binding, given, before, after} from 'cucumber-tsflow';

            @binding()
            class Steps {
                private state = 'hook has not executed';

                @before({name: 'setup environment'})
                public before() {
                    this.state = 'before hook executed';
                }

                @given("a step")
                public given() {
                    console.log(this.state);
                    this.state = 'step has executed';
                }

                @after({name: 'tear down environment'})
                public after() {
                    console.log(this.state);
                }
            }

            export = Steps;
            """
        When I run cucumber-js
        Then it passes
        And the hook "setup environment" was executed exactly once on scenario "example"
        And the hook "tear down environment" was executed exactly once on scenario "example"
```
