# Tasks

- [x] 1. Design notes in docs/design.md. Check: approved by me
- [x] 2. Backend skeleton and GET /api/portfolio with validation. Check: mvn test
- [x] 3. Contact endpoint with validation, honeypot, rate limit. Check: tests for 202, 400, 429
- [x] 4. CV endpoint. Check: test returns a PDF
- [x] 5. Frontend skeleton, API client, design tokens. Check: npm run build
- [x] 6. Hero and Projects. Check: build, real data shown
- [x] 7. Experience, Skills, Education. Check: build, 360px layout
- [x] 8. Contact form with all states. Check: manual send works
- [x] 8b. BuildSection effect from docs/animation.md, first on Hero only, then all sections. Check: build passes, works on mobile and with reduced motion, approved by me
- [x] 8c. "Shorts" section fed by `shorts` in content/portfolio.json.
  - Grid of vertical 9:16 cards: 1 column on mobile, 3 on desktop.
  - Each card shows a local cover image, the title and a play button.
  - Load the TikTok player only on click: iframe https://www.tiktok.com/player/v1/{videoId}
  - Take videoId from the url. Skip invalid links and log a warning.
  - "Watch on TikTok" link on each card, as a fallback.
  - The backend returns and validates `shorts` in GET /api/portfolio.
  - Hide the section if the list is empty.
  Check: build passes, a real video plays on desktop and on a phone
- [x] 9. Accessibility and performance pass. Check: Lighthouse 90+
- [x] 10. Dockerfile, .env.example, deployment notes. Check: clean build from scratch
