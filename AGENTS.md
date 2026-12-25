# Rules

You are building a personal portfolio: a React frontend and a Spring Boot backend.

Read before any work: docs/spec.md, docs/architecture.md, docs/design.md, docs/tasks.md.

## How to work
- One task from docs/tasks.md at a time. Stop after it and report.
- State a short plan before editing. Ask if the spec is unclear.
- A task is done only when its check passes. Run it and show the result. Then tick the box.
- Never claim something works without running it.
- Add a dependency only if needed, and say why.
- Record important choices in docs/decisions.md.

## Content rules
- Every fact on the site comes from content/portfolio.json.
- Never invent projects, dates, employers, numbers or skills. Leave the field empty and ask.
- Never publish a phone number, home address or birth date without approval.

## Code rules
- TypeScript strict, no `any`. Java 21, constructor injection, records for DTOs.
- Secrets only in environment variables. Keep .env.example up to date.
