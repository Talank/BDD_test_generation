import { binding, given, then, when } from "cucumber-tsflow";
import expect from "expect";
import { TestRunner } from "../support/runner";

@binding([TestRunner])
class GeneratedSteps {
  public constructor(private readonly runner: TestRunner) {}

  @given('<step 1, 2>')
  public newFile(filePath: string, fileContent: string) {
    this.runner.dir.writeFile(filePath, fileContent);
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
        `Expected cucumber-js to pass, but it failed.\nOutput:\n${output}\nError output:\n${errorOutput}`,
      );
    }
  }

  @then('<step 5, 6>')
  public checkHookExecuted(hookName: string, scenarioName: string) {
    const hook = this.runner.extractor.getHookByName(hookName);
    const executions = this.runner.extractor.getHookExecutions(
      scenarioName,
      hook.id,
    );
    expect(executions.length).toBeGreaterThan(0);
  }
}

export = GeneratedSteps;
