// Authentication JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Signup form
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Social buttons
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.classList.contains('google-btn') ? 'Google' : 'Facebook';
            showNotification(`${provider} authentication coming soon!`);
        });
    });
});

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;
    
    // Mock authentication
    if (email && password) {
        const user = {
            email: email,
            name: email.split('@')[0],
            loggedIn: true,
            loginDate: new Date().toISOString()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        if (rememberMe) {
            localStorage.setItem('rememberMe', 'true');
        }
        
        showNotification('Login successful!');
        setTimeout(() => {
            window.location.href = 'profile.html';
        }, 1500);
    }
}

function handleSignup(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('signup-firstname').value;
    const lastName = document.getElementById('signup-lastname').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    const termsAgree = document.getElementById('terms-agree').checked;
    
    // Validation
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!');
        return;
    }
    
    if (!termsAgree) {
        showNotification('Please agree to the terms and conditions');
        return;
    }
    
    // Mock user creation
    const user = {
        firstName: firstName,
        lastName: lastName,
        email: email,
        name: `${firstName} ${lastName}`,
        loggedIn: true,
        signupDate: new Date().toISOString()
    };
    
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    showNotification('Account created successfully!');
    setTimeout(() => {
        window.location.href = 'profile.html';
    }, 1500);
}

function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('rememberMe');
    showNotification('Logged out successfully');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

function isLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

function getCurrentUser() {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
}
