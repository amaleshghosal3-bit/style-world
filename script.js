document.addEventListener('DOMContentLoaded', () => {

    // 1. Initial Login Modal Logic
    const loginModal = document.getElementById('loginModal');
    const loginForm = document.getElementById('login-form');
    
    // Requires successful login to dismiss
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        loginModal.style.display = 'none'; // Closes the entry box
        alert("Login Successful! Welcome to Style World.");
    });

    // 2. Generate 48 Products (6 iterations of 8 base items)
    const productGrid = document.getElementById('product-grid');
    const baseItems = [
        { name: "Wireless Bluetooth Earbuds", price: 1499, img: "https://images.unsplash.com/photo-1590658268037-6f11a5d35a98?w=500&q=80", category: "audio" },
        { name: "Fitness Smart Watch", price: 2999, img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80", category: "wearables" },
        { name: "Premium Cotton T-Shirt", price: 499, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80", category: "apparel" },
        { name: "Portable Bluetooth Speaker", price: 1899, img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80", category: "audio" },
        { name: "Adjustable Phone Stand", price: 299, img: "https://images.unsplash.com/photo-1586953208448-b95a79201688?w=500&q=80", category: "accessories" },
        { name: "Fast Charge Power Bank", price: 999, img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80", category: "accessories" },
        { name: "Classic Formal Trousers", price: 899, img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&q=80", category: "apparel" },
        { name: "Braided Charging Cable", price: 199, img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&q=80", category: "accessories" }
    ];

    const versions = ["Standard", "Pro", "Lite", "Max", "Ultra", "Elite"];
    let allProductsHTML = ""; 
    let globalIndex = 0; // Keep track of total items

    for (let i = 0; i < 6; i++) { // Loop 6 times to get 48 items
        baseItems.forEach(item => {
            const itemPrice = item.price + (i * 150); 
            // If index is 12 or above, attach "hidden-product" class initially
            const hiddenClass = globalIndex >= 12 ? "hidden-product" : "";

            allProductsHTML += `
                <div class="product-card ${hiddenClass}" data-category="${item.category}">
                    <img src="${item.img}" alt="${item.name}" class="product-image">
                    <h3>${item.name} (${versions[i]})</h3>
                    <p class="product-price">₹${itemPrice.toLocaleString('en-IN')}</p>
                    <button class="btn buy-btn">Buy Now</button>
                </div>
            `;
            globalIndex++;
        });
    }
    productGrid.innerHTML = allProductsHTML;

    // 3. View All Button Logic
    const viewAllBtn = document.getElementById('view-all-btn');
    viewAllBtn.addEventListener('click', () => {
        // Find all hidden products and remove the hidden class
        const hiddenProducts = document.querySelectorAll('.hidden-product');
        hiddenProducts.forEach(card => card.classList.remove('hidden-product'));
        // Hide the view all button once clicked
        viewAllBtn.style.display = 'none';
    });

    // 4. Category Filtering Logic
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Activating a filter acts like "View All" to ensure users see everything in that category
            document.querySelectorAll('.hidden-product').forEach(c => c.classList.remove('hidden-product'));
            viewAllBtn.style.display = 'none';

            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');
            const allCards = document.querySelectorAll('.product-card');

            allCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 5. Scroll Animations setup
    const animatedElements = document.querySelectorAll('.scroll-animate');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    });
    animatedElements.forEach(el => observer.observe(el));

    // 6. ALL Modal Setup (Payment, Bengali PDF, Sell Item)
    const paymentModal = document.getElementById("paymentModal");
    const bengaliModal = document.getElementById("bengaliModal");
    const sellModal = document.getElementById("sellModal");
    
    const paymentCloseBtn = document.querySelector(".payment-close");
    const bengaliCloseBtn = document.querySelector(".bengali-close");
    const sellCloseBtn = document.querySelector(".sell-close");
    
    const bengaliLinkBtn = document.getElementById("bengali-article-link");
    const sellLinkBtn = document.getElementById("sell-item-link");
    const paymentLink = document.getElementById("payment-link");
    const thankYouMsg = document.getElementById("thank-you-msg");

    // Open Payment Modal on Buy Clicks
    document.querySelectorAll(".buy-btn").forEach(button => {
        button.addEventListener("click", () => {
            paymentModal.style.display = "flex";
            thankYouMsg.style.display = "none";
        });
    });

    // Open Other Modals
    bengaliLinkBtn.addEventListener("click", (e) => { e.preventDefault(); bengaliModal.style.display = "flex"; });
    sellLinkBtn.addEventListener("click", (e) => { e.preventDefault(); sellModal.style.display = "flex"; });

    // Close Modals on 'X' click
    paymentCloseBtn.addEventListener("click", () => paymentModal.style.display = "none");
    bengaliCloseBtn.addEventListener("click", () => bengaliModal.style.display = "none");
    sellCloseBtn.addEventListener("click", () => sellModal.style.display = "none");

    // Close modals if clicked outside
    window.addEventListener("click", (event) => {
        if (event.target === paymentModal) paymentModal.style.display = "none";
        if (event.target === bengaliModal) bengaliModal.style.display = "none";
        if (event.target === sellModal) sellModal.style.display = "none";
    });

    // Payment UPI link click logic
    paymentLink.addEventListener("click", () => { thankYouMsg.style.display = "block"; });

    // 7. Form Submissions (Feedback, Request, Sell)
    const handleFormSubmit = (formId, alertMsg) => {
        const form = document.getElementById(formId);
        if(form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault(); 
                alert(alertMsg);
                form.reset();
                if(formId === 'sell-item-form') sellModal.style.display = "none"; // close modal after submit
            });
        }
    }

    handleFormSubmit('feedback-form', "Thank you! Your feedback has been received and is highly appreciated.");
    handleFormSubmit('request-item-form', "Request received! We will try our best to stock this item for you.");
    handleFormSubmit('sell-item-form', "Your listing has been submitted for review! We will contact you soon via Email/Phone.");

});
