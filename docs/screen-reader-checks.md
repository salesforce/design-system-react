# Screen-reader checks (VoiceOver with Safari)

`npm run a11y:screen-reader` opens component stories in Safari, drives VoiceOver with [Guidepup](https://www.guidepup.dev/), and saves what VoiceOver says. A person or an agent reads the logs and records a result for each component. The results show in the "Screen-reader check" column of [accessibility-coverage.md](accessibility-coverage.md).

This check is not a manual screen-reader test. It finds a missing name, a wrong role, a missing state change and lost focus. It does not judge verbosity or a confusing order. The manual checks are items in [ROADMAP.md](../ROADMAP.md#p2--accessibility-coverage).

The checks are in [scripts/screen-reader-check/steps.ts](../scripts/screen-reader-check/steps.ts). Each check names a story, the steps (keys to press), the expectation in words, and patterns that the tool matches against the spoken phrases.

## One-time setup (macOS)

The tool runs only on macOS. Do these steps one time on the Mac that runs the checks. An agent cannot do them, because macOS asks a person to approve each permission.

1. Run `npx @guidepup/setup@0.30.0 setup`. It lets AppleScript control VoiceOver and changes some VoiceOver settings. If it cannot write the macOS permission database (System Integrity Protection blocks it), run `npx @guidepup/setup@0.30.0 setup --macos-ignore-tcc-db` and do step 3 by hand. Do not turn off System Integrity Protection for this; the [manual VoiceOver setup](https://www.guidepup.dev/docs/guides/manual-voiceover-setup) does the same work.
2. Open VoiceOver Utility (VO + F8, or Spotlight). In General, select "Allow VoiceOver to be controlled with AppleScript". The setup tool usually does this; check that it is on.
3. Open System Settings → Privacy & Security:
   - In Accessibility, turn on the terminal app that runs the command (Terminal, iTerm2, cmux or your editor).
   - In Automation, let that app control Safari, System Events and VoiceOver. macOS asks for these on the first run; select "Allow".
4. Open Safari → Settings → Advanced. Select "Press Tab to highlight each item on a webpage". Without it, Tab skips buttons and links, and most steps fail.
5. Close other Safari windows that you need. The tool loads each story in the front Safari window.

## Run the checks

1. Start Storybook in a second terminal: `npm run storybook` (port 6007).
2. Run the checks:

   | Command                                                    | Runs                                                               |
   | ---------------------------------------------------------- | ------------------------------------------------------------------ |
   | `npm run a11y:screen-reader`                               | The `basic` group: the components that have an open-state axe test |
   | `npm run a11y:screen-reader -- --group composite`          | The `composite` group: the other components that open or expand    |
   | `npm run a11y:screen-reader -- --group all`                | Every check                                                        |
   | `npm run a11y:screen-reader -- --components combobox,tree` | Only these components (from any group)                             |
   | `--base-url http://localhost:6006`                         | Use a Storybook on a different port                                |

3. Do not use the Mac until the command ends. VoiceOver speaks and moves focus, and a key press or a mouse move changes the result. The `basic` group takes about 20 to 30 minutes.

Run one component first (`--components combobox`) to make sure that the setup works.

The command writes `screen-reader-results/<date>/` (gitignored):

- `<component>--<story>.txt`: for each step, the action, the expectation, and each phrase that VoiceOver said. A line that starts with "No match" lists the patterns that no phrase matched.
- `report.md`: one row for each story, with the number of steps that matched.
- `records.json`: one draft record for each component, with `"result": "pass"` if each step matched, or `"issues"` if not.

## Review the results

A match is not a pass, and a missed pattern is not always a fault. Read each log next to its "Expect" text, and use these rules:

- Each focusable element says a role and a name. The name matches the visible label or the story's assistive text.
- An open or a close says the state change (expanded or collapsed, or the new dialog or menu).
- When a popup opens, focus or the active descendant goes into the popup, if the pattern requires it.
- After Escape or a close, focus goes back to the trigger. VoiceOver says the trigger name, not "web content" or the page body.
- Selected, checked, current and disabled states are said where the story has them.
- No VoiceOver cursor stop has an empty or a repeated name.

If a step failed because of the tool (for example, the Tab count in the step is wrong for the story), fix the step in `steps.ts` and run the component again. Do not record a result for a run that did not do the steps.

For a real issue, write down the step, the phrase that VoiceOver said, and the expected role, name or state. Then add a `ROADMAP.md` item, or open a `fix(<component>)` pull request if the fix is not a breaking change.

## Record the results

1. In `records.json`, change `result` where your review does not agree with the draft. Add `"pr": <number>` when you know the pull request number. A person who did the check sets `by` to their GitHub login; an agent keeps `"agent"`.
2. Merge the records into the checked-in file:

   ```sh
   jq -s '.[0] * .[1]' docs/accessibility-screen-reader-checks.json \
     screen-reader-results/<date>/records.json > /tmp/checks.json \
     && mv /tmp/checks.json docs/accessibility-screen-reader-checks.json
   ```

   A component can have checks in both groups (`popover` has `Default` and `EditDialog`). If it already has a record from an earlier run, keep `"issues"` when either run found an issue.

3. Run `npm run docs:a11y-coverage` to update the coverage page, and commit both files.
4. In the pull request body, put `report.md` and the log of each issue, so that a later manual check can start from them. Do not commit `screen-reader-results/`.

## Run the checks with an agent

An agent (for example, Claude Code) can run the command, read the logs and record the results. Run the agent in a terminal app that has the permissions from the setup. Give it a prompt such as:

> Start Storybook with `npm run storybook` in the background and wait for port 6007. Run `npm run a11y:screen-reader -- --components combobox` to make sure that the setup works, then run `npm run a11y:screen-reader`. Review each log in `screen-reader-results/<date>/` with the rules in `docs/screen-reader-checks.md`, fix any step that failed because of the tool and run that component again, then record the results, update the coverage page, and tick the agent-check item in `ROADMAP.md`.

Do not use the Mac while the agent runs the command.
