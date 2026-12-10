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
    const error = this.runner.lastRun.error;
    if (error) {
      throw new Error(
        `Expected cucumber-js to pass but it failed:\n${this.runner.lastRun.errorOutput}\n${this.runner.lastRun.output}`,
      );
    }
  }

  @then("the hook {string} was executed exactly once on scenario {string}")
  public checkHookExecutedOnce(hookName: string, scenarioName: string) {
    const hook = this.runner.extractor.getHookByName(hookName);
    const executions = this.runner.extractor.getHookExecutions(
      scenarioName,
      hook.id,
    );
    expect(executions).toHaveLength(1);
  }
}

export = GeneratedSteps;
