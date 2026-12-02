const PRICE = 2450; // Precio de referencia en MXN: cambia este valor antes de publicar.
let quantity = 1;
let cartQuantity = 0;
const quantityLabel = document.getElementById('quantity');
const cartCount = document.getElementById('cartCount');
const cartQty = document.getElementById('cartQty');
const cartTotal = document.getElementById('cartTotal');
const cartOverlay = document.getElementById('cartOverlay');
const toast = document.getElementById('toast');
let toastTimer;

function money(value){ return '$' + value.toLocaleString('es-MX') + ' MXN'; }
function showToast(message){
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
function updateCart(){
  cartCount.textContent = cartQuantity;
  cartQty.textContent = '× ' + cartQuantity;
  cartTotal.textContent = money(cartQuantity * PRICE);
  document.getElementById('cartLinePrice').textContent = money(PRICE);
}
function openCart(){ cartOverlay.classList.add('open'); cartOverlay.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
function closeCart(){ cartOverlay.classList.remove('open'); cartOverlay.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }

document.getElementById('minus').addEventListener('click', () => { quantity = Math.max(1, quantity - 1); quantityLabel.textContent = quantity; });
document.getElementById('plus').addEventListener('click', () => { quantity = Math.min(20, quantity + 1); quantityLabel.textContent = quantity; });
document.getElementById('addToCart').addEventListener('click', () => {
  cartQuantity += quantity;
  updateCart();
  showToast(quantity === 1 ? 'ORBIA Rouge se agregó a tu bolsa.' : `${quantity} piezas de ORBIA se agregaron a tu bolsa.`);
});
document.getElementById('cartOpen').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('cartCloseBackdrop').addEventListener('click', closeCart);
document.getElementById('buyNow').addEventListener('click', () => {
  cartQuantity += quantity;
  updateCart();
  openCart();
});
document.getElementById('checkout').addEventListener('click', () => {
  showToast('Esta es una maqueta: conecta una pasarela de pago para activar el checkout.');
});
document.querySelector('.menu-toggle').addEventListener('click', (event) => {
  const nav = document.getElementById('mainNav');
  const isOpen = nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  document.getElementById('mainNav').classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
}));
document.addEventListener('keydown', event => { if(event.key === 'Escape') closeCart(); });
updateCart();
