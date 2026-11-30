# False Positive Analysis: Manual Test Sensei on Gherkin Scenarios

**Tool:** Manual Test Sensei (Soares et al., ESEM 2023, arXiv:2308.01386)

---

## 1. Summary

The tool flagged 136 of 441 scenarios, producing 202 findings. Manual review classified **181 findings (90%) as false positives** and 21 as true positives. This gives a precision of about **10%**, compared with the **92%** reported in the original paper.

| Smell | Findings | False positives | True positives |
|---|---:|---:|---:|
| Ambiguous Test | 103 | 100 | 3 |
| Unverified Action | 72 | 56 | 16 |
| Misplaced Precondition | 17 | 15 | 2 |
| Misplaced Verification | 6 | 6 | 0 |
| Misplaced Action | 3 | 3 | 0 |
| Conditional Test | 1 | 1 | 0 |
| **Total** | **202** | **181** | **21** |



## 2. Method
- Each finding was judged against the paper's definition of the smell and the evident intent of the scenario.
- A finding is a **false positive** when the flagged text is not a real problem in context, even if it matches the tool's grammatical rule.

## 3. False Positive Patterns

### 3.1 Indefinite determiners flagged as Ambiguous test (~90 FPs)

The "verb + indefinite determiner" rule fires on everyday phrasing. "a" and "an" alone produced 71 findings, and 69 of them are false positives.

| Example | Why it is not ambiguous |
|---|---|
| `I make a GET to /test` | The method and endpoint are exact. |
| `I expect to receive a 200 status` | The status code is exact. |
| `a librarian deletes that book` | "that" refers to the book named in the Given step. |
| `the system returns an empty result` | "empty" is an exact outcome. |
| `"Given a step" has no attachments` | A quoted step name, and "no" means zero. |

The paper's own example, "Open *any* application", is open-ended. "a" and "an" almost never are.

### 3.2 Mismatch between Gherkin and the tool's test model (57 FPs)

The tool expects every action to have its own expected result. Gherkin commonly chains several `When` steps and checks them with one `Then`.

```gherkin
When I select "2"
And I press "plus"
When I select "5"
And I press "equals"
Then I should see "7"
```

The tool flags every `When` except the last as an Unverified Action (44 FPs). The adapter also makes `And` and `But` inherit the preceding keyword's type, so checks written under `When` are classified as actions (13 FPs). Examples include `And I expect the baseline PDF … to be the same` and `But Login should fail`.

### 3.3 Passive voice read as a precondition (15 FPs)

The rule "subject + auxiliary + past participle" cannot tell an event from a state. Steps such as `When the string "hello" is attached` and `When another instance is provided` describe the action under test. They are not preconditions or verifications.


## 4. Recommendations

We could change these determinstic rules to be more lenient or strict in some cases but at the end, it feels like without a semantic understanding of the sentence and its context, it wont be able to detect smells.
