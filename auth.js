// Simple authentication system
document.addEventListener('DOMContentLoaded', function() {
    const signInForm = document.getElementById('signInForm');
    
    // Only add event listener if form exists (on sign-in page)
    if (signInForm) {
        signInForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();
            
            // Simple validation (in production, this would be server-side)
            if (email && password) {
                // Store authentication state
                localStorage.setItem('bekka_auth', 'true');
                localStorage.setItem('bekka_user_email', email);
                
                // Show success message briefly
                const button = document.querySelector('.auth-btn');
                const originalText = button.textContent;
                button.textContent = 'Signing In...';
                button.disabled = true;
                
                // Redirect to dashboard after brief delay
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 500);
            } else {
                alert('Please enter both email and password');
            }
        });
    }
});

// Check if user is authenticated (optional check, doesn't redirect)
function isAuthenticated() {
    return localStorage.getItem('bekka_auth') === 'true';
}

// Update navigation based on auth status
function updateNavigation() {
    const authButton = document.querySelector('.logout-btn');
    if (authButton) {
        if (isAuthenticated()) {
            authButton.textContent = 'Sign Out';
            authButton.onclick = logout;
        } else {
            authButton.textContent = 'Sign In';
            authButton.onclick = () => window.location.href = 'index.html';
        }
    }
}

// Logout function
function logout() {
    localStorage.removeItem('bekka_auth');
    localStorage.removeItem('bekka_user_email');
    window.location.href = 'index.html';
}

// Initialize navigation on page load
document.addEventListener('DOMContentLoaded', function() {
    updateNavigation();
});