import { binding, given, then, when } from "cucumber-tsflow";
import expect from "expect";
import { TestRunner } from "../support/runner";

@binding([TestRunner])
class GeneratedSteps {
  public constructor(private readonly runner: TestRunner) {}

  @given("a file named {string} with:")
  public newFileWithContent(filePath: string, content: string) {
    this.runner.dir.writeFile(filePath, content);
  }

  @when("I run cucumber-js")
  public async runCucumber() {
    await this.runner.run();
  }

  @then("it passes")
  public ensureSuccess() {
    const { error, output, errorOutput } = this.runner.lastRun;
    if (error) {
      throw new Error(
        `Expected cucumber-js to pass, but it failed.\n` +
          `Output:\n${output}\n` +
          `Error output:\n${errorOutput}`,
      );
    }
    expect(error).toBeFalsy();
    this.runner.verifiedLastRunError = true;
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
