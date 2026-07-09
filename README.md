# BrainBuff Frontend (HTML + Bootstrap + CSS + JS + Axios)

Ithu React illa. Unga sir kathukoduthha HTML, Bootstrap, CSS, JS, Axios use panni than build panniruken. Plain multi-page app — ஒவ்வொரு page-um தனி `.html` file.

## Folder Structure

```
frontend/
│
├── index.html              -> Entry point, redirects to login or dashboard
├── login.html               -> Login page
├── register.html            -> Register page
├── dashboard.html            -> Dashboard (stat cards + recent activity)
├── memory-hub.html           -> Memory Hub (deck list, create/edit deck, review)
├── exercises.html            -> Cognitive Exercises (list, add, training session)
├── programs.html              -> Training Programs (list, create with exercise picker)
│
├── css/
│   └── style.css             -> All custom styling (navbar, cards, buttons, etc.)
│
└── js/
    ├── api.js                -> Axios instance + JWT interceptor (services/api.js)
    ├── authService.js        -> login/register/logout + localStorage handling
    ├── deckService.js         -> Memory Deck CRUD calls
    ├── exerciseService.js     -> Cognitive Exercise CRUD calls
    ├── programService.js       -> Training Program CRUD calls
    ├── sessionService.js       -> Submit/fetch training session results
    ├── metricService.js        -> Fetch NeuroMetric analytics
    ├── navbar.js               -> Shared navbar component (role-aware)
    ├── errorHandler.js         -> Global error banner + toast notifications
    └── uiHelpers.js            -> CapacityBar, EmptyState, SearchFilterBar helpers
```

## Ethuku Ethu (Which file does what)

| Old React idea (SRS)        | Ithula equivalent               |
|------------------------------|----------------------------------|
| components/Login.jsx         | login.html                      |
| components/Register.jsx       | register.html                   |
| components/layout/Navbar.jsx  | js/navbar.js                    |
| components/decks/MemoryDeckList.jsx | memory-hub.html            |
| components/decks/MemoryDeckForm.jsx | memory-hub.html (modal)    |
| components/decks/ReviewModal.jsx     | memory-hub.html (modal)   |
| components/exercises/*        | exercises.html                  |
| components/programs/*         | programs.html                   |
| components/dashboard/*         | dashboard.html                 |
| services/api.js                | js/api.js                      |
| services/authService.js         | js/authService.js             |
| store/slices/* (Redux)           | localStorage + plain JS vars |

Redux illama, `localStorage` la token + user vekkurom (`bb_token`, `bb_user`). Adhu than "state management" ku equivalent.

## Setup Steps

1. **Backend run pannunga first** (Spring Boot, port 8080). SRS prompt padi `/api` base path irukanum.

2. `js/api.js` file open pannunga, backend URL check pannunga:
   ```js
   const BASE_URL = "http://localhost:8080/api";
   ```
   Backend வேற port la irundha, idha மாத்துங்க.

3. Frontend folder ah oru local server la run pannunga (direct double-click pannadhinga, CORS/file issues varum):

   **Option A - VS Code Live Server extension** (easiest):
   - VS Code la frontend folder open pannunga
   - `login.html` file la right-click -> "Open with Live Server"

   **Option B - Python simple server:**
   ```bash
   cd frontend
   python -m http.server 5500
   ```
   Browser la `http://localhost:5500/login.html` open pannunga.

4. Backend la `@CrossOrigin` annotation MemoryDeckController (and others) la irukanum nu SRS solludhu — adha confirm pannikonga, illatti Axios calls fail aagum (CORS error).

5. Login pannina udane token `localStorage` la save aagum, andha token every request kum automatic ah `Authorization: Bearer <token>` header ah `js/api.js` interceptor add pannidum.

## Important Notes

- Placeholders ellam SRS spec padi exact ah irukku: "Enter username", "Enter password", "e.g. History Milestones", "e.g. Academic, Personal, Language".
- Delete deck panna udane `window.alert("Deck Deleted Successfully")` varum (exact spec message).
- Update deck panna backend success message ah alert la kaamikkum, illati fallback "MemoryDeck updated successfully." varum.
- No decks irundha "You haven't created any memory decks yet." nu EmptyState varum.
- Category field oru text input dhan (dropdown illa) — SRS strict ah sollirukku.
- "Initialize Deck" button both create/edit modes ku same label.

## Axios call example (already wired in deckService.js)

```js
const response = await api.post("/decks", { title, category, cardCount });
```

`api.js` baseURL already `/api` vechurukom, so ellame `/decks`, `/exercises` mathiri short path mattum kudunga podhum.

Doubt irundha, ore file open panni edit pannikonga — ella pages um standalone, oru file maathina vera onnum break aagadhu (except shared `js/` files).
