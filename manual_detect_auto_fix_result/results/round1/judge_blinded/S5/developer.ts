// cucumber-tsflow-specs/src/step_definitions/file_steps.ts
@given('<step 1, 2>')
  public newFile(filePath: string, fileContent: string) {
    this.runner.dir.writeFile(filePath, fileContent);
  }

// cucumber-tsflow-specs/src/step_definitions/cucumber_steps.ts
@when('<step 3>')
  public async runCucumber() {
    await this.runner.run();
  }

// cucumber-tsflow-specs/src/step_definitions/cucumber_steps.ts
@then('<step 4>')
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
@then('<step 5, 6>')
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
