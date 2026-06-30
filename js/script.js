/* ==========================================================================
   JAVASCRIPT FILE - WMS Computer (Wijang Multi Sarana)
   Interactive Logic, Logo Animation, and WhatsApp Form Formatter
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // 1. Mobile Menu Toggle
    // ---------------------------------------------------------
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const openMobileNav = () => {
        mobileNavOverlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // Prevent body scroll
    };

    const closeMobileNav = () => {
        mobileNavOverlay.classList.remove('open');
        document.body.style.overflow = ''; // Restore body scroll
    };

    hamburgerBtn.addEventListener('click', openMobileNav);
    closeMenuBtn.addEventListener('click', closeMobileNav);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });


    // ---------------------------------------------------------
    // 2. Interactive SVG Logo and Meaning Selector
    // ---------------------------------------------------------
    const svgParts = {
        eye: document.getElementById('part-eye'),
        electro: document.getElementById('part-electro'),
        gear: document.getElementById('part-gear'),
        text: document.getElementById('part-text')
    };

    const detailCards = {
        default: document.getElementById('detail-default'),
        eye: document.getElementById('detail-eye'),
        electro: document.getElementById('detail-electro'),
        gear: document.getElementById('detail-gear'),
        text: document.getElementById('detail-text')
    };

    const selectors = document.querySelectorAll('.btn-logo-selector');

    // Global activation function
    window.activateLogoPart = (partId) => {
        // Reset all classes on detail contents
        Object.keys(detailCards).forEach(key => {
            detailCards[key].classList.remove('active');
        });

        // Reset all classes on selectors
        selectors.forEach(sel => sel.classList.remove('active'));

        // Reset SVG parts glow
        if (svgParts.eye) svgParts.eye.classList.remove('active-glow');
        if (svgParts.electro) svgParts.electro.classList.remove('active-glow');
        if (svgParts.gear) {
            svgParts.gear.classList.remove('active-glow');
            svgParts.gear.classList.remove('spin');
        }
        if (svgParts.text) svgParts.text.classList.remove('active-glow');

        // Activate selected item
        if (partId && detailCards[partId]) {
            detailCards[partId].classList.add('active');
            
            // Highlight selector in list
            const indexMap = { eye: 0, electro: 1, gear: 2, text: 3 };
            const index = indexMap[partId];
            if (selectors[index]) {
                selectors[index].classList.add('active');
            }

            // Glow SVG part
            if (svgParts[partId]) {
                svgParts[partId].classList.add('active-glow');
                
                // Add spin animation if gear
                if (partId === 'gear') {
                    svgParts.gear.classList.add('spin');
                }
            }
        } else {
            // Revert to default
            detailCards.default.classList.add('active');
        }
    };

    // Attach click events to SVG Parts
    if (svgParts.eye) {
        svgParts.eye.addEventListener('click', () => activateLogoPart('eye'));
        svgParts.eye.addEventListener('mouseenter', () => activateLogoPart('eye'));
    }
    if (svgParts.electro) {
        svgParts.electro.addEventListener('click', () => activateLogoPart('electro'));
        svgParts.electro.addEventListener('mouseenter', () => activateLogoPart('electro'));
    }
    if (svgParts.gear) {
        svgParts.gear.addEventListener('click', () => activateLogoPart('gear'));
        svgParts.gear.addEventListener('mouseenter', () => activateLogoPart('gear'));
    }
    if (svgParts.text) {
        svgParts.text.addEventListener('click', () => activateLogoPart('text'));
        svgParts.text.addEventListener('mouseenter', () => activateLogoPart('text'));
    }

    // Default spin on gear in the hero after a small delay to attract attention
    setTimeout(() => {
        if (svgParts.gear && !svgParts.gear.classList.contains('active-glow')) {
            svgParts.gear.classList.add('spin');
        }
    }, 2000);


    // ---------------------------------------------------------
    // 3. Navbar Scroll and Active State Highlight
    // ---------------------------------------------------------
    const header = document.querySelector('.navbar-header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Scroll effect for header background opacity
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(10, 25, 47, 0.95)';
            header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.backgroundColor = 'rgba(10, 25, 47, 0.75)';
            header.style.boxShadow = 'none';
        }

        // Active section tracking
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
});


// ---------------------------------------------------------
// 4. Consultation Form Logic
// ---------------------------------------------------------

// Select service category from services cards
window.selectService = (categoryName) => {
    const categorySelect = document.getElementById('device-category');
    if (categorySelect) {
        categorySelect.value = categoryName;
        // Trigger select change event to update placeholder
        updateBrandPlaceholder();
        
        // Focus on brand field for smooth UX
        setTimeout(() => {
            const brandInput = document.getElementById('device-brand');
            if (brandInput) brandInput.focus();
        }, 100);
    }
};

// Update brand input placeholder based on category select
window.updateBrandPlaceholder = () => {
    const categorySelect = document.getElementById('device-category');
    const brandInput = document.getElementById('device-brand');
    
    if (!categorySelect || !brandInput) return;
    
    const category = categorySelect.value;
    
    if (category === 'Komputer & Laptop') {
        brandInput.placeholder = 'Contoh: ASUS ROG Strix G15, MacBook Pro 2020, PC Desktop Ryzen 5';
    } else if (category === 'Handphone') {
        brandInput.placeholder = 'Contoh: iPhone 13 Pro, Samsung Galaxy S22, Redmi Note 10';
    } else if (category === 'Elektronik') {
        brandInput.placeholder = 'Contoh: TV LED LG 43 Inch, Monitor BenQ Zowie, PS4 Slim';
    } else {
        brandInput.placeholder = 'Contoh: Sebutkan merek dan tipe perangkat Anda';
    }
};

// WhatsApp message builder and redirector
window.sendWhatsAppMessage = (event) => {
    event.preventDefault();
    
    // Get form elements
    const category = document.getElementById('device-category').value;
    const brand = document.getElementById('device-brand').value;
    const problem = document.getElementById('device-problem').value;
    const notes = document.getElementById('customer-notes').value;
    const name = document.getElementById('customer-name').value;
    
    // WhatsApp configuration
    const phoneNumber = '6285647040232'; // owner's number
    
    // Message Construction
    let message = `*KONSULTASI SERVIS - WMS COMPUTER*\n\n`;
    message += `Halo WMS Computer (Wijang Multi Sarana), saya ingin berkonsultasi mengenai kerusakan perangkat saya:\n\n`;
    message += `*Detail Pelanggan & Perangkat:*\n`;
    message += `• *Nama Pelanggan* : ${name}\n`;
    message += `• *Kategori Servis* : ${category}\n`;
    message += `• *Merek / Tipe*   : ${brand}\n`;
    message += `• *Jenis Kerusakan*: ${problem}\n\n`;
    
    if (notes.trim() !== '') {
        message += `*Kronologi / Gejala Tambahan:*\n`;
        message += `_${notes.trim()}_\n\n`;
    }
    
    message += `Mohon informasi estimasi biaya perbaikan dan perkiraan waktu pengerjaan. Terima kasih!`;
    
    // URL Encoding
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open in new tab/window
    window.open(whatsappUrl, '_blank');
};
