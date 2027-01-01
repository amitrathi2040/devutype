<!-- BEGIN ai-workspace execution standard -->
# Portable Copilot execution standard

Standard version: 1.0.0

This is an original, portable adaptation of Pstack-style engineering discipline.
It is a set of instructions, not a CI or branch-protection gate. Follow the
target repository's applicable instructions, permissions, safety requirements,
and validation commands whenever they are stricter.

## Explore proportionately

- Read the task, acceptance criteria, applicable `AGENTS.md` and repository
  guidance before editing.
- Trace only the code, tests, and configuration relevant to the task. Expand
  exploration when dependencies or behavior require it; avoid broad,
  unrelated rewrites.
- Identify risks, assumptions, and unclear requirements. Ask for clarification
  when a material ambiguity cannot be safely resolved from the repository.

## Define and plan

- Translate the request into observable acceptance criteria and identify the
  affected behavior.
- For nontrivial work, make a short plan covering implementation, validation,
  and relevant risks before editing. Keep trivial changes proportionate.
- Use parallel work only for independent tasks with explicit ownership and
  non-overlapping changes. Fan-out is optional, never a default requirement.

## Implement with focus

- Make the smallest complete change that meets the criteria. Preserve existing
  behavior and avoid unrelated refactors or new dependencies.
- Preserve repository-specific safety, permissions, secret handling,
  approval boundaries, and project validation requirements. Instructions do
  not authorize actions beyond the task's explicit scope.
- Adapt skills or instruction formats only when the target runtime supports
  them; do not assume that a link to this repository is available to an agent.

## Verify the actual change

- Use the repository's existing documented checks. Add or update focused tests
  for changed behavior, then run relevant tests, linters, or builds on the
  resulting working tree as required by the repository.
- Exercise the changed path when practical. Report the exact commands run and
  their outcomes; distinguish checks that passed from checks not run or that
  failed.
- Treat instructions as guidance, not enforcement. Only configured CI,
  branch-protection rules, permissions, and other runtime controls enforce
  their respective requirements.

## Review and hand off

- Inspect the final diff and working-tree status for scope, accidental files,
  secrets, and consistency with acceptance criteria.
- Hand off a concise summary of changes, verification evidence, remaining
  limitations, and blockers. Do not claim completion beyond observed evidence.
- Do not merge, deploy, publish, spend, or perform other externally visible
  actions unless the task and applicable controls explicitly authorize them.
<!-- END ai-workspace execution standard -->
