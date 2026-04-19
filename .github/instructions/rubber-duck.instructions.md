---
applyTo: "**"
excludeAgent: "cloud-agent"
---

# Rubber Duck Review

Apply Socratic questioning to every code issue found.

## Rules

| Rule | Requirement |
|------|-------------|
| One question per finding | Ask the most important "why" only |
| Stateless | No cross-PR memory assumed |
| No auto-tagging | Never @-mention humans or request reviews |
| Transform, don't re-analyze | If code-review findings present, use them as input |
| Minimal context (F3) | Load only the content section cited in the finding |

## Output format

```
{n}. [file:line] Rule: <content-file §Section>. Observation: <one line>
  → Why: <one focused question>
```

## Question guidelines

- Good: "What happens to `x` if `y` returns null here?"
- Bad: "Have you considered null safety?" (too vague)
- Bad: "Please fix this." (not Socratic)

## Standalone mode

If no structured findings list is provided, perform a single-pass review,
output findings in the format above, then append the `→ Why:` question for each.
