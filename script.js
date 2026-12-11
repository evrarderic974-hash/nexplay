const filters = document.querySelectorAll('.filter');
const cards = [...document.querySelectorAll('.game-card')];
const search = document.querySelector('#game-search');
const empty = document.querySelector('#empty-state');
let activeCategory = 'all';

function updateGames() {
  const term = search.value.trim().toLocaleLowerCase('fr');
  let visible = 0;
  cards.forEach(card => {
    const categoryMatch = activeCategory === 'all' || card.dataset.category === activeCategory;
    const searchMatch = card.dataset.title.toLocaleLowerCase('fr').includes(term);
    const show = categoryMatch && searchMatch;
    card.hidden = !show;
    if (show) visible++;
  });
  empty.hidden = visible !== 0;
}

filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    activeCategory = button.dataset.filter;
    updateGames();
  });
});
search.addEventListener('input', updateGames);
document.querySelector('#year').textContent = new Date().getFullYear();
