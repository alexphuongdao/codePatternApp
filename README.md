# codePatternApp v1.0

MVP app for managing and reviewing algorithm pattern cards.

## Version

- Current release: `1.0`
- Scope: single-user local MVP
- Auth: none
- Payments: none
- Persistence: browser `localStorage`

## Project Structure

- `pattern-app/`: React + Vite application
- `patterns copy.jsx`: original design/source reference
- `CLAUDE.md`: agent operating context and working conventions
- `agent-memory/`: memory scaffold for iterative updates

## Features in v1.0

- Preserves original pattern trainer UI format and structure
- Default 10 core patterns included
- Add new pattern cards via index-card input parser
- Manual pattern form fallback
- Toggle/reveal sections (skeleton, twists, practice)
- Quiz mode toggle
- Remove user-added cards
- Persistent local state with `localStorage`

## Dependencies

App dependencies from `pattern-app/package.json`:

- Runtime:
  - `react@^19.2.0`
  - `react-dom@^19.2.0`
- Dev/build:
  - `vite@^7.3.1`
  - `@vitejs/plugin-react@^5.1.1`
  - `eslint@^9.39.1`
  - `@eslint/js@^9.39.1`
  - `eslint-plugin-react-hooks@^7.0.1`
  - `eslint-plugin-react-refresh@^0.4.24`
  - `globals@^16.5.0`
  - `@types/react@^19.2.7`
  - `@types/react-dom@^19.2.3`

## Local Run

From repository root:

```bash
cd pattern-app
nvm use 20
npm install
npm run dev
```

## Build

```bash
cd pattern-app
nvm use 20
npm run build
```
