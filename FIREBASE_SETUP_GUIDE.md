# 🔥 Firebase Authentication Setup Guide for Stickerverse

This guide will help you integrate Firebase authentication with your static HTML website.

## 📋 Prerequisites

1. Create a Firebase project at https://console.firebase.google.com/
2. Enable Authentication and set up sign-in methods
3. Get your Firebase configuration object

## 🚀 Step-by-Step Setup

### Step 1: Firebase Project Setup

1. **Go to Firebase Console**: https://console.firebase.google.com/
2. **Create a new project** or select existing one
3. **Enable Authentication**:
   - Go to Authentication > Sign-in method
   - Enable "Email/Password" 
   - Enable "Google" (optional)
4. **Add a web app**:
   - Click "Add app" > Web
   - Register your app name: "Stickerverse"
   - Copy the Firebase config object

### Step 2: Update Firebase Configuration

Replace the placeholder values in `firebase-config.js` with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com", 
  projectId: "your-actual-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-actual-sender-id",
  appId: "your-actual-app-id"
};
```

### Step 3: Update HTML Pages

You need to add Firebase scripts and authentication integration to your HTML pages.

#### A. Add Firebase Scripts to `<head>` section

Add these scripts before the closing `</head>` tag in ALL pages:

```html
<!-- Firebase CDN Scripts -->
<script src="https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/8.10.1/firebase-auth.js"></script>

<!-- Your Firebase Configuration -->
<script src="firebase-config.js"></script>
<script src="auth-handler.js"></script>
```

#### B. Update Login Form

Find your login form and add these attributes:

```html
<!-- Mobile Login Form -->
<form class="space-y-3" data-auth-form="login">
  <div>
    <label for="email" class="block text-sm font-medium text-gray-300 mb-1">Email Address</label>
    <input type="email" id="email" name="email" class="..." required />
  </div>
  <div>
    <label for="password" class="block text-sm font-medium text-gray-300 mb-1">Password</label>
    <input type="password" id="password" name="password" class="..." required />
  </div>
  <button type="submit" class="...">Log In</button>
</form>

<!-- Desktop Login Form -->
<form class="space-y-4" data-auth-form="login">
  <div>
    <label for="email-desktop" class="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
    <input type="email" id="email-desktop" name="email" class="..." required />
  </div>
  <div>
    <label for="password-desktop" class="block text-sm font-medium text-gray-300 mb-2">Password</label>
    <input type="password" id="password-desktop" name="password" class="..." required />
  </div>
  <button type="submit" class="...">Log In</button>
</form>

<!-- Google Login Button -->
<button type="button" data-auth="google-login" class="...">
  <img src="https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg" alt="Google" />
  <span>Google</span>
</button>
```

#### C. Update Signup Form

Add these attributes to your signup form:

```html
<form class="space-y-4" data-auth-form="signup">
  <div>
    <label for="firstName">First Name</label>
    <input type="text" id="firstName" name="firstName" />
  </div>
  <div>
    <label for="lastName">Last Name</label>
    <input type="text" id="lastName" name="lastName" />
  </div>
  <div>
    <label for="email">Email Address</label>
    <input type="email" id="email" name="email" required />
  </div>
  <div>
    <label for="password">Password</label>
    <input type="password" id="password" name="password" required />
  </div>
  <div>
    <label for="confirmPassword">Confirm Password</label>
    <input type="password" id="confirmPassword" name="confirmPassword" required />
  </div>
  <button type="submit">Create Account</button>
</form>
```

#### D. Update Navigation

Add these attributes to your navigation buttons:

```html
<!-- Login Button -->
<a href="login.html" data-auth="login-btn">Log in</a>

<!-- Signup Button --> 
<a href="signup.html" data-auth="signup-btn">Signup</a>

<!-- User Display (hidden by default) -->
<span data-auth="user-display" style="display: none;">User Name</span>

<!-- Logout Button (hidden by default) -->
<button data-auth="logout-btn" style="display: none;">Logout</button>
```

### Step 4: Create User Dashboard

Create `account/dashboard.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - Stickerverse</title>
    
    <!-- Firebase Scripts -->
    <script src="https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js"></script>
    <script src="https://www.gstatic.com/firebasejs/8.10.1/firebase-auth.js"></script>
    <script src="../firebase-config.js"></script>
    <script src="../auth-handler.js"></script>
    
    <style>
        body { font-family: Inter, sans-serif; background: #030140; color: white; }
        .container { max-width: 800px; margin: 0 auto; padding: 20px; }
        .dashboard-card { background: rgba(255,255,255,0.1); padding: 20px; border-radius: 10px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Welcome to Your Dashboard</h1>
        <div class="dashboard-card">
            <h2>Account Info</h2>
            <p>Email: <span id="user-email">Loading...</span></p>
            <p>Name: <span id="user-name">Loading...</span></p>
        </div>
        <div class="dashboard-card">
            <h2>Your Orders</h2>
            <p>No orders yet. <a href="../index.html">Start shopping!</a></p>
        </div>
        <button data-auth="logout-btn">Logout</button>
    </div>
    
    <script>
        // Display user info when authenticated
        firebase.auth().onAuthStateChanged((user) => {
            if (user) {
                document.getElementById('user-email').textContent = user.email;
                document.getElementById('user-name').textContent = user.displayName || 'Not set';
            } else {
                window.location.href = '../login.html';
            }
        });
    </script>
</body>
</html>
```

### Step 5: Testing

1. **Start a local server** (required for Firebase to work):
   ```bash
   # Option 1: Python
   python -m http.server 8000
   
   # Option 2: Node.js
   npx serve .
   
   # Option 3: PHP
   php -S localhost:8000
   ```

2. **Test the authentication flow**:
   - Visit `http://localhost:8000/signup.html`
   - Create a new account
   - Check Firebase Console > Authentication > Users
   - Test login with the created account
   - Verify redirect to dashboard

### Step 6: Deployment Setup

For production deployment, add your domain to Firebase:

1. **Firebase Console** > Project Settings > General
2. **Add domain** under "Authorized domains"
3. Add your production domain (e.g., `stickerverse.com`)

## 🔧 Troubleshooting

### Common Issues:

**1. Firebase not defined**
- Ensure Firebase scripts load before your custom scripts
- Check browser console for script loading errors

**2. Authentication popup blocked**
- Google login popups may be blocked
- Use redirect method instead: `signInWithRedirect()`

**3. CORS errors in local development**
- Must use a local server (not file:// protocol)
- Use one of the server options mentioned above

**4. Users not persisting**
- Check Firebase configuration is correct
- Verify authentication domain matches your domain

### Console Commands for Testing:

```javascript
// Check if Firebase is loaded
console.log(firebase);

// Check current user
console.log(firebase.auth().currentUser);

// Check authentication state
firebase.auth().onAuthStateChanged(user => console.log('User:', user));
```

## 📚 Additional Features

### Password Reset

Add to `forgot-password.html`:

```javascript
// Add this to a password reset form
document.getElementById('reset-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    
    try {
        await firebase.auth().sendPasswordResetEmail(email);
        alert('Password reset email sent!');
    } catch (error) {
        alert('Error: ' + error.message);
    }
});
```

### User Profile Updates

```javascript
// Update user profile
const user = firebase.auth().currentUser;
await user.updateProfile({
    displayName: 'New Name',
    photoURL: 'https://example.com/photo.jpg'
});
```

## 🎯 Security Rules

In Firebase Console > Authentication > Settings:
- Enable "Email enumeration protection"
- Set appropriate password requirements
- Configure authorized domains

## ✅ Checklist

- [ ] Firebase project created
- [ ] Authentication enabled  
- [ ] Firebase config updated
- [ ] HTML pages updated with data attributes
- [ ] Scripts added to all pages
- [ ] Dashboard page created
- [ ] Local server running for testing
- [ ] Production domain authorized

---

**🔥 Your Stickerverse website is now ready for Firebase authentication!**

Users can register, login, and access their dashboard. The authentication state persists across page reloads and provides a seamless user experience. 