import * as messages from "@cucumber/messages";
import { binding, given, then, when } from "cucumber-tsflow";
import expect from "expect";
import { TestRunner } from "../support/runner";

@binding([TestRunner])
class GeneratedSteps {
  public constructor(private readonly runner: TestRunner) {}

  @given("a file named {string} with:")
  public newFile(filePath: string, fileContent: string) {
    this.runner.dir.writeFile(filePath, fileContent);
  }

  @when("I run cucumber-js")
  public async runCucumber() {
    await this.runner.run();
  }

  @then("it passes")
  public ensureSuccess() {
    const lastRun = this.runner.lastRun;
    if (lastRun.error) {
      throw new Error(
        `Expected cucumber-js to pass but it failed.\n` +
          `Output:\n${lastRun.output}\n` +
          `Error output:\n${lastRun.errorOutput}`,
      );
    }
  }

  @then("the hook {string} was executed on scenario {string}")
  public checkHookExecuted(hookName: string, scenarioName: string) {
    const envelopes: messages.Envelope[] = this.runner.lastRun.envelopes;

    const hookIds = envelopes
      .map((e) => e.hook)
      .filter(
        (hook): hook is messages.Hook =>
          hook !== undefined && (hook as any).name === hookName,
      )
      .map((hook) => hook.id);
    expect(hookIds.length).toBeGreaterThan(0);

    const pickle = envelopes
      .map((e) => e.pickle)
      .find(
        (p): p is messages.Pickle => p !== undefined && p.name === scenarioName,
      );
    expect(pickle).toBeDefined();

    const testCase = envelopes
      .map((e) => e.testCase)
      .find(
        (tc): tc is messages.TestCase =>
          tc !== undefined && tc.pickleId === pickle!.id,
      );
    expect(testCase).toBeDefined();

    const hookStepIds = testCase!.testSteps
      .filter(
        (step) => step.hookId !== undefined && hookIds.includes(step.hookId),
      )
      .map((step) => step.id);
    expect(hookStepIds.length).toBeGreaterThan(0);

    const finishedHookSteps = envelopes
      .map((e) => e.testStepFinished)
      .filter(
        (f): f is messages.TestStepFinished =>
          f !== undefined && hookStepIds.includes(f.testStepId),
      );
    expect(finishedHookSteps.length).toBeGreaterThan(0);

    for (const finished of finishedHookSteps) {
      expect(finished.testStepResult.status).toEqual(
        messages.TestStepResultStatus.PASSED,
      );
    }
  }
}

export = GeneratedSteps;
