// Back to top button: appears after the visitor scrolls down,
// and takes them back to the top of the page when clicked.
// The button is created by JavaScript, so the HTML pages need no extra markup.

(function () {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'back-to-top';
  button.textContent = 'Back to top';
  document.body.appendChild(button);

  // Show the button only after the visitor has scrolled down 300 pixels
  window.addEventListener('scroll', function () {
    button.classList.toggle('show', window.scrollY > 300);
  });

  // Scroll smoothly to the top when the button is clicked
  button.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
