# Test case 14 (hooks)

## Original

```ts
// ---- cucumber-tsflow-specs/src/step_definitions/cucumber_steps.ts ----
  @when("I run cucumber-js")
  public async runCucumber() {
    await this.runner.run();
  }

  @then("it passes")
  public checkPassed() {
    const { lastRun } = this.runner;

    if (lastRun?.error != null) {
      throw new Error(
        `Last run errored unexpectedly. Output:\n\n${lastRun.output}\n\n` +
          `Error Output:\n\n${lastRun.errorOutput}`,
      );
    }
  }

  @then("it fails")
  public ensureFailure() {
    const exitCode = this.runner.lastRun.error?.code ?? 0;
    expect(exitCode).not.toBe(0);

    this.runner.verifiedLastRunError = true;
  }

  @then("the output contains {string}")
  @then("the output contains text:")
  public checkStdoutContains(text: string) {
    expectOutputToContain(this.runner.lastRun.output, text);
  }

  @then("the output does not contain {string}")
  @then("the output does not contain text:")
  public checkStdoutDoesNotContains(text: string) {
    expect(this.runner.lastRun.output).not.toContain(text);
  }

  @then("the error output contains {string}")
  @then("the error output contains text:")
  public checkStderrContains(text: string) {
    expect(this.runner.lastRun.errorOutput).toContain(text);
  }

// ---- cucumber-tsflow-specs/src/step_definitions/file_steps.ts ----
  @given("a file named {string} with:")
  public newFile(filePath: string, fileContent: string) {
    this.runner.dir.writeFile(filePath, fileContent);
  }

// ---- cucumber-tsflow-specs/src/step_definitions/scenario_steps.ts ----
  @then("the hook {string} was executed on scenario {string}")
  public checkNamedHookExecution(hookName: string, scenarioName: string) {
    const hook = this.runner.extractor.getHookByName(hookName);
    const executions = this.runner.extractor.getHookExecutions(
      scenarioName,
      hook.id,
    );

    assert(
      executions.length === 1,
      `Hook ${hookName} executed ${executions.length} times on scenario "${scenarioName}"`,
    );
  }
```

## Generated (non-fixed scenario)

_Source: `test_case_14 copy.md`_

```ts
import { binding, given, then, when } from "cucumber-tsflow";

import { TestRunner } from "../support/runner";

@binding([TestRunner])
class HookSteps {
  public constructor(private readonly runner: TestRunner) {}

  @given("a file named {string} with:")
  public async writeFile(filePath: string, contents: string) {
    await this.runner.dir.writeFile(filePath, contents);
  }

  @when("I run cucumber-js")
  public async runCucumber() {
    await this.runner.run();
  }

  @then("it passes")
  public async checkPasses() {
    if (this.runner.lastRun.error != null) {
      throw new Error(this.runner.lastRun.errorOutput);
    }
  }

  @then("the output does not contain {string}")
  public async checkOutputDoesNotContain(text: string) {
    if (this.runner.lastRun.output.includes(text)) {
      throw new Error(`Output contains "${text}"`);
    }
  }

  @then("the output contains {string}")
  public async checkOutputContains(text: string) {
    if (!this.runner.lastRun.output.includes(text)) {
      throw new Error(`Output does not contain "${text}"`);
    }
  }

  @then("the output contains text:")
  public async checkOutputContainsText(text: string) {
    if (!this.runner.lastRun.output.includes(text)) {
      throw new Error(`Output does not contain "${text}"`);
    }
  }

  @then("the error output contains text:")
  public async checkErrorOutputContainsText(text: string) {
    if (!this.runner.lastRun.errorOutput.includes(text)) {
      throw new Error(`Error output does not contain "${text}"`);
    }
  }

  @then("the hook {string} was executed on scenario {string}")
  public async checkHookExecuted(hookName: string, scenarioName: string) {
    const hook = await this.runner.extractor.getHookByName(hookName);
    const executions = await this.runner.extractor.getHookExecutions(
      scenarioName,
      hook.id,
    );

    if (executions.length === 0) {
      throw new Error(
        `Hook "${hookName}" was not executed on scenario "${scenarioName}"`,
      );
    }
  }
}

export = HookSteps;
```

## Generated (fixed scenario)

_Source: `test_case_14 copy 2.md`_

```ts
import { binding, given, when, then } from "cucumber-tsflow";
import { TestRunner } from "../support/runner";

@binding([TestRunner])
class HookSteps {
  public constructor(private readonly runner: TestRunner) {}

  @given("a file named {string} with:")
  public async writeFile(filePath: string, content: string) {
    await this.runner.dir.writeFile(filePath, content);
  }

  @when("I run cucumber-js")
  public async runCucumber() {
    await this.runner.run();
  }

  @then("it passes")
  public async checkPasses() {
    if (this.runner.lastRun.error != null) {
      throw new Error(
        `Expected cucumber-js to pass, but it failed:\n${this.runner.lastRun.errorOutput}`,
      );
    }
  }

  @then("it fails")
  public async checkFails() {
    if (this.runner.lastRun.error == null) {
      throw new Error("Expected cucumber-js to fail, but it passed.");
    }
  }

  @then("the output does not contain {string}")
  public async checkOutputDoesNotContain(text: string) {
    if (this.runner.lastRun.output.includes(text)) {
      throw new Error(`Expected output not to contain "${text}".`);
    }
  }

  @then("the output contains {string}")
  public async checkOutputContains(text: string) {
    if (!this.runner.lastRun.output.includes(text)) {
      throw new Error(`Expected output to contain "${text}".`);
    }
  }

  @then("the error output contains text:")
  public async checkErrorOutputContains(text: string) {
    if (!this.runner.lastRun.errorOutput.includes(text)) {
      throw new Error(`Expected error output to contain:\n${text}`);
    }
  }

  @then('the hook {string} was executed on scenario {string}')
  public async checkHookExecuted(hookName: string, scenarioName: string) {
    const hook = await this.runner.extractor.getHookByName(hookName);
    const executions = await this.runner.extractor.getHookExecutions(
      scenarioName,
      hook.id,
    );

    if (executions.length === 0) {
      throw new Error(
        `Expected hook "${hookName}" to be executed on scenario "${scenarioName}".`,
      );
    }
  }
}

export = HookSteps;
```
