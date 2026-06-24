// ========== AUTHENTICATION TRACKER STATE ==========
// Change to true to simulate a user logged in, false to force login redirects
let isLoggedIn = false; 

// ========== HIGH FIDELITY REALISTIC ASSETS DATA ==========
const servicesData = [
    { id: 1, title: "Math Tutoring (Calculus)", category: "Tutoring", price: 50, rating: 4.7, provider: "Ama Serwaa", img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&auto=format&fit=crop&q=80" },
    { id: 2, title: "Professional Logo Design", category: "Graphics & Design", price: 75, rating: 4.9, provider: "Kwame Asare", img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=500&auto=format&fit=crop&q=80" },
    { id: 3, title: "Express Laundry Service", category: "Laundry", price: 20, rating: 4.3, provider: "Kofi Mensah", img: "https://images.unsplash.com/photo-1545173168-9f1947e80154?w=500&auto=format&fit=crop&q=80" },
    { id: 4, title: "Campus Food Delivery", category: "Delivery", price: 15, rating: 4.6, provider: "Adwoa Poku", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=80" },
    { id: 5, title: "Essay Writing Help", category: "Writing", price: 40, rating: 4.8, provider: "Yaa Asantewaa", img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=500&auto=format&fit=crop&q=80" },
    { id: 6, title: "Web Dev BootCamp", category: "Tutoring", price: 60, rating: 4.5, provider: "Nii Armah", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=80" }
];

// ========== CARDS RENDER ENGINE WITH AUTH GATEWAY ==========
function renderServices(data) {
    const featuredGrid = document.getElementById('featuredGrid');
    const servicesContainer = document.getElementById('servicesContainer');
    const target = featuredGrid || servicesContainer;
    if (!target) return;

    const noResults = document.getElementById('noResults');

    if (data.length === 0) {
        target.innerHTML = '';
        if (noResults) noResults.classList.remove('hidden');
        return;
    }
    if (noResults) noResults.classList.add('hidden');

    target.innerHTML = data.map(service => `
        <div class="card">
            <img src="${service.img}" alt="${service.title}" loading="lazy">
            <div class="card-body">
                <h3 class="card-title">${service.title}</h3>
                <p class="card-text">by ${service.provider}</p>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.5rem;">
                    <span class="rating">⭐ ${service.rating}</span>
                    <span class="price" style="color:var(--primary); font-weight:700;">${service.price} Credits</span>
                </div>
            </div>
            <div class="card-footer">
                <button class="btn btn-primary btn-sm style="width:100%;" onclick="gateWayRedirect(${service.id})">View Details</button>
            </div>
        </div>
    `).join('');
}

// ========== THE GATEWAY AUTH WALL CONTROLLER ==========
function gateWayRedirect(serviceId) {
    if (!isLoggedIn) {
        alert("🔒 Authentication Required: Please log into your campus account to view service details or issue orders.");
        // Save targeted intent path so they don't lose their place
        sessionStorage.setItem('redirectIntent', `service-detail.html?id=${serviceId}`);
        window.location.href = 'login.html';
    } else {
        window.location.href = `service-detail.html?id=${serviceId}`;
    }
}

// Automatic bootstrap triggers on render zones
if (document.getElementById('featuredGrid')) renderServices(servicesData);
if (document.getElementById('servicesContainer')) renderServices(servicesData);

// ========== DYNAMIC QUERY STRINGS PARSER (Service Details Page) ==========
document.addEventListener('DOMContentLoaded', () => {
    const currentUrl = window.location.search;
    const urlParams = new URLSearchParams(currentUrl);
    const serviceId = parseInt(urlParams.get('id'));

    if (serviceId) {
        const item = servicesData.find(s => s.id === serviceId);
        if (item) {
            // Update Page Images, Titles, and Metadata smoothly
            const detailImg = document.querySelector('.container img');
            const detailTitle = document.querySelector('.container h1');
            const detailPrice = document.querySelector('.card h2');
            
            if (detailImg) detailImg.src = item.img;
            if (detailTitle) detailTitle.textContent = item.title;
            if (detailPrice) detailPrice.textContent = `${item.price} Credits`;

            // CONTEXTUAL ADAPTATION: Switch UI if it's the Food Delivery Item (ID 4)
            if (item.id === 4) {
                configureFoodUi();
            }
        }
    }
});

// ========== CONFIGURING CONTEXTUAL FOOD INTERFACE UI ==========
function configureFoodUi() {
    const mainDesc = document.querySelector('.container p[style*="line-height"]');
    const pricingUnit = document.querySelector('.card p[style*="color"]');
    const modalHeader = document.querySelector('#bookingModal h2');
    const bookingForm = document.getElementById('bookingForm');

    if (mainDesc) mainDesc.innerHTML = "Craving something good? Order meals directly from your favorite campus kitchens or cafeteria outlets and get them dropped directly to your hostel room or lecture hall step.";
    if (pricingUnit) pricingUnit.textContent = "per standard combo container order";

    if (modalHeader) modalHeader.textContent = "🍔 Customize Campus Food Order";
    if (bookingForm) {
        bookingForm.innerHTML = `
            <div class="form-group">
                <label>Select Restaurant / Kitchen Vendor</label>
                <select required>
                    <option value="">Choose Kitchen...</option>
                    <option value="bush-canteen">Bush Canteen (Local Dishes)</option>
                    <option value="night-market">Night Market Fries & Grills</option>
                    <option value="jovix">Jovix Burgers & Shakes</option>
                </select>
            </div>
            <div class="form-group">
                <label>Specify Meal Choice & Notes</label>
                <textarea placeholder="e.g., Jollof Rice with Grilled Chicken, no onions, extra spicy pepper please..." required></textarea>
            </div>
            <div class="form-group">
                <label>Delivery Location (Hostel Block / Hall / Room number)</label>
                <input type="text" placeholder="e.g., Limann Hall, Block B, Room 412" required>
            </div>
            <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                <button type="submit" class="btn btn-primary" style="flex: 1;">Place Order Instantly</button>
                <button type="button" class="btn btn-outline" id="closeModalBtn" style="flex: 1; border-color: #E2E8F0; color: var(--text-light);" onclick="document.getElementById('bookingModal').classList.remove('active')">Cancel</button>
            </div>
        `;
    }
}

// ========== SEARCH & FILTER MATRIX ==========
document.getElementById('searchInput')?.addEventListener('input', filterServices);
document.getElementById('categoryFilter')?.addEventListener('change', filterServices);
document.getElementById('priceFilter')?.addEventListener('change', filterServices);

function filterServices() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const category = document.getElementById('categoryFilter')?.value || '';
    const priceRange = document.getElementById('priceFilter')?.value || '';

    let filtered = servicesData.filter(service => {
        let match = service.title.toLowerCase().includes(searchTerm) || service.provider.toLowerCase().includes(searchTerm);
        if (category && service.category !== category) match = false;
        if (priceRange) {
            const [min, max] = priceRange.split('-').map(Number);
            if (service.price < min || service.price > max) match = false;
        }
        return match;
    });
    renderServices(filtered);
}

// ========== MODALS VISIBILITY CONTROLLERS ==========
const modal = document.getElementById('bookingModal');
const openBtn = document.getElementById('openBookingBtn');
const closeBtn = document.getElementById('closeModalBtn');
const bookingForm = document.getElementById('bookingForm');
const successMsg = document.getElementById('bookingSuccess');

if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
        modal.classList.add('active');
        if(successMsg) successMsg.classList.add('hidden');
        if(bookingForm) bookingForm.classList.remove('hidden');
    });
    closeBtn?.addEventListener('click', () => modal.classList.remove('active'));
    window.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });

    bookingForm?.addEventListener('submit', function(e) {
        e.preventDefault();
        bookingForm.classList.add('hidden');
        if(successMsg) {
            successMsg.textContent = "✅ Transaction Dispatched! Your order has been shared with the student courier agent.";
            successMsg.classList.remove('hidden');
        }
        setTimeout(() => {
            modal.classList.remove('active');
            bookingForm.classList.remove('hidden');
            if(successMsg) successMsg.classList.add('hidden');
            bookingForm.reset();
        }, 3000);
    });
}

// ========== AUTO-ROUTING LOGIN OVERWRITES ==========
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    isLoggedIn = true;
    const onwardIntent = sessionStorage.getItem('redirectIntent') || 'dashboard.html';
    sessionStorage.removeItem('redirectIntent'); // Clean temporary variable cache memory
    window.location.href = onwardIntent;
});

// ========================================================
// 🌗 LIGHT & DARK THEME ENGINE CONTROLLER
// ========================================================
function initTheme() {
    const themeToggleBtn = document.getElementById('themeToggle');
    if (!themeToggleBtn) return;

    // Check localStorage or device system dark mode preference rule
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    
    // Set system property attribute element state
    document.documentElement.setAttribute('data-theme', currentTheme);
    themeToggleBtn.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';

    themeToggleBtn.addEventListener('click', () => {
        const themeNow = document.documentElement.getAttribute('data-theme');
        const nextTheme = themeNow === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('theme', nextTheme);
        themeToggleBtn.innerHTML = nextTheme === 'dark' ? '☀️' : '🌙';
    });
}

// Bootstrap theme handling immediately on runtime context DOM configurations load
document.addEventListener('DOMContentLoaded', initTheme);