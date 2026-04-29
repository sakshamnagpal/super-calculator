# Project: Superannuation Growth Calculator

## Purpose
A client-side superannuation growth calculator for Australian users. All logic runs
in the browser - no backend, no API calls at runtime. Claude Code was used to
generate the rules engine and UI at build time.

## File Structure
- `index.html` - entry point, contains the page title and root div
- `src/main.jsx` - React entry point, renders App into the DOM
- `src/App.jsx` - root component, composes all sections of the calculator
- `src/superRules.js` - pure JS module: all Australian super rules and projection logic
- `src/components/` - React components (inputs, results, chart, warnings)
- `src/style.css` - global styles and CSS variables

## Tech Stack
- React 18 via Vite (no TypeScript)
- Chart.js loaded via npm for the projection chart
- Tailwind CSS for styling
- No other dependencies

## Australian Super Rules in Scope (FY2024-25)
- Superannuation Guarantee (SG) rate: 11.5% (rising to 12% from 1 July 2025)
- Concessional contributions cap: $30,000/year
- Non-concessional contributions cap: $110,000/year
- Contributions tax on concessional contributions: 15%
- Division 293 tax threshold: $250,000 income (additional 15% on concessional contributions)
- Low Income Super Tax Offset (LISTO): applies to earners under $37,000
- Preservation age: 60 (for those born after 1 July 1964)

## Coding Rules
- Keep superRules.js as pure functions with no DOM access and no side effects
- Add an inline comment citing the ATO rule whenever a financial constant is defined
- All monetary values are in AUD
- Use functional React components only - no class components
- Use useState and useEffect hooks for all state management
- Each component goes in its own file under src/components/
- Variable and function names should be self-documenting

## What NOT to do
- Do not add a backend or any fetch/API calls at runtime
- Do not add any routing library - this is a single page app
- Do not add localStorage or any persistence layer
- Do not use TypeScript
- Do not install any packages not listed in the tech stack above