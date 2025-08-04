# Firebase Deployment Guide for thestickerverse.com

This guide walks you through deploying your Stickerverse website to Firebase Hosting, providing a fast, secure, and reliable hosting solution.

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js and npm installed on your computer
- A Firebase account (can use your Google account)
- Your thestickerverse.com website files ready for deployment

## 🔑 Firebase Setup

1. **Create a Firebase Project** (if you haven't already):

   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add project"
   - Enter "thestickerverse" as your project name
   - Follow the setup steps (enable Google Analytics if desired)

2. **Install Firebase CLI** (if not already installed):

   ```bash
   npm install -g firebase-tools
   ```

3. **Login to Firebase**:
   ```bash
   firebase login
   ```

## 🚀 Deployment Options

### Option 1: Firebase Console Deployment (Most Reliable)

We've created a preparation script that packages your files for easy upload to Firebase Console:

```bash
# Make the script executable
chmod +x prepare-for-firebase-console.sh

# Run the preparation script
./prepare-for-firebase-console.sh
```

The script will:

- Run branding updates to ensure all references use thestickerverse.com
- Create a clean deployment directory with only necessary files
- Generate a zip file ready for upload to Firebase Console
- Provide step-by-step instructions for uploading to Firebase Console

This method bypasses any issues with local Firebase CLI installation and permissions.

### Option 2: One-Click CLI Deployment

If you prefer using the command line and have Firebase CLI properly installed:

```bash
# Make the script executable
chmod +x deploy-to-firebase.sh

# Run the deployment script
./deploy-to-firebase.sh
```

The script will:

- Verify Firebase CLI is installed
- Ensure you're logged in to Firebase
- Create necessary Firebase configuration files if needed
- Check for any remaining "stickershuttle.com" references
- Deploy your website to Firebase Hosting

### Option 2: Manual Deployment

If you prefer to deploy manually, follow these steps:

1. **Initialize Firebase** (if not already initialized):

   ```bash
   firebase init hosting
   ```

   When prompted:

   - Select your Firebase project
   - Specify "." as your public directory
   - Configure as a single-page app: Yes
   - Set up automatic builds and deploys: No

2. **Edit firebase.json** to include proper configuration:

   ```json
   {
     "hosting": {
       "public": ".",
       "ignore": [
         "firebase.json",
         "**/.*",
         "**/node_modules/**",
         "**/*.md",
         "**/*.sh",
         "**/package*.json",
         "server.js",
         "stripe-backend-config.js"
       ],
       "rewrites": [
         {
           "source": "**",
           "destination": "/index.html"
         }
       ],
       "headers": [
         {
           "source": "**/*.@(js|html|css|json|svg|png|jpg|jpeg|gif|webp)",
           "headers": [
             {
               "key": "Cache-Control",
               "value": "max-age=86400"
             }
           ]
         }
       ]
     }
   }
   ```

3. **Deploy to Firebase**:
   ```bash
   firebase deploy --only hosting
   ```

## 🌐 Custom Domain Setup

After deployment, you'll want to connect your thestickerverse.com domain:

1. **Go to Firebase Console**:

   - Select your project
   - Navigate to Hosting
   - Click "Add custom domain"

2. **Add Your Domain**:

   - Enter "thestickerverse.com"
   - Click "Continue"

3. **Verify Domain Ownership**:
   - Follow the verification steps (typically adding a TXT record to your DNS)
4. **Add DNS Records**:

   - Add the A and AAAA records provided by Firebase to your domain's DNS settings
   - These point your domain to Firebase's servers

5. **Wait for DNS Propagation**:
   - Changes can take up to 24-48 hours to propagate globally
   - Firebase will show a green checkmark once verified

## 🔄 Continuous Deployment

For automatic deployments from GitHub:

1. **Connect Your Repository**:

   - In Firebase Console, go to Hosting
   - Click "Set up GitHub workflow"
   - Select your repository
   - Follow the instructions to set up GitHub Actions

2. **Push Changes to Deploy**:
   - Once set up, any push to your main branch will automatically deploy to Firebase

## 🔒 Security Best Practices

- ✅ **Environment Variables**: Store secrets in Firebase Environment Variables
- ✅ **Firebase Rules**: Configure proper Firebase Security Rules for Authentication
- ✅ **HTTPS**: Firebase Hosting provides HTTPS by default
- ✅ **Content Security Policy**: Consider adding CSP headers in firebase.json

## 📊 Monitoring & Analytics

Firebase provides excellent monitoring tools:

1. **Firebase Analytics**:

   - Enable in Firebase Console
   - Add tracking code to your site

2. **Performance Monitoring**:

   - Track load times and performance metrics
   - Identify bottlenecks

3. **Crash Reporting**:
   - Monitor JavaScript errors
   - Get alerts for critical issues

## 🧪 Testing Your Deployment

After deployment:

1. Visit your site at the Firebase Hosting URL (e.g., https://thestickerverse.web.app)
2. Test all major functionality (account creation, login, navigation)
3. Verify Stripe integration works correctly
4. Test on multiple devices and browsers

## 🆘 Troubleshooting

### Common Issues

**Deployment Fails**:

- Check for errors in your HTML/JavaScript
- Verify you have the correct Firebase project selected
- Make sure your firebase.json configuration is valid

**Custom Domain Not Working**:

- Verify DNS records are correct
- Check domain verification status in Firebase Console
- Wait for DNS propagation (up to 48 hours)

**Firebase Authentication Issues**:

- Make sure your domain is added to authorized domains in Firebase Auth settings
- Check for CORS issues in browser console

## 📈 Scaling Considerations

Firebase Hosting automatically scales to handle traffic spikes. However:

1. **Firebase Free Plan Limits**:

   - 10GB storage
   - 360MB/day data transfer
   - Consider upgrading for high-traffic sites

2. **Function Execution Limits**:
   - If using Cloud Functions, be aware of execution limits
   - Upgrade to Blaze plan for production use

## 🏁 Going Live Checklist

Before announcing your site:

- [ ] Test all core functionality
- [ ] Verify all links are working
- [ ] Confirm custom domain is properly configured
- [ ] Set up Google Search Console and submit sitemap
- [ ] Enable Firebase Analytics
- [ ] Test payment processing with Stripe
- [ ] Configure Firebase Authentication settings
- [ ] Set up appropriate security rules

## 📚 Additional Resources

- [Firebase Hosting Documentation](https://firebase.google.com/docs/hosting)
- [Firebase Authentication Guide](https://firebase.google.com/docs/auth)
- [Firebase Security Rules](https://firebase.google.com/docs/rules)
- [Custom Domain Setup](https://firebase.google.com/docs/hosting/custom-domain)

---

**Remember**: Always keep your Firebase secrets and API keys secure, and never expose them in your client-side code.
