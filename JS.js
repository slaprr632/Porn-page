console.log("Você não deveria estar lendo isso.");

const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  card.addEventListener('click', e => {
    const link = card.getAttribute('data-link');

    // Adiciona o efeito visual de clique
    card.classList.add('click-effect');

    // Remove a classe após a animação (0.4s)
    setTimeout(() => {
      card.classList.remove('click-effect');
      if (link) {
        window.open(link, '_blank'); // abre em nova aba
      }
    }, 400);
  });
});


// ===== MENU HAMBÚRGUER =====
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});
