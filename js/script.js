document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // Sticky Header
    const header = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "var(--shadow-md)";
            header.style.padding = "var(--space-10) 0";
        } else {
            header.style.boxShadow = "none";
            header.style.padding = "var(--space-20) 0";
        }
    });

    // Simple Animation on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-show');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-hidden').forEach(el => {
        observer.observe(el);
    });

    // Tab Logic (Details Page)
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                // Add active to current
                btn.classList.add('active');
                const tabId = btn.getAttribute('data-tab');
                document.getElementById(tabId).classList.add('active');
            });
        });
    }

    // --- DYNAMIC DATA LOGIC --- //

    // 1. Destinations Page Rendering & Filtering
    const destGrid = document.getElementById('destinations-grid-container');
    if (destGrid && typeof destinationsData !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);

        // Initial Filter State
        let currentFilters = {
            search: urlParams.get('search') || '',
            category: urlParams.get('category') || 'All',
            continent: [],
            maxPrice: 5000
        };

        // Check if category in URL matches a specific type
        if (currentFilters.category.toLowerCase() !== 'all') {
            document.querySelectorAll('.tag').forEach(t => {
                t.classList.remove('active');
                if (t.textContent.toLowerCase() === currentFilters.category.toLowerCase()) {
                    t.classList.add('active');
                }
            });
        }

        // Render Function
        function renderDestinations() {
            destGrid.innerHTML = '';

            const filtered = destinationsData.filter(item => {
                // Search Match
                const searchMatch = item.name.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
                    item.location.toLowerCase().includes(currentFilters.search.toLowerCase());

                // Category Match
                const catMatch = currentFilters.category === 'All' || item.type.toLowerCase() === currentFilters.category.toLowerCase();

                // Continent Match (if any checked)
                const contMatch = currentFilters.continent.length === 0 || currentFilters.continent.includes(item.continent);

                // Price Match
                const priceMatch = item.price <= currentFilters.maxPrice;

                return searchMatch && catMatch && contMatch && priceMatch;
            });

            // Update Results Count
            const sortBarP = document.querySelector('.sort-bar p');
            if (sortBarP) sortBarP.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${destinationsData.length}</strong> destinations`;

            if (filtered.length === 0) {
                destGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px;"><h3>No destinations found matching your criteria.</h3></div>';
                return;
            }

            filtered.forEach(item => {
                const card = document.createElement('div');
                card.className = 'dest-card animate-hidden animate-show'; // Force show
                card.innerHTML = `
                    <div class="dest-img">
                        <img src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'">
                        <span class="price-tag">$${item.price}</span>
                    </div>
                    <div class="dest-info">
                        <div class="dest-meta">
                            <span>${item.location}</span>
                            <span><i class="fas fa-star" style="color: gold;"></i> ${item.rating}</span>
                        </div>
                        <h3 class="heading-4">${item.name}</h3>
                        <p>${item.description.substring(0, 60)}...</p>
                        <a href="detail.html?id=${item.id}" class="btn-link">View Details <i class="fas fa-arrow-right"></i></a>
                    </div>
                `;
                destGrid.appendChild(card);
            });
        }

        // Setup Event Listeners for Filters
        // Tags
        document.querySelectorAll('.tag').forEach(tag => {
            tag.addEventListener('click', () => {
                document.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
                tag.classList.add('active');
                currentFilters.category = tag.textContent;
                renderDestinations();
            });
        });

        // Search Input
        const searchInputs = document.querySelectorAll('.search-input-wrapper input, .filter-group input[type="text"]');
        searchInputs.forEach(input => {
            if (input.value) currentFilters.search = input.value; // Init from visual input if any
            input.addEventListener('input', (e) => {
                currentFilters.search = e.target.value;
                renderDestinations();
            });
        });

        // Checkboxes (Continents)
        document.querySelectorAll('.checkbox-container input').forEach(box => {
            box.addEventListener('change', () => {
                const label = box.parentElement.textContent.trim();
                if (box.checked) {
                    currentFilters.continent.push(label);
                } else {
                    currentFilters.continent = currentFilters.continent.filter(c => c !== label);
                }
                renderDestinations();
            });
        });

        // Price Slider
        const slider = document.querySelector('.slider');
        if (slider) {
            slider.addEventListener('input', (e) => {
                currentFilters.maxPrice = Number(e.target.value);
                // Update specific label if needed, not implemented in HTML but logic is here
                renderDestinations();
            });
        }

        renderDestinations();
    }

    // 2. Detail Page Population
    const detailTitle = document.querySelector('.detail-title h1');
    if (detailTitle && typeof destinationsData !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const id = parseInt(urlParams.get('id'));
        const item = destinationsData.find(d => d.id === id);

        if (item) {
            // Header
            document.querySelector('.detail-title .sub-heading').textContent = item.location;
            detailTitle.textContent = item.name;
            document.querySelector('.detail-price h2').textContent = `$${item.price}`;

            // Booking Link
            const bookBtn = document.querySelector('.detail-price .btn-primary');
            bookBtn.href = `booking.html?dest_id=${item.name}`; // Using name as ID for easier form fill

            // Images
            document.querySelector('.gallery-main img').src = item.image;
            if (item.gallery && item.gallery.length > 0) {
                const thumbs = document.querySelectorAll('.gallery-thumb img');
                thumbs.forEach((img, idx) => {
                    if (item.gallery[idx]) img.src = item.gallery[idx];
                });
            }

            // Overview Content
            document.querySelector('#overview p').textContent = item.description;

            // Highlights
            const highlightContainer = document.querySelector('.highlights ul');
            if (highlightContainer) {
                highlightContainer.innerHTML = item.highlights.map(h => `<li><i class="fas fa-check"></i> ${h}</li>`).join('');
            }

            // Sidebar Info
            // Typically would map these by class or order, assuming structure holds
            const infoList = document.querySelector('.info-list');
            if (infoList) {
                // Update duration/etc if they were in data object, using mock specific updates for now or assuming static structure
            }

        } else {
            document.querySelector('.container').innerHTML = '<h2>Destination not found</h2>';
        }
    }

    // 3. Homepage Logic (Featured & Categories)
    // Featured
    const featuredGrid = document.querySelector('#featured .destination-grid');
    if (featuredGrid && typeof destinationsData !== 'undefined') {
        // Clear static
        featuredGrid.innerHTML = '';
        // Pick first 3
        destinationsData.slice(0, 3).forEach(item => {
            const card = document.createElement('div');
            card.className = 'dest-card animate-hidden'; // Script observer will pick this up
            card.innerHTML = `
                    <div class="dest-img">
                        <img src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'">
                        <span class="price-tag">$${item.price}</span>
                    </div>
                    <div class="dest-info">
                        <div class="dest-meta">
                            <span>${item.location}</span>
                            <span><i class="fas fa-star" style="color: gold;"></i> ${item.rating}</span>
                        </div>
                        <h3 class="heading-4">${item.name}</h3>
                        <p>${item.description.substring(0, 50)}...</p>
                        <a href="detail.html?id=${item.id}" class="btn-link">View Details <i class="fas fa-arrow-right"></i></a>
                    </div>
                `;
            featuredGrid.appendChild(card);
            // Re-observe for animation
            if (typeof observer !== 'undefined') observer.observe(card);
        });
    }

    // Category Links on Homepage
    const catCards = document.querySelectorAll('.category-grid .cat-card');
    if (catCards.length > 0) {
        catCards.forEach(card => {
            card.addEventListener('click', () => {
                const type = card.querySelector('h4').textContent; // e.g. "Beaches"
                // Clean up plural "Beaches" -> "Beach"
                let cleanType = type;
                if (type.includes('Beaches')) cleanType = 'Beach';
                if (type.includes('Mountains')) cleanType = 'Mountain';
                if (type.includes('City')) cleanType = 'City';
                if (type.includes('History')) cleanType = 'Historical'; // or Adventure depending on data

                window.location.href = `destinations.html?category=${cleanType}`;
            });
        });
    }

    // Booking Page Pre-fill
    const bookingForm = document.querySelector('.booking-form');
    if (bookingForm) {
        const urlParams = new URLSearchParams(window.location.search);
        const destName = urlParams.get('dest_id');
        if (destName) {
            const select = bookingForm.querySelector('select');
            // Try to find matching option or add it
            // Simple approach: append option and select it
            const opt = document.createElement('option');
            opt.value = destName;
            opt.textContent = destName;
            opt.selected = true;
            select.appendChild(opt);
            select.value = destName;
        }
    }
});
