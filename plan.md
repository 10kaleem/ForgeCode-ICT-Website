# Plan — JavaScript Feature: Live Book Search (Books page)

**Team:** ForgeCode (CSC-114) · **Branch:** `arena/647914e5-forgecode-ict-website`
**Status:** implemented and tested — `js/script.js` created, `books.html` updated with 3
additions (8 added lines, 0 deleted), all 37 automated DOM test assertions pass (jsdom).

---

## 1. The feature in one sentence

A **search box on the Books page** where typing a title or author instantly filters the
book cards on screen (e.g. typing `money` leaves only *The Psychology of Money* visible).

This is the feature our own README already lists as planned for `books.html`
("*Book cards, subject filter, search, best sellers*"), so it also brings the project
in line with our own specification.

## 2. Why this feature (decision record)

| Option | Why chosen / rejected |
|---|---|
| **Live search on Books page** ✅ | **Chosen.** Visually obvious in a viva demo, ~40 lines, only 3 concepts (event listener → loop → show/hide), already promised in our README, no CSS needed. |
| Form validation (Contact/Suggestions) | Rejected. The forms already have native browser validation (`required`, `type="email"`), so a teacher may ask "why is this needed?", and custom messages would force us to add `novalidate` to existing tags. |
| Back-to-top button | Rejected as primary — works, but almost *too* small to talk about for 5 minutes in a viva. (Still a good fallback if the search is rejected.) |
| FAQ expand/collapse all | Rejected. FAQ already opens/closes natively via `<details>`; JS would look redundant. |
| Mobile menu toggle | Rejected. The nav has no hamburger markup and would require new CSS — violates the "no styling changes" rule. |

Agreed constraints (from team discussion):

- **Additive changes only** — we may *add* new elements/files, but no existing element,
  text, attribute, or CSS rule is modified or restyled.
- **No CSS changes at all** — both `style.css` and `css/style.css` stay byte-identical.
- **No teacher-imposed special requirements** — any simple, demonstrable JS feature counts.

## 3. Files touched (complete list)

| File | Action | What happens |
|---|---|---|
| `js/script.js` | **NEW** | The whole feature: ~40 lines of commented JavaScript. |
| `books.html` | **ADD ONLY** | 3 insertions: a search box, a status line, one `<script>` tag. Nothing existing is edited. |
| `plan.md` | **NEW** | This document. |
| Everything else (all other HTML, both CSS files, images, README…) | **UNTOUCHED** | — |

## 4. Exact changes to `books.html` (3 insertions)

### 4a. Search box + status line

Inserted **after** the chips `</ul>` and **before** the first
`<section class="subject-section" id="history-politics">`, i.e. directly after this
existing block:

```html
      <ul class="chips">
        …
      </ul>
```

New markup (pure addition):

```html
      <!-- Live search: filtered by js/script.js -->
      <div class="form-row">
        <label for="book-search">Search books</label>
        <input type="search" id="book-search" placeholder="Type a title or author…" autocomplete="off">
      </div>
      <p id="search-status" aria-live="polite"></p>
```

**Why this needs zero CSS:** the existing stylesheet already styles these globally —
`label { display:block; font-weight:bold; }`, `input { width:100%; max-width:520px;
padding:10px; … }`, `.form-row { margin-bottom:16px; }`. The new box inherits the site's
look for free; we only *reuse* existing rules, never change them.
`aria-live="polite"` makes screen readers announce the result count — a nice detail to
mention in the viva.

### 4b. Script tag

Inserted immediately before the closing `</body>` tag (after `</footer>`):

```html
  <script src="js/script.js"></script>
```

Loaded **only on `books.html`** — that is the only page with book cards, so that is the
only page that needs it. (Smallest possible change.)

## 5. The JavaScript (`js/script.js`, new file)

```js
// Live search for the Books page — ForgeCode, CSC-114.
// Works together with the search box added in books.html.

const searchBox = document.getElementById('book-search');

if (searchBox) {                       // safety guard: run only where the box exists
  const status = document.getElementById('search-status');
  const cards = document.querySelectorAll('.book-card');       // all 13 book cards
  const sections = document.querySelectorAll('.subject-section');

  // 'input' fires on every keystroke -> the filtering is "live"
  searchBox.addEventListener('input', function () {
    const query = searchBox.value.toLowerCase().trim();   // case-insensitive
    let shown = 0;

    // 1. Show or hide each book card
    cards.forEach(function (card) {
      const match = card.textContent.toLowerCase().includes(query);
      card.style.display = match ? '' : 'none';          // '' restores the default
      if (match) shown++;
    });

    // 2. Hide a whole subject section when none of its books match
    sections.forEach(function (section) {
      const sectionCards = section.querySelectorAll('.book-card');
      if (sectionCards.length === 0) return;             // skip "Best sellers" (it is a table)
      let anyShown = false;
      sectionCards.forEach(function (card) {
        if (card.style.display !== 'none') anyShown = true;
      });
      section.style.display = anyShown ? '' : 'none';
    });

    // 3. Update the result message under the search box
    if (shown === 0) {
      status.textContent = 'No books match "' + query + '".';
    } else {
      status.textContent = 'Showing ' + shown + ' of ' + cards.length + ' books.';
    }
  });
}
```

**What it does, step by step (the viva explanation):**

1. `getElementById` finds the search box; the `if` guard means the script is harmless on
   any other page.
2. `addEventListener('input', …)` runs our function **every time the user types a letter**.
3. Inside the function we read `searchBox.value`, make it lowercase, and compare it with
   each card's text (`card.textContent` contains title + author + price) using `.includes()`.
4. Matching cards get `style.display = ''` (visible); non-matching get `'none'` (hidden).
5. Subject sections with no visible cards are hidden too, so we don't show empty headings.
   The *Best sellers* table is skipped because it contains no `.book-card` elements.
6. A counter line tells the user how many books are shown (or that nothing matched).

**Key JS concepts used (all standard CSC-114 level):**
variables · functions · `if/else` · loops (`forEach`) · string methods
(`toLowerCase`, `trim`, `includes`) · DOM selection (`getElementById`,
`querySelectorAll`) · event listener (`input`) · changing the page
(`style.display`, `textContent`).

**Progressive enhancement:** with JavaScript disabled the page still works completely —
you just don't get live filtering. Nothing existing breaks, because we never modified
anything.

## 6. Test checklist (after implementation)

1. Open `books.html` — page looks **exactly** as before; empty status line.
2. Type `money` → only *The Psychology of Money* remains; other subject sections
   disappear; status shows `Showing 1 of 13 books.`
3. Type `AFGHAN` in capitals → still matches (*case-insensitive*).
4. Type `walter` → only the Elon card (author *Walter White*) remains.
5. Type `zzzz` → all cards hidden, `No books match "zzzz".`, **Best sellers table stays
   visible**.
6. Clear the box → all 13 cards and all sections return.
7. Click a subject chip → anchor links still work.
8. Visit every other page → unchanged; no console errors.
9. Turn JavaScript off in the browser → site still fully usable.

## 7. Viva cheat sheet

- **"What does your JavaScript do?"** — It adds a live search to the Books page; as you
  type, book cards that don't match are hidden and a counter shows how many are left.
- **"Which event do you use and why?"** — `input`, because it fires on every keystroke,
  which makes the filtering instant instead of waiting for a button press.
- **"Why are there no CSS changes?"** — The new input and label reuse the site's existing
  global styles (`label`, `input`, `.form-row`), so the design stays consistent without
  touching the stylesheet.
- **"Does the site work without JavaScript?"** — Yes. We only *added* behaviour; no
  existing code was changed, so everything still works the old way.
- **"How would you make it search only titles / only authors?"** — Change what text we
  compare against, e.g. read the `<h3>` instead of the whole card. (Shows you understand
  the code, not just memorised it.)

## 8. Result

Implementation done:

- ✅ `js/script.js` created (feature code exactly as specified in §5)
- ✅ `books.html` — 3 additive insertions made (`git diff` shows 8 added / 0 deleted lines)
- ✅ Test checklist §6 executed via an automated jsdom test — **all 37 assertions passed**:
  structure intact, `money` / `AFGHAN` / `walter` / `zzzz` / clear / whitespace / price /
  apostrophe searches, empty-section hiding, Best sellers table never hidden, no JS errors,
  other pages untouched.
