/**
 * Stock Management System - Authentication Module
 */

// DOM Elements
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const errorMessage = document.querySelector('.error-message');

// Mock user database (for demo purposes)
const users = [
    {
        email: 'demo@example.com',
        password: 'password123',
        name: 'Demo User'
    },
    {
        email: 'admin@stockmanager.com',
        password: 'admin123',
        name: 'Admin User'
    }
];

// Handle login form submission
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Simple validation
        if (!email || !password) {
            showError('Please enter both email and password');
            return;
        }
        
        // Check credentials against mock database
        const user = users.find(user => user.email === email && user.password === password);
        
        if (user) {
            // Store user info in session storage (in a real app, this would be a JWT token)
            sessionStorage.setItem('currentUser', JSON.stringify({
                email: user.email,
                name: user.name,
                isLoggedIn: true
            }));
            
            // Redirect to dashboard
            window.location.href = 'pages/dashboard.html';
        } else {
            showError('Invalid email or password');
        }
    });
}

// Handle register form submission (if exists)
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        // Simple validation
        if (!name || !email || !password || !confirmPassword) {
            showError('Please fill in all fields');
            return;
        }
        
        if (password !== confirmPassword) {
            showError('Passwords do not match');
            return;
        }
        
        // Check if user already exists
        if (users.some(user => user.email === email)) {
            showError('Email already in use');
            return;
        }
        
        // In a real app, this would send data to a server
        // For demo, just redirect to login
        alert('Registration successful! Please log in.');
        window.location.href = 'login.html';
    });
}

// Check if user is logged in (for protected pages)
function checkAuth() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    
    // If not logged in and not on login page, redirect to login
    if (!currentUser || !currentUser.isLoggedIn) {
        const currentPath = window.location.pathname;
        
        // Don't redirect if already on login or index page
        if (!currentPath.includes('login.html') && !currentPath.endsWith('/') && !currentPath.includes('index.html')) {
            window.location.href = '../login.html';
        }
    } else {
        // Update UI with user info if logged in
        updateUserUI(currentUser);
    }
}

// Update UI elements with user info
function updateUserUI(user) {
    const userNameElements = document.querySelectorAll('.user-name');
    const userEmailElements = document.querySelectorAll('.user-email');
    
    userNameElements.forEach(element => {
        element.textContent = user.name;
    });
    
    userEmailElements.forEach(element => {
        element.textContent = user.email;
    });
}

// Handle logout
function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = '../login.html';
}

// Add logout event listeners
document.addEventListener('DOMContentLoaded', () => {
    const logoutButtons = document.querySelectorAll('.logout-btn');
    
    logoutButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    });
    
    // Check authentication status on protected pages
    if (!window.location.pathname.includes('login.html')) {
        checkAuth();
    }
});

// Show error message
function showError(message) {
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
        
        // Hide after 3 seconds
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 3000);
    }
}

// Export auth functions for use in other scripts
window.Auth = {
    checkAuth,
    logout,
    updateUserUI
};
