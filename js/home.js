import { checkAuth } from './auth.js';
import { renderNavbar, updateCartCount } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { addToCart } from './cart-manager.js';


export const products = [
    { id: 1, name: 'T-Shirt', price: 200, category: 'Clothes', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop', description: 'Comfortable cotton t-shirt.', quantity: 10 },
    { id: 2, name: 'Jeans', price: 500, category: 'Clothes', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop', description: 'Stylish blue jeans.', quantity: 5 },
    { id: 3, name: 'Lipstick', price: 150, category: 'Makeup', image: 'https://images.unsplash.com/photo-1586776977607-310e9c725c37?w=400&h=300&fit=crop', description: 'Matte red lipstick.', quantity: 20 },
    { id: 4, name: 'Foundation', price: 300, category: 'Makeup', image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=400&h=300&fit=crop', description: 'Full coverage foundation.', quantity: 15 },
    { id: 5, name: 'iPhone 13', price: 15000, category: 'Phones', image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400&h=300&fit=crop', description: 'Latest iPhone model.', quantity: 3 },
    { id: 6, name: 'Samsung S21', price: 12000, category: 'Phones', image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=300&fit=crop', description: 'Powerful Android phone.', quantity: 7 },
    { id: 7, name: 'Jacket', price: 800, category: 'Clothes', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop', description: 'Warm winter jacket.', quantity: 4 },
    { id: 8, name: 'Eyeliner', price: 120, category: 'Makeup', image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=300&fit=crop', description: 'Waterproof black eyeliner.', quantity: 12 }
];

document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    renderNavbar('navbar-container');
    renderFooter('footer-container');

    const productsGrid = document.getElementById('productsGrid');
    const categoryFilters = document.getElementById('categoryFilters');
    const priceSort = document.getElementById('priceSort');

    let currentCategory = 'All';
    let currentSort = 'none';

    const renderProducts = () => {
        let filteredProducts = products;

        if (currentCategory !== 'All') {
            filteredProducts = products.filter(p => p.category === currentCategory);
        }

        if (currentSort === 'low') {
            filteredProducts.sort((a, b) => a.price - b.price);
        } else if (currentSort === 'high') {
            filteredProducts.sort((a, b) => b.price - a.price);
        }

        productsGrid.innerHTML = filteredProducts.map(product => `
            <div class="col-md-3">
                <div class="card h-100 product-card shadow-sm">
                    <img src="${product.image}" class="card-img-top product-image" alt="${product.name}" style="cursor: pointer" onclick="location.href='product-details.html?id=${product.id}'">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text text-muted mb-auto">${product.price}$</p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <button class="btn btn-outline-primary w-100 add-to-cart-btn" data-id="${product.id}">
                                ➕ Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        const addBtns = document.querySelectorAll('.add-to-cart-btn');
        addBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                const product = products.find(p => p.id === id);
                addToCart(product);
                alert(`${product.name} added to cart!`);
            });
        });
    };

    categoryFilters.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            categoryFilters.querySelectorAll('button').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            currentCategory = e.target.dataset.category;
            renderProducts();
        }
    });

    priceSort.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    renderProducts();

    window.addEventListener('cartUpdated', () => {
        updateCartCount();
    });
});
