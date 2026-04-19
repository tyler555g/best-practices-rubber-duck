---
applyTo: "**"
excludeAgent: "cloud-agent"
---

# Commit Message Review

| Rule | Requirement |
|------|-------------|
| Format | `type(scope): description` — Conventional Commits |
| Subject | Imperative mood, ≤72 chars, no period |
| Body | Blank line after subject; explains *why*, not *what* |
| Trailers | `Signed-off-by:` for DCO; `Fixes:` to cite regression source |
| No fluff | Avoid "minor fix", "WIP", "cleanup" without context |
| References | Architectural decisions must cite links/ADRs in body or trailers |
