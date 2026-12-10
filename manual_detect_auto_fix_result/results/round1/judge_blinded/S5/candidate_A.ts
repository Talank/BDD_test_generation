import { binding, given, then, when } from "cucumber-tsflow";
import expect from "expect";
import { TestRunner } from "../support/runner";

@binding([TestRunner])
class GeneratedSteps {
  public constructor(private readonly runner: TestRunner) {}

  @given('<step 1, 2>')
  public newFileWithContent(filePath: string, content: string) {
    this.runner.dir.writeFile(filePath, content);
  }

  @when('<step 3>')
  public async runCucumber() {
    await this.runner.run();
  }

  @then('<step 4>')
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

  @then('<step 5, 6>')
  public checkHookExecuted(hookName: string, scenarioName: string) {
    const extractor = this.runner.extractor;
    const hook = extractor.getHookByName(hookName);
    const executions = extractor.getHookExecutions(scenarioName, hook.id);
    expect(executions.length).toBeGreaterThan(0);
  }
}

export = GeneratedSteps;
