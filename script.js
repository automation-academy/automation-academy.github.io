const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('.answer').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.answer').forEach(item => item.classList.remove('correct', 'incorrect'));
    const correct = button.dataset.correct === 'true';
    button.classList.add(correct ? 'correct' : 'incorrect');
    document.getElementById('quiz-feedback').textContent = correct
      ? 'Bonne réponse ! Un API traite les informations des capteurs et commande les actionneurs.'
      : 'Ce n’est pas la bonne réponse. Réessaie !';
  });
});
