# Architecture

    resume/ -> content/portfolio.json -> backend -> REST -> frontend
                                            |
                                            +-> SMTP (contact form)

- frontend/: React, Vite, TypeScript, CSS variables
- backend/: Spring Boot 3, Java 21, Maven
- content/portfolio.json is the only source of content. The backend validates it at startup.

## API
- GET  /api/portfolio  -> full content
- POST /api/contact    -> 202, 400 (invalid), 429 (too many)
- GET  /api/cv         -> PDF from content/cv.pdf

CORS allows only the frontend origin, read from an env variable.
