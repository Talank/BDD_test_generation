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
        `Expected cucumber-js to pass but it failed:\n${lastRun.output}\n${lastRun.errorOutput}`,
      );
    }
  }

  @then("the hook {string} was executed exactly once on scenario {string}")
  public checkHookExecutedOnce(hookName: string, scenarioName: string) {
    const envelopes: messages.Envelope[] = this.runner.lastRun.envelopes;

    const pickle = envelopes
      .map((e) => e.pickle)
      .find((p) => p !== undefined && p.name === scenarioName);
    expect(pickle).toBeDefined();

    const testCase = envelopes
      .map((e) => e.testCase)
      .find((tc) => tc !== undefined && tc.pickleId === pickle!.id);
    expect(testCase).toBeDefined();

    const hookIds = envelopes
      .map((e) => e.hook)
      .filter((h) => h !== undefined && h.name === hookName)
      .map((h) => h!.id);
    expect(hookIds.length).toBeGreaterThan(0);

    const hookStepIds = testCase!.testSteps
      .filter((s) => s.hookId !== undefined && hookIds.includes(s.hookId))
      .map((s) => s.id);

    const testCaseStartedIds = envelopes
      .map((e) => e.testCaseStarted)
      .filter((t) => t !== undefined && t.testCaseId === testCase!.id)
      .map((t) => t!.id);

    const executions = envelopes
      .map((e) => e.testStepFinished)
      .filter(
        (f) =>
          f !== undefined &&
          testCaseStartedIds.includes(f.testCaseStartedId) &&
          hookStepIds.includes(f.testStepId),
      );

    expect(executions.length).toBe(1);
  }
}

export = GeneratedSteps;
