// cucumber-tsflow-specs/src/step_definitions/file_steps.ts
@given("a file named {string} with:")
  public newFile(filePath: string, fileContent: string) {
    this.runner.dir.writeFile(filePath, fileContent);
  }

// cucumber-tsflow-specs/src/step_definitions/cucumber_steps.ts
@when("I run cucumber-js")
  public async runCucumber() {
    await this.runner.run();
  }

// cucumber-tsflow-specs/src/step_definitions/cucumber_steps.ts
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

// cucumber-tsflow-specs/src/step_definitions/scenario_steps.ts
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
