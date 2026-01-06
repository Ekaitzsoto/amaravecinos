document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById('menu-btn');
    const menu = document.getElementById('menu-movil');
  
    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }
});  