/**
 * Stock Management System - Main JavaScript
 */

// DOM Elements
const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');

// Toggle mobile menu
if (navbarToggle) {
    navbarToggle.addEventListener('click', () => {
        navbarMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navbarMenu && navbarMenu.classList.contains('active') && !e.target.closest('.navbar')) {
        navbarMenu.classList.remove('active');
    }
});

// Set active nav link based on current page
document.addEventListener('DOMContentLoaded', () => {
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll('.navbar-link');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (currentLocation.includes(linkPath) && linkPath !== '/') {
            link.classList.add('active');
        } else if (currentLocation === '/' && linkPath === '/') {
            link.classList.add('active');
        }
    });

    // Initialize any tooltips
    initTooltips();

    // Initialize any counters
    initCounters();
});

// Tooltip initialization
function initTooltips() {
    const tooltips = document.querySelectorAll('[data-tooltip]');
    
    tooltips.forEach(tooltip => {
        tooltip.addEventListener('mouseenter', (e) => {
            const tip = document.createElement('div');
            tip.className = 'tooltip';
            tip.textContent = e.target.getAttribute('data-tooltip');
            document.body.appendChild(tip);
            
            const rect = e.target.getBoundingClientRect();
            tip.style.top = `${rect.top - tip.offsetHeight - 10}px`;
            tip.style.left = `${rect.left + (rect.width / 2) - (tip.offsetWidth / 2)}px`;
            
            setTimeout(() => {
                tip.classList.add('show');
            }, 10);
            
            e.target.addEventListener('mouseleave', () => {
                tip.classList.remove('show');
                setTimeout(() => {
                    document.body.removeChild(tip);
                }, 300);
            }, { once: true });
        });
    });
}

// Counter animation for statistics
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        
        let current = 0;
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.ceil(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCounter();
                observer.disconnect();
            }
        });
        
        observer.observe(counter);
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70, // Adjust for navbar height
                behavior: 'smooth'
            });
        }
    });
});

// Back to top button functionality
const backToTopBtn = document.querySelector('.back-to-top');

if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Helper function to format currency
function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
    }).format(value);
}

// Helper function to format percentage
function formatPercentage(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'percent',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value / 100);
}

// Helper function for date formatting
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Helper function to generate random stock data (for demo purposes)
function generateRandomStockData(numDays = 30) {
    const data = [];
    let price = Math.random() * 100 + 50; // Random starting price between 50 and 150
    
    const today = new Date();
    
    for (let i = numDays; i >= 0; i--) {
        const date = new Date();
        date.setDate(today.getDate() - i);
        
        // Random daily change between -3% and +3%
        const change = (Math.random() * 6 - 3) / 100;
        price = price * (1 + change);
        
        data.push({
            date: date.toISOString().split('T')[0],
            price: price
        });
    }
    
    return data;
}

// Export functions for use in other scripts
window.StockUtils = {
    formatCurrency,
    formatPercentage,
    formatDate,
    generateRandomStockData
};
