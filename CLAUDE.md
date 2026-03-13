# CLAUDE.md

## Project Identity

- Name: `codePatternApp`
- Version: `1.0`
- Type: local single-user MVP

## Product Goal

Help the user quickly store and review algorithm pattern cards after each study session while preserving the exact established UI style.

## Technical Context

- Frontend: React + Vite
- Data store: browser localStorage (no backend)
- Node recommendation: `>=20.19`

## Agent Workflow Notes

When updating this project:

1. Keep the visual style and section format aligned with the original `patterns copy.jsx` source.
2. Prefer additive, non-breaking updates for new card fields.
3. Keep MVP constraints:
   - no auth
   - no payments
   - single-user behavior
4. Record major architecture or behavior changes in `agent-memory/decisions.md`.
5. Record release-level updates in `agent-memory/changelog.md`.

## Memory Folder

See `agent-memory/` for structured memory notes used across iterations.
