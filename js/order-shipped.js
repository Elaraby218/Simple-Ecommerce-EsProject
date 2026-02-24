import { checkAuth } from './auth.js';
import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { clearCart } from './cart-manager.js';

document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    
    clearCart();

    renderNavbar('navbar-container');
    renderFooter('footer-container');
});
