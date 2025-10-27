UserHub — Test Assignment

A small single-page app that lists users from JSONPlaceholder with search, sort, and favorites. Built with HTML + CSS + JavaScript (no frameworks).

✨ Features

Fetch & render users from https://jsonplaceholder.typicode.com/users

User cards: Full name, city, email (pill), color accent and avatar initial

Live search by name (case-insensitive) with match highlight

Sort by name length (toggle ASC/DESC) — accessible button with aria-pressed

Favorites via star icon — persisted in localStorage

Counters: Users Found / Favorites / Total Profiles

Skeleton loading state while fetching

Responsive layout (CSS Grid/Flex)

Semantic HTML5 (header, main, section, article, footer)

Clean a11y touches: visible focus, labels, aria attributes

🗂 Structure
/
├─ index.html        # Markup (semantic sections)
├─ style.css         # Styles organized by sections (Base→Header→Hero→Search→Stats→Grid→Card→Footer)
├─ main.js           # Data fetch, state, render, search/sort/favorites
└─ users-svgrepo-com.svg  # Brand icon

🚀 Getting Started
Option 1 — Open locally

Clone/download the repo.

Open index.html in your browser.

Option 2 — Serve locally (recommended for CORS caching etc.)
# any static server works; here are two options

# Python
python3 -m http.server 5173

# or npx serve
npx serve .


Open the printed URL (e.g., http://localhost:5173).

⚙️ Technical Notes

Fetch uses async/await with basic error handling.

State: in-memory object + localStorage for favorites.

Search: debounced input; highlights with <mark>.

Sort: toggles based on current direction; updates ARIA.

Accessibility:

Search input has a label (visually hidden).

Sort button uses aria-pressed.

Star button labeled per user.

Keyboard focus preserved on interactive elements.

✅ Assignment Compliance

Load users from the given endpoint ✔️

Display name, email, city in cards ✔️

Dynamic filter by name (case-insensitive) ✔️

“Sort by Name Length” toggle ✔️

Favorites with persistence (localStorage) ✔️

Responsive, semantic HTML/CSS; design aligned to reference ✔️

Bonus: highlight match + loading skeleton ✔️

🧹 Housekeeping

No external JS libs required.

If you see unused includes (e.g., jQuery/slick), remove them — this project is plain HTML/CSS/JS.

📄 License

MIT — do anything, just keep the license note.

🙌 Credits

Data: JSONPlaceholder

Brand icon: users-svgrepo-com.svg (SVG)
