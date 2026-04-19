# best-practices-rubber-duck

> Socratic rubber-duck review agent that asks the most important "why" for each code issue.

## Overview

`@tyler.given/best-practices-rubber-duck` installs a provider-agnostic AI agent that performs
Socratic code review — one targeted question per finding, stateless, no cross-PR memory.

Works standalone or in tandem with
[`@tyler.given/best-practices-code-review`](https://github.com/tyler555g/best-practices-code-review).

## Install

```bash
npm install --save-dev @tyler.given/best-practices-rubber-duck @tyler.given/best-practices-content
```

### What postinstall does

When you `npm install` this package, a postinstall script runs automatically to copy agent
configuration files into your project:

- `AGENTS.md` → project root (Copilot / Codex agent persona)
- `CLAUDE.md` → project root (Claude Code agent persona)
- `.github/instructions/rubber-duck.instructions.md` → path-scoped review instruction

All writes are idempotent — re-installing does not overwrite your customizations if the markers
are already present.

### No postinstall? Run setup manually

```bash
npx @tyler.given/best-practices-rubber-duck
```

Or if you installed with `--ignore-scripts`:

```bash
npx @tyler.given/best-practices-rubber-duck
```

## How it works

1. **With code-review agent installed**: reads structured findings list, transforms each
   finding into one Socratic question — no re-analysis.
2. **Standalone**: performs a single-pass review at the same conciseness level, outputs
   findings in the same format, then applies the Socratic transformation.

## Findings format (input / output)

```
{n}. [file:line] Rule: <content-file §Section>. Observation: <one line>
  → Why: <one focused question>
```

## Ecosystem

- [`@tyler.given/best-practices-content`](https://github.com/tyler555g/best-practices) — canonical best-practices knowledge base
- [`@tyler.given/best-practices-code-review`](https://github.com/tyler555g/best-practices-code-review) — optional paired code review agent
- [`@tyler.given/best-practices`](https://npm.im/@tyler.given/best-practices) — full skill package

## Security

Postinstall only writes to the project root and `.github/instructions/`. It does not write to
home directories or global config.

See `bin/setup.js` for the full install logic.
