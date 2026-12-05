const categoryButtons = document.querySelectorAll('.category-button');
const productCards = document.querySelectorAll('.product-card');
const emptyMessage = document.getElementById('emptyMessage');

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selectedCategory = button.dataset.category;
    let visibleCount = 0;

    categoryButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');

    productCards.forEach(card => {
      const showCard = selectedCategory === 'all' || card.dataset.category === selectedCategory;
      card.hidden = !showCard;
      if (showCard) visibleCount++;
    });

    emptyMessage.hidden = visibleCount !== 0;
  });
});
