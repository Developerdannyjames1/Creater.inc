




// Home page js 
        function toggleFaq(button) {
            const item = button.parentElement;
            const answer = item.querySelector('.faq-answer');
            const icon = item.querySelector('.icon-plus');
            
            // Toggle current item
            answer.classList.toggle('active');
            icon.classList.toggle('active');
            
            // Optional: Close other items (accordion behavior)
            // Remove the code below if you want multiple items open at once
            const allItems = document.querySelectorAll('.faq-item');
            allItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.querySelector('.faq-answer').classList.remove('active');
                    otherItem.querySelector('.icon-plus').classList.remove('active');
                }
            });
        }
/* =======================
   TESTIMONIAL SLIDER
======================= */
let currentSlide = 0; // Start with first card
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialDots = document.querySelectorAll('.dot');
const track = document.getElementById('sliderTrack');
const totalSlides = testimonialCards.length;

// Function to update slider
function updateSlider(index) {
    // Ensure index is within bounds
    if (index < 0) index = 0;
    if (index >= totalSlides) index = totalSlides - 1;

    testimonialCards.forEach((card, i) => {
        card.classList.toggle('active', i === index); // center card active
        card.classList.toggle('side', i !== index);   // side cards styled differently
    });

    testimonialDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });

    // Calculate offset so that center card stays center
    const cardWidth = testimonialCards[0].offsetWidth + 24; // card width + gap
    const offset = (window.innerWidth / 2) - (cardWidth / 2) - (index * cardWidth);
    track.style.transform = `translateX(${offset}px)`;

    currentSlide = index;
}

// Dots click
testimonialDots.forEach(dot => {
    dot.addEventListener('click', function() {
        const index = parseInt(this.dataset.dot);
        updateSlider(index);
    });
});

// Cards click
testimonialCards.forEach(card => {
    card.addEventListener('click', function() {
        const index = parseInt(this.dataset.index);
        updateSlider(index);
    });
});

// Initialize slider on load
updateSlider(currentSlide);

// Adjust on window resize
window.addEventListener('resize', () => {
    updateSlider(currentSlide);
});

 const tabs = document.querySelectorAll('.tab');
    const dashboardContainer = document.getElementById('dashboardContainer');

    function showImage(imgSrc) {
        dashboardContainer.innerHTML = `
            <div class="relative w-full max-w-3xl">
                <img src="${imgSrc}" alt="Creator Inc Dashboard" 
                     class="w-full h-auto rounded-lg dashboard-shadow border border-gray-100">
            </div>
        `;
    }

    // Show default image (first tab)
    const defaultTab = document.querySelector('.tab-active');
    showImage(defaultTab.getAttribute('data-img'));

    // Add click listeners to tabs
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Switch active classes
            tabs.forEach(t => {
                t.classList.remove('tab-active');
                t.classList.add('tab-inactive');
            });
            tab.classList.add('tab-active');
            tab.classList.remove('tab-inactive');

            // Show clicked tab's image
            const imgSrc = tab.getAttribute('data-img');
            showImage(imgSrc);
        });
    });
/* =======================
   CARD SLIDER (SECOND)
======================= */
let currentCard = 0;
const totalCards = 4;

const cards2 = document.querySelectorAll('.card');      // second slider cards
const dots2 = document.querySelectorAll('.dot');         // second slider dots (change class if same as testimonial dots)
const listItems = document.querySelectorAll('.list-item');

function showCard(index) {
    cards2.forEach((card, i) => {
        card.classList.remove('slide-active', 'slide-enter', 'slide-exit');

        if (i === index) {
            card.classList.add('slide-active');
            card.style.zIndex = 1;
        } else if (i < index) {
            card.classList.add('slide-exit');
            card.style.zIndex = -1;
        } else {
            card.classList.add('slide-enter');
            card.style.zIndex = -1;
        }
    });

    dots2.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });

    listItems.forEach((item, i) => {
        item.classList.toggle('active', i === index);
        item.classList.toggle('text-white/70', i !== index);
    });

    currentCard = index;
}

// Click on list items
listItems.forEach(item => {
    item.addEventListener('click', function() {
        showCard(parseInt(this.dataset.index));
    });
});

// Click on dots
dots2.forEach(dot => {
    dot.addEventListener('click', function() {
        showCard(parseInt(this.dataset.dot));
    });
});

// Click on cards
cards2.forEach(card => {
    card.addEventListener('click', function() {
        showCard((currentCard + 1) % totalCards);
    });
});

// Auto rotate second slider
setInterval(() => {
    showCard((currentCard + 1) % totalCards);
}, 5000);

// Initialize second slider
showCard(0);





    // Home page js end










    