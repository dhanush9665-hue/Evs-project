// Page Navigation
document.addEventListener('DOMContentLoaded', function() {
    // Initialize page navigation
    initPageNavigation();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize chart
    initChart();

    // Initialize login form behavior
    initLoginForm();
    
    // Smooth scroll for anchor links
    initSmoothScroll();
});

// Page Navigation System
function initPageNavigation() {
    const navLinks = document.querySelectorAll('[data-page]');
    const pages = document.querySelectorAll('.page');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            
            // Hide all pages
            pages.forEach(page => {
                page.classList.remove('active');
            });
            
            // Show target page
            const target = document.getElementById(targetPage);
            if (target) {
                target.classList.add('active');
            }
            
            // Update active nav links
            updateActiveNavLinks(targetPage);
            
            // Close mobile menu if open
            const mobileMenu = document.getElementById('mobileMenu');
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                toggleMobileMenu();
            }
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// Update Active Navigation Links
function updateActiveNavLinks(activePage) {
    const allNavLinks = document.querySelectorAll('.nav-link, .nav-link-mobile');
    
    allNavLinks.forEach(link => {
        if (link.getAttribute('data-page') === activePage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');
    
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
        menuIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
    }
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || this.hasAttribute('data-page')) {
                return; // Let the page navigation handle it
            }
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Simple Chart Implementation
function initChart() {
    const canvas = document.getElementById('collectionChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const data = [
        { day: 'Mon', value: 245 },
        { day: 'Tue', value: 278 },
        { day: 'Wed', value: 312 },
        { day: 'Thu', value: 289 },
        { day: 'Fri', value: 334 },
        { day: 'Sat', value: 398 },
        { day: 'Sun', value: 356 }
    ];
    
    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = 300;
    
    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const maxValue = Math.max(...data.map(d => d.value));
    const barWidth = chartWidth / data.length;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid lines
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
    }
    
    // Draw bars
    data.forEach((item, index) => {
        const barHeight = (item.value / maxValue) * chartHeight;
        const x = padding + index * barWidth + barWidth * 0.2;
        const y = canvas.height - padding - barHeight;
        const width = barWidth * 0.6;
        
        // Draw bar with gradient
        const gradient = ctx.createLinearGradient(x, y, x, canvas.height - padding);
        gradient.addColorStop(0, '#3b82f6');
        gradient.addColorStop(1, '#60a5fa');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, width, barHeight);
        
        // Draw day label
        ctx.fillStyle = '#6b7280';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(item.day, x + width / 2, canvas.height - padding + 20);
        
        // Draw value label
        ctx.fillStyle = '#1f2937';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(item.value, x + width / 2, y - 5);
    });
    
    // Draw Y-axis labels
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'right';
    
    for (let i = 0; i <= 5; i++) {
        const value = Math.round((maxValue / 5) * (5 - i));
        const y = padding + (chartHeight / 5) * i;
        ctx.fillText(value, padding - 10, y + 4);
    }
    
    // Redraw on window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            initChart();
        }, 250);
    });
}

function initLoginForm() {
    const form = document.getElementById('loginForm');
    const toast = document.getElementById('loginToast');
    if (!form || !toast) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const fullname = form.fullname.value.trim();
        const email = form.email.value.trim();
        const phone = form.phone.value.trim();

        if (!fullname || !email || !phone) {
            return;
        }

        toast.classList.add('visible');
        setTimeout(() => {
            toast.classList.remove('visible');
        }, 4500);

        const complaintEmail = document.getElementById('complaint-email');
        const complaintPhone = document.getElementById('complaint-phone');
        const complaintNote = document.querySelector('#complaintSection .footer-note');
        const complaintSection = document.getElementById('complaintSection');
        if (complaintEmail) complaintEmail.value = email;
        if (complaintPhone) complaintPhone.value = phone;
        if (complaintNote) complaintNote.textContent = 'Thank you for logging in. You can now submit a complaint directly to your municipal corporation.';

        form.reset();

        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active'));
        document.getElementById('home').classList.add('active');
        updateActiveNavLinks('home');

        if (complaintSection) {
            complaintSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

// Add scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements
    const animatedElements = document.querySelectorAll('.feature-card, .tech-card, .benefit-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}

// Initialize scroll animations after DOM is loaded
window.addEventListener('load', function() {
    initScrollAnimations();
});

// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-value, .analytics-value');
    
    counters.forEach(counter => {
        const target = counter.innerText;
        const isPercentage = target.includes('%');
        const isCurrency = target.includes('€') || target.includes('$');
        const numericValue = parseInt(target.replace(/[^\d]/g, ''));
        
        if (isNaN(numericValue)) return;
        
        let current = 0;
        const increment = numericValue / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
                current = numericValue;
                clearInterval(timer);
            }
            
            let displayValue = Math.floor(current).toLocaleString();
            if (isPercentage) displayValue += '%';
            if (isCurrency && target.includes('€')) displayValue = '€' + displayValue;
            if (target.includes('M')) displayValue += 'M';
            if (target.includes('+')) displayValue = '+' + displayValue;
            if (target.includes('-') && !target.includes('–')) displayValue = '-' + displayValue;
            
            counter.innerText = displayValue;
        }, 20);
    });
}

// Run counter animation when stats section is visible
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', function() {
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});

// Interactive fill level bars animation
function animateFillLevels() {
    const progressBars = document.querySelectorAll('.fill-level-progress');
    
    progressBars.forEach(bar => {
        const targetWidth = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = targetWidth;
        }, 100);
    });
}

// Observe fill level chart
const fillLevelObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateFillLevels();
            fillLevelObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', function() {
    const fillLevelChart = document.querySelector('.fill-level-chart');
    if (fillLevelChart) {
        fillLevelObserver.observe(fillLevelChart);
    }
});

// Add interactive hover effects
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.feature-card, .tech-card, .benefit-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Print current page info in console
console.log('Smart Waste Management Website Loaded');
console.log('Navigate between pages using the menu');

// Handle browser back/forward buttons
window.addEventListener('popstate', function(e) {
    // This would handle browser navigation if we used history API
    // For now, just ensure home page is shown on back
    if (!e.state) {
        showPage('home');
    }
});

// Helper function to show a specific page
function showPage(pageName) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    const target = document.getElementById(pageName);
    if (target) {
        target.classList.add('active');
        updateActiveNavLinks(pageName);
    }
}
