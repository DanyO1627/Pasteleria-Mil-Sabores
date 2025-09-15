const cartCount = document.getElementById('cartCount');
let items = 0;
setInterval(() => {
items = (items + 1) % 5;
cartCount.textContent = String(items);
}, 3000);