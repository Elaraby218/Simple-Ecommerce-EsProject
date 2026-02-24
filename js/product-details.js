import { checkAuth } from './auth.js';
import { renderNavbar, updateCartCount } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { addToCart } from './cart-manager.js';
import { products } from './home.js';

document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    renderNavbar('navbar-container');
    renderFooter('footer-container');

    const productDetailContent = document.getElementById('productDetailContent');
    
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    const product = products.find(p => p.id === productId);

    if (product) {
        productDetailContent.innerHTML = `
            <div class="col-md-6 mb-4">
                <img src="${product.image}" class="img-fluid rounded shadow-sm" alt="${product.name}">
            </div>
            <div class="col-md-6">
                <div class="ps-md-4">
                    <h1 class="display-5 mb-3">Product Name : ${product.name}</h1>
                    <h3 class="text-primary mb-3">Price : ${product.price}$</h3>
                    <p class="lead mb-4">Category : ${product.category}</p>
                    <p class="mb-4">Quantity : <span class="badge bg-secondary">${product.quantity}</span></p>
                    <p class="mb-5 text-muted">${product.description}</p>
                    
                    <button class="btn btn-warning btn-lg px-5 py-3 fw-bold" id="detailsAddToCartBtn" style="background-color: #ffc107; border-color: #ffc107;">
                        Add To Cart
                    </button>
                    
                    <div class="mt-4">
                        <a href="home.html" class="btn btn-outline-secondary">← Back to Home</a>
                    </div>
                </div>
            </div>
        `;

        const addBtn = document.getElementById('detailsAddToCartBtn');
        addBtn.addEventListener('click', () => {
            addToCart(product);
            alert(`${product.name} added to cart!`);
        });
    } else {
        productDetailContent.innerHTML = `
            <div class="col-12 text-center">
                <h2>Product not found</h2>
                <a href="home.html" class="btn btn-primary mt-3">Back to Home</a>
            </div>
        `;
    }

    window.addEventListener('cartUpdated', () => {
        updateCartCount();
    });
});
