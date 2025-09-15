const btn = document.getElementById('toggleBtn');
const sidebar = document.getElementById('sidebar');

if (btn && sidebar) {
  btn.addEventListener('click', () => {
    sidebar.classList.toggle('is-open');
  });
}