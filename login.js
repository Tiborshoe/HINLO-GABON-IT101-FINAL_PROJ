
class AuthSystem {
    constructor() {
        this.container = document.getElementById('container');
        this.registerBtn = document.getElementById('register');
        this.loginBtn = document.getElementById('login');
        
        // Get form elements
        this.loginForm = document.querySelector('.sign-in form');
        this.registerForm = document.querySelector('.sign-up form');
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        // Only check existing session if user specifically wants to stay logged in
        // Remove auto-redirect from login page
    }
    
    setupEventListeners() {
        // Toggle between login and register forms
        this.registerBtn?.addEventListener('click', () => {
            this.container.classList.add("active");
        });

        this.loginBtn?.addEventListener('click', () => {
            this.container.classList.remove("active");
        });
        
        // Handle login form submission
        this.loginForm?.addEventListener('submit', (e) => this.handleLogin(e));
        
        // Handle register form submission  
        this.registerForm?.addEventListener('submit', (e) => this.handleRegister(e));
        
        // Add real-time validation
        this.addFormValidation();
        
        // Add logout functionality if user wants to logout
        this.addLogoutCheck();
    }
    
    addLogoutCheck() {
        // Check if user came here to logout
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('logout') === 'true') {
            localStorage.removeItem('currentUser');
            this.showNotification('You have been logged out successfully', 'success');
            // Clean URL
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }
    
    handleLogin(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
        const password = formData.get('password') || e.target.querySelector('input[type="password"]').value;
        
        if (this.validateLogin(email, password)) {
            this.performLogin(email, password);
        }
    }
    
    handleRegister(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
        const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
        const password = formData.get('password') || e.target.querySelector('input[type="password"]').value;
        
        if (this.validateRegister(name, email, password)) {
            this.performRegister(name, email, password);
        }
    }
    
    validateLogin(email, password) {
        let isValid = true;
        
        // Clear previous errors
        this.clearErrors();
        
        // Validate email
        if (!email) {
            this.showError('email', 'Email is required');
            isValid = false;
        } else if (!this.isValidEmail(email)) {
            this.showError('email', 'Please enter a valid email');
            isValid = false;
        }
        
        // Validate password
        if (!password) {
            this.showError('password', 'Password is required');
            isValid = false;
        } else if (password.length < 6) {
            this.showError('password', 'Password must be at least 6 characters');
            isValid = false;
        }
        
        return isValid;
    }
    
    validateRegister(name, email, password) {
        let isValid = true;
        
        // Clear previous errors
        this.clearErrors();
        
        // Validate name
        if (!name || name.trim().length < 2) {
            this.showError('name', 'Name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate email
        if (!email) {
            this.showError('email', 'Email is required');
            isValid = false;
        } else if (!this.isValidEmail(email)) {
            this.showError('email', 'Please enter a valid email');
            isValid = false;
        }
        
        // Validate password
        if (!password) {
            this.showError('password', 'Password is required');
            isValid = false;
        } else if (password.length < 6) {
            this.showError('password', 'Password must be at least 6 characters');
            isValid = false;
        }
        
        // Check if user already exists
        if (this.userExists(email)) {
            this.showError('email', 'User with this email already exists');
            isValid = false;
        }
        
        return isValid;
    }
    
    performLogin(email, password) {
        // Show loading state
        this.showLoading(true);
        
        // Simulate API call delay
        setTimeout(() => {
            const users = this.getUsers();
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                // Login successful
                this.loginSuccess(user);
            } else {
                // Login failed
                this.loginFailed();
            }
            
            this.showLoading(false);
        }, 1500);
    }
    
    performRegister(name, email, password) {
        // Show loading state
        this.showLoading(true);
        
        // Simulate API call delay
        setTimeout(() => {
            const users = this.getUsers();
            const newUser = {
                id: Date.now(),
                name: name,
                email: email,
                password: password, // In real app, this should be hashed
                createdAt: new Date().toISOString()
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            this.registerSuccess(newUser);
            this.showLoading(false);
        }, 1500);
    }
    
    loginSuccess(user) {
        // Store user session
        localStorage.setItem('currentUser', JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email,
            loginTime: new Date().toISOString(),
            isLoggedIn: true
        }));
        
        // Show success message
        this.showNotification('Login successful! Redirecting...', 'success');
        
        // Check if there was a redirect URL stored
        const redirectUrl = localStorage.getItem('redirectAfterLogin') || 'home.html';
        localStorage.removeItem('redirectAfterLogin'); // Clean up
        
        // Redirect to main page after short delay
        setTimeout(() => {
            window.location.href = redirectUrl;
        }, 1500);
    }
    
    loginFailed() {
        this.showNotification('Invalid email or password. Please try again.', 'error');
        
        // Demo credentials hint - show in notification instead of field errors
        setTimeout(() => {
            this.showNotification('Demo credentials: demo@example.com / demo123', 'info');
        }, 2000);
    }
    
    registerSuccess(user) {
        this.showNotification('Registration successful! You can now sign in.', 'success');
        
        // Switch to login form
        setTimeout(() => {
            this.container.classList.remove("active");
            
            // Pre-fill login form
            const loginEmail = this.loginForm?.querySelector('input[type="email"]');
            if (loginEmail) loginEmail.value = user.email;
        }, 1500);
    }
    
    getUsers() {
        const users = localStorage.getItem('users');
        if (!users) {
            // Initialize with demo user
            const demoUsers = [{
                id: 1,
                name: 'Demo User',
                email: 'demo@example.com',
                password: 'demo123',
                createdAt: new Date().toISOString()
            }];
            localStorage.setItem('users', JSON.stringify(demoUsers));
            return demoUsers;
        }
        return JSON.parse(users);
    }
    
    userExists(email) {
        const users = this.getUsers();
        return users.some(user => user.email === email);
    }
    
    // REMOVED: checkExistingSession() function that was causing auto-login
    
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    showError(field, message) {
        // Find the input field
        let input;
        if (field === 'name') {
            input = document.querySelector('input[type="text"]');
        } else if (field === 'email') {
            const activeForm = this.container.classList.contains('active') ? 
                this.registerForm : this.loginForm;
            input = activeForm?.querySelector('input[type="email"]');
        } else if (field === 'password') {
            const activeForm = this.container.classList.contains('active') ? 
                this.registerForm : this.loginForm;
            input = activeForm?.querySelector('input[type="password"]');
        }
        
        if (input) {
            input.style.borderColor = '#ff4757';
            
            // Remove existing error message
            const existingError = input.parentNode.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }
            
            // Add error message
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = message;
            errorDiv.style.cssText = `
                color: #ff4757;
                font-size: 12px;
                margin-top: 5px;
                margin-bottom: 10px;
            `;
            
            input.parentNode.insertBefore(errorDiv, input.nextSibling);
        }
    }
    
    clearErrors() {
        // Remove all error messages and reset input borders
        document.querySelectorAll('.error-message').forEach(error => error.remove());
        document.querySelectorAll('input').forEach(input => {
            input.style.borderColor = '';
        });
    }
    
    showLoading(show) {
        const activeForm = this.container.classList.contains('active') ? 
            this.registerForm : this.loginForm;
        const submitBtn = activeForm?.querySelector('button[type="submit"]');
        
        if (submitBtn) {
            if (show) {
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
                submitBtn.disabled = true;
            } else {
                submitBtn.innerHTML = this.container.classList.contains('active') ? 
                    'Sign Up' : 'Sign In';
                submitBtn.disabled = false;
            }
        }
    }
    
    showNotification(message, type = 'success') {
        // Create notification if it doesn't exist
        let notification = document.getElementById('auth-notification');
        if (!notification) {
            notification = document.createElement('div');
            notification.id = 'auth-notification';
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 25px;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 10000;
                transform: translateX(400px);
                transition: transform 0.3s ease;
                box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                max-width: 300px;
            `;
            document.body.appendChild(notification);
        }
        
        // Set notification style based on type
        let backgroundColor;
        let icon;
        
        switch(type) {
            case 'success':
                backgroundColor = '#2ed573';
                icon = 'check-circle';
                break;
            case 'error':
                backgroundColor = '#ff4757';
                icon = 'exclamation-circle';
                break;
            case 'info':
                backgroundColor = '#3742fa';
                icon = 'info-circle';
                break;
            default:
                backgroundColor = '#2ed573';
                icon = 'check-circle';
        }
        
        notification.style.backgroundColor = backgroundColor;
        notification.innerHTML = `
            <i class="fas fa-${icon}"></i>
            ${message}
        `;
        
        // Show notification
        notification.style.transform = 'translateX(0)';
        
        // Hide notification after 4 seconds (longer for info messages)
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
        }, type === 'info' ? 5000 : 3000);
    }
    
    addFormValidation() {
        // Add real-time validation
        document.querySelectorAll('input').forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                // Clear error on input
                if (input.style.borderColor === 'rgb(255, 71, 87)') {
                    input.style.borderColor = '';
                    const error = input.parentNode.querySelector('.error-message');
                    if (error) error.remove();
                }
            });
            
            // Add Enter key support for better UX
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const form = input.closest('form');
                    if (form) {
                        const submitBtn = form.querySelector('button[type="submit"]');
                        if (submitBtn && !submitBtn.disabled) {
                            submitBtn.click();
                        }
                    }
                }
            });
        });
    }
    
    validateField(input) {
        const value = input.value.trim();
        const type = input.type;
        
        if (type === 'email' && value) {
            if (!this.isValidEmail(value)) {
                this.showFieldError(input, 'Please enter a valid email');
            }
        } else if (type === 'password' && value) {
            if (value.length < 6) {
                this.showFieldError(input, 'Password must be at least 6 characters');
            }
        } else if (type === 'text' && value) {
            if (value.length < 2) {
                this.showFieldError(input, 'Name must be at least 2 characters');
            }
        }
    }
    
    showFieldError(input, message) {
        input.style.borderColor = '#ff4757';
        
        // Remove existing error
        const existingError = input.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add new error
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #ff4757;
            font-size: 12px;
            margin-top: 5px;
        `;
        
        input.parentNode.insertBefore(errorDiv, input.nextSibling);
    }
}

// Initialize the authentication system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AuthSystem();
});

// Add utility function to logout (can be called from index.html)
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = './index.html?logout=true';
}

// Add utility function to get current user (can be used in index.html)
function getCurrentUser() {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
}

// Add utility function to check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}