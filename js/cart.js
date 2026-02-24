import { checkAuth } from './auth.js';
import { renderNavbar, updateCartCount } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { getCart, updateQuantity, calculateTotal } from './cart-manager.js';

document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    renderNavbar('navbar-container');
    renderFooter('footer-container');

    const cartItemsList = document.getElementById('cartItemsList');
    const totalAmount = document.getElementById('totalAmount');
    const buyNowBtn = document.getElementById('buyNowBtn');

    const renderCart = () => {
        const cart = getCart();
        
        if (cart.length === 0) {
            cartItemsList.innerHTML = '<div class="list-group-item text-center py-5">Your cart is empty</div>';
            totalAmount.textContent = '0$';
            buyNowBtn.disabled = true;
            return;
        }

        buyNowBtn.disabled = false;
        cartItemsList.innerHTML = cart.map(item => `
            <div class="list-group-item d-flex justify-content-between align-items-center py-3 shadow-sm mb-2 rounded border">
                <div class="d-flex align-items-center">
                    <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover;" class="rounded me-3">
                    <div>
                        <h6 class="mb-0">${item.name} — ${item.price}$</h6>
                    </div>
                </div>
                <div class="d-flex align-items-center">
                    <button class="btn btn-sm btn-outline-danger decrease-qty" data-id="${item.id}">[ − ]</button>
                    <span class="mx-3 fw-bold">${item.quantity}</span>
                    <button class="btn btn-sm btn-outline-success increase-qty" data-id="${item.id}">[ + ]</button>
                </div>
            </div>
        `).join('');

        totalAmount.textContent = `${calculateTotal()}$`;

        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', () => updateQuantity(parseInt(btn.dataset.id), -1));
        });
        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', () => updateQuantity(parseInt(btn.dataset.id), 1));
        });
    };

    buyNowBtn.addEventListener('click', () => {
        window.location.href = 'order-shipped.html';
    });

    window.addEventListener('cartUpdated', () => {
        renderCart();
        updateCartCount();
    });

    renderCart();
});
