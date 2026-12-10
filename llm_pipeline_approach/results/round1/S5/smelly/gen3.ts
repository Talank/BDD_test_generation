import { binding, given, then, when } from "cucumber-tsflow";
import expect from "expect";
import { TestRunner } from "../support/runner";

@binding([TestRunner])
class GeneratedSteps {
  public constructor(private readonly runner: TestRunner) {}

  @given("a file named {string} with:")
  public newFileWithContent(filePath: string, fileContent: string) {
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
        `Expected cucumber-js to pass, but it failed.\n` +
          `Error: ${String(lastRun.error)}\n` +
          `Output:\n${lastRun.output}\n` +
          `Error output:\n${lastRun.errorOutput}`,
      );
    }
  }

  @then("the hook {string} was executed on scenario {string}")
  public checkHookExecuted(hookName: string, scenarioName: string) {
    const extractor = this.runner.extractor;
    const hook = extractor.getHookByName(hookName);
    const executions = extractor.getHookExecutions(scenarioName, hook.id);
    expect(executions.length).toBeGreaterThan(0);
  }
}

export = GeneratedSteps;
