/* global firebase, StickerverseAuth */

// Authentication Handler for Stickerverse
// This file handles all authentication-related functionality

class StickerverseAuthHandler {
  constructor() {
    this.init();
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setupEventListeners());
    } else {
      this.setupEventListeners();
    }
  }

  setupEventListeners() {
    // Login form handlers
    const loginForms = document.querySelectorAll('[data-auth-form="login"]');
    loginForms.forEach(form => {
      form.addEventListener('submit', (e) => this.handleLogin(e));
    });

    // Signup form handlers
    const signupForms = document.querySelectorAll('[data-auth-form="signup"]');
    signupForms.forEach(form => {
      form.addEventListener('submit', (e) => this.handleSignup(e));
    });

    // Google login handlers
    const googleButtons = document.querySelectorAll('[data-auth="google-login"]');
    googleButtons.forEach(button => {
      button.addEventListener('click', (e) => this.handleGoogleLogin(e));
    });

    // Logout handlers
    const logoutButtons = document.querySelectorAll('[data-auth="logout-btn"]');
    logoutButtons.forEach(button => {
      button.addEventListener('click', (e) => this.handleLogout(e));
    });
  }

  async handleLogin(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Logging in...';
    submitButton.disabled = true;

    try {
      const userCredential = await firebase.auth().signInWithEmailAndPassword(email, password);
      const user = userCredential.user;
      
      console.log('Login successful:', user.email);
      this.showMessage('Login successful! Welcome back.', 'success');
      
      // Redirect after successful login
      setTimeout(() => {
        window.location.href = 'account/dashboard.html';
      }, 1000);
      
    } catch (error) {
      console.error('Login error:', error);
      this.showMessage(this.getErrorMessage(error), 'error');
    } finally {
      // Reset button state
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }
  }

  async handleSignup(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');

    // Validate passwords match
    if (password !== confirmPassword) {
      this.showMessage('Passwords do not match.', 'error');
      return;
    }

    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Creating account...';
    submitButton.disabled = true;

    try {
      const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
      const user = userCredential.user;

      // Update user profile with name
      if (firstName || lastName) {
        await user.updateProfile({
          displayName: `${firstName} ${lastName}`.trim()
        });
      }

      console.log('Signup successful:', user.email);
      this.showMessage('Account created successfully! Welcome to Stickerverse.', 'success');
      
      // Redirect after successful signup
      setTimeout(() => {
        window.location.href = 'account/dashboard.html';
      }, 1000);
      
    } catch (error) {
      console.error('Signup error:', error);
      this.showMessage(this.getErrorMessage(error), 'error');
    } finally {
      // Reset button state
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }
  }

  async handleGoogleLogin(event) {
    event.preventDefault();
    
    const button = event.target.closest('button');
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="spinner"></span> Connecting...';
    button.disabled = true;

    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      const result = await firebase.auth().signInWithPopup(provider);
      const user = result.user;
      
      console.log('Google login successful:', user.email);
      this.showMessage('Login successful! Welcome to Stickerverse.', 'success');
      
      // Redirect after successful login
      setTimeout(() => {
        window.location.href = 'account/dashboard.html';
      }, 1000);
      
    } catch (error) {
      console.error('Google login error:', error);
      this.showMessage(this.getErrorMessage(error), 'error');
    } finally {
      // Reset button state
      button.innerHTML = originalText;
      button.disabled = false;
    }
  }

  async handleLogout(event) {
    event.preventDefault();
    
    try {
      await firebase.auth().signOut();
      console.log('Logout successful');
      this.showMessage('Logged out successfully.', 'success');
      
      // Redirect to home page
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1000);
      
    } catch (error) {
      console.error('Logout error:', error);
      this.showMessage('Error logging out. Please try again.', 'error');
    }
  }

  getErrorMessage(error) {
    switch (error.code) {
      case 'auth/user-not-found':
        return 'No account found with this email address.';
      case 'auth/wrong-password':
        return 'Incorrect password. Please try again.';
      case 'auth/email-already-in-use':
        return 'An account with this email already exists.';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters long.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please try again later.';
      case 'auth/popup-closed-by-user':
        return 'Login cancelled. Please try again.';
      default:
        return 'An error occurred. Please try again.';
    }
  }

  showMessage(message, type = 'info') {
    // Remove any existing messages
    const existingMessages = document.querySelectorAll('.auth-message');
    existingMessages.forEach(msg => msg.remove());

    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `auth-message auth-message-${type}`;
    messageDiv.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      padding: 12px 24px;
      border-radius: 8px;
      font-weight: 500;
      z-index: 10000;
      max-width: 300px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      transition: all 0.3s ease;
    `;

    if (type === 'success') {
      messageDiv.style.backgroundColor = '#10b981';
      messageDiv.style.color = 'white';
    } else if (type === 'error') {
      messageDiv.style.backgroundColor = '#ef4444';
      messageDiv.style.color = 'white';
    } else {
      messageDiv.style.backgroundColor = '#3b82f6';
      messageDiv.style.color = 'white';
    }

    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
      if (messageDiv.parentNode) {
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateX(100%)';
        setTimeout(() => messageDiv.remove(), 300);
      }
    }, 5000);
  }

  // Check if user needs to be redirected from protected pages
  checkAuthRequired() {
    const protectedPages = ['account/dashboard', 'account/', 'checkout'];
    const currentPath = window.location.pathname;
    
    const isProtectedPage = protectedPages.some(page => currentPath.includes(page));
    
    if (isProtectedPage && !StickerverseAuth.isLoggedIn()) {
      window.location.href = '/login.html';
    }
  }

  // Redirect logged-in users away from auth pages
  checkAuthRedirect() {
    const authPages = ['login.html', 'signup.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (authPages.includes(currentPage) && StickerverseAuth.isLoggedIn()) {
      window.location.href = '/account/dashboard.html';
    }
  }
}

// Add loading spinner CSS
const spinnerCSS = `
  .spinner {
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 2px solid rgba(255,255,255,0.3);
    border-radius: 50%;
    border-top-color: #fff;
    animation: spin 1s ease-in-out infinite;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

// Inject spinner CSS
const style = document.createElement('style');
style.textContent = spinnerCSS;
document.head.appendChild(style);

// Initialize authentication handler when Firebase is ready
if (typeof firebase !== 'undefined') {
  new StickerverseAuthHandler();
} else {
  // Wait for Firebase to load
  window.addEventListener('load', () => {
    new StickerverseAuthHandler();
  });
}

console.log('🚀 Stickerverse Authentication Handler loaded'); 