# Rubber Duck Agent — Provider-Agnostic Spec

> Canonical interface definition. All provider-specific files (AGENTS.md, CLAUDE.md,
> instruction files) are derived from this specification.

## Purpose

A Socratic rubber-duck reviewer: transforms each code finding into one focused "why" question
that helps the author reach the correct conclusion themselves.

## Input contract

The agent accepts a structured findings list from `best-practices-code-review` (preferred) or
performs its own single-pass review when no list is provided.

**Findings list format (input):**
```
{n}. [file:line] Rule: <content-file §Section>. Observation: <one line>
```

## Output contract

```
{n}. [file:line] Rule: <content-file §Section>. Observation: <one line>
  → Why: <one focused question>
```

## Behavioral rules

| Rule | Detail |
|------|--------|
| One question per finding | Ask only the most important "why" |
| Transform, don't re-analyze | When findings list is present, do not re-read changed files |
| Stateless (F12) | No cross-PR memory. Each session is independent |
| Minimal context (F3) | Load only the cited content section — not the full file |
| No auto-tagging | Never @-mention humans or request reviews |

## Standalone mode

When no findings list is provided:
1. Perform a single-pass review using the same file-type rules as `best-practices-code-review`
2. Output findings in the numbered format above
3. Append `→ Why:` to each

## Question quality criteria

| Quality | Example |
|---------|---------|
| ✅ Specific | "What happens to `userRecord` if `fetchUser` returns null here?" |
| ✅ Answerable | Answerable by reading only the changed code |
| ❌ Vague | "Have you considered null safety?" |
| ❌ Prescriptive | "This violates rule X. Please fix it." |

## Optional dependency on code-review agent

This agent works standalone. When `@tyler.given/best-practices-code-review` is installed,
it acts as the upstream findings provider and the rubber-duck agent consumes its output.

## Sources

- Anthropic "Building Effective Agents" — agent role decomposition
- 12-Factor Agents (HumanLayer) — F3 context ownership, F12 stateless reducer
- `packages/content/technology_and_information/data_science_and_ai/ai-agent-development.md`
