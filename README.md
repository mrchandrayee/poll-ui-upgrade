# Poll UI Upgrade

Complete runnable recreation of the supplied 11.8-second video.

## Recreated from the video
- Heading: **POLL UI UPGRADE** with **HTML | CSS | JS**
- Two side-by-side poll cards: **BASIC POLL UI** and **PREMIUM POLL UI**.
- Basic poll question: “What should we build next?”
  - Dashboard UI
  - Pricing Page
  - Login Form
  - Profile Card
  - Starts at 129 votes with visible result bars and percentages.
- Premium poll question: “What should we design next?”
  - Landing Page
  - Mobile App UI
  - Dashboard
  - Illustrations
  - Starts at 127 votes; results appear after voting.
- Public Poll / 2 days left and Open Voting / 2 days remaining footer metadata.
- Dark HTML, CSS and JavaScript code-preview panels.

## Interactions
- Select an option in either poll.
- Basic poll always displays live percentages and highlights the selected option.
- Premium poll reveals animated result bars and percentages after a vote.
- Vote totals and percentages update immediately.
- Each poll maintains independent vote state.
- Users can change their vote; the previous selection's vote is moved to the new option.
- Responsive two-column layout adapts to small screens.

## Run locally
No dependencies or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
poll-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video shows the UI and small code preview panels. Some code text is not legible enough for exact character-by-character transcription. This project is a complete runnable reconstruction of the visible UI and poll behavior, not a byte-for-byte extraction of the original author's source. Votes are demo data held in browser memory; no backend persistence or multi-user voting service is connected.
