// Product Data
const productsData = {
    plants: [
        {
            id: 1,
            name: "Monstera Deliciosa",
            price: 45.99,
            category: "indoor",
            description: "Beautiful split-leaf plant perfect for modern homes",
            emoji: "🌿"
        },
        {
            id: 2,
            name: "Snake Plant",
            price: 25.99,
            category: "indoor",
            description: "Low-maintenance air purifying plant",
            emoji: "🐍"
        },
        {
            id: 3,
            name: "Fiddle Leaf Fig",
            price: 65.99,
            category: "indoor",
            description: "Statement plant with large glossy leaves",
            emoji: "🌳"
        },
        {
            id: 4,
            name: "Peace Lily",
            price: 35.99,
            category: "indoor",
            description: "Elegant flowering houseplant",
            emoji: "🕊️"
        },
        {
            id: 5,
            name: "Rubber Plant",
            price: 40.99,
            category: "indoor",
            description: "Classic houseplant with thick, glossy leaves",
            emoji: "🌱"
        },
        {
            id: 6,
            name: "Rose Bush",
            price: 29.99,
            category: "outdoor",
            description: "Beautiful blooming roses for your garden",
            emoji: "🌹"
        },
        {
            id: 7,
            name: "Lavender Plant",
            price: 22.99,
            category: "outdoor",
            description: "Fragrant purple flowers, perfect for aromatherapy",
            emoji: "💜"
        },
        {
            id: 8,
            name: "Succulent Collection",
            price: 18.99,
            category: "succulents",
            description: "Assorted mini succulents in decorative pots",
            emoji: "🌵"
        },
        {
            id: 9,
            name: "Jade Plant",
            price: 15.99,
            category: "succulents",
            description: "Lucky money tree succulent",
            emoji: "💚"
        },
        {
            id: 10,
            name: "Aloe Vera",
            price: 20.99,
            category: "succulents",
            description: "Healing plant with medicinal properties",
            emoji: "🌿"
        }
    ],
    flowers: [
        {
            id: 11,
            name: "Red Rose Bouquet",
            price: 55.99,
            category: "bouquets",
            description: "Classic dozen red roses",
            emoji: "🌹"
        },
        {
            id: 12,
            name: "Mixed Spring Bouquet",
            price: 42.99,
            category: "bouquets",
            description: "Colorful seasonal flowers arrangement",
            emoji: "💐"
        },
        {
            id: 13,
            name: "White Lily Bouquet",
            price: 48.99,
            category: "bouquets",
            description: "Elegant white lilies for special occasions",
            emoji: "🤍"
        },
        {
            id: 14,
            name: "Single Sunflower",
            price: 8.99,
            category: "single",
            description: "Bright cheerful sunflower",
            emoji: "🌻"
        },
        {
            id: 15,
            name: "Single Pink Rose",
            price: 6.99,
            category: "single",
            description: "Perfect pink rose stem",
            emoji: "🌸"
        },
        {
            id: 16,
            name: "Tulip Bunch",
            price: 24.99,
            category: "seasonal",
            description: "Fresh spring tulips in various colors",
            emoji: "🌷"
        },
        {
            id: 17,
            name: "Orchid Plant",
            price: 38.99,
            category: "single",
            description: "Exotic flowering orchid plant",
            emoji: "🌺"
        },
        {
            id: 18,
            name: "Baby's Breath",
            price: 12.99,
            category: "single",
            description: "Delicate white flowers for arrangements",
            emoji: "🤍"
        }
    ]
};

// Current user state
let currentUser = null;

// Navigation Functions
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionName).classList.add('active');
    
    // Load content based on section
    if (sectionName === 'home') {
        loadHomeProducts();
    } else if (sectionName === 'plants') {
        loadPlants();
    } else if (sectionName === 'flowers') {
        loadFlowers();
    }
}

// Product Loading Functions
function loadHomeProducts() {
    const container = document.getElementById('homeProducts');
    const allProducts = [...productsData.plants, ...productsData.flowers];
    const featuredProducts = allProducts.slice(0, 8); // Show first 8 products
    
    container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

function loadPlants() {
    const container = document.getElementById('plantsGrid');
    container.innerHTML = productsData.plants.map(product => createProductCard(product)).join('');
}

function loadFlowers() {
    const container = document.getElementById('flowersGrid');
    container.innerHTML = productsData.flowers.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    return `
        <div class="product-card" data-category="${product.category}" data-name="${product.name.toLowerCase()}">
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">$${product.price}</p>
                <p class="product-description">${product.description}</p>
                <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
}

// Filter Functions
function filterProducts(category) {
    const cards = document.querySelectorAll('#homeProducts .product-card');
    const buttons = document.querySelectorAll('#home .category-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterPlants(category) {
    const cards = document.querySelectorAll('#plantsGrid .product-card');
    const buttons = document.querySelectorAll('#plants .category-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterFlowers(category) {
    const cards = document.querySelectorAll('#flowersGrid .product-card');
    const buttons = document.querySelectorAll('#flowers .category-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Search Function
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const activeSection = document.querySelector('.section.active');
    const cards = activeSection.querySelectorAll('.product-card');
    
    cards.forEach(card => {
        const productName = card.dataset.name;
        if (productName.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Shopping Cart Function
function addToCart(productId) {
    if (!currentUser) {
        alert('Please login to add items to your cart!');
        showModal('login');
        return;
    }
    
    alert('Product added to cart! (This is a demo - cart functionality would be implemented here)');
}

// Modal Functions
function showModal(type) {
    document.getElementById('authModal').classList.add('active');
    if (type === 'login') {
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('signupForm').style.display = 'none';
    } else {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('signupForm').style.display = 'block';
    }
}

function closeModal() {
    document.getElementById('authModal').classList.remove('active');
}

function toggleAuth() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm.style.display === 'none') {
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
    } else {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    }
}

// Form Submission Handlers
document.addEventListener('DOMContentLoaded', function() {
    // Contact Form Handler
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });

    // Login Form Handler
    document.querySelector('#loginForm form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        currentUser = { email: email };
        alert(`Welcome back, ${email}!`);
        closeModal();
    });

    // Sign Up Form Handler
    document.querySelector('#signupForm form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        
        currentUser = { email: email };
        alert(`Account created successfully! Welcome, ${email}!`);
        closeModal();
    });

    // Search on Enter key
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchProducts();
        }
    });

    // Close modal when clicking outside
    document.getElementById('authModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

    // Initialize the website
    loadHomeProducts();
});