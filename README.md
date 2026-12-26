# SkillSwap

A website where students find skills to learn and offer skills to teach. Built with React and Vite.

## Features
- Homepage, "how it works" steps and 10 skill cards
- Live search and category filters, kept in the address bar so a view can be shared
- Quick-start sentence and card buttons that pre-fill the form
- Form validation and a confirmation message
- Light and dark mode
- Responsive layout, labelled controls and visible keyboard focus

## Run it
    npm install
    npm run dev      # local development
    npm run build    # production files in dist/

## Structure
    src/App.jsx            shared state and page layout
    src/components/        one file per section
    src/skills.js          skill data
    src/useStoredState.js  state that persists in the browser

## Limits and next steps
There is no backend: swaps are stored only in the visitor's browser. Next steps would be a database,
student sign-in and matching students whose teach and learn skills fit each other.
