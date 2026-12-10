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
