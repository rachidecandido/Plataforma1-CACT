function abrirSecao(secao) {
  alert("Abrindo seção: " + secao + 
        "\n(Aqui você pode carregar os arquivos para download)");
}


const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});





document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  const cards = document.querySelectorAll('.card');

  searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase();

    cards.forEach(card => {
      const title = card.getAttribute('data-title').toLowerCase();
      if(title.includes(query)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});
