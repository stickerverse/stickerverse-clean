# Thestickerverse Complete Deployment Guide

This comprehensive guide covers the complete deployment process for thestickerverse.com, including both Stripe payment processing and Firebase hosting.

## Overview

The Thestickerverse website uses:

1. Firebase for hosting and authentication
2. Stripe for payment processing

## Part 1: Firebase Authentication and Hosting

### Deployment Options

#### Option 1: Firebase Console Deployment (Recommended)

For the most reliable deployment method that bypasses CLI issues:

1. **Prepare your deployment package**:

   ```bash
   # Make the script executable
   chmod +x prepare-for-firebase-console.sh

   # Run the preparation script
   ./prepare-for-firebase-console.sh
   ```

2. **Upload to Firebase Console**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select your project
   - Navigate to "Hosting" in the left menu
   - Click "Get started" or "Add another site"
   - Enter "thestickerverse" as your site name
   - In the next screen, choose "Upload files"
   - Drag and drop the generated `thestickerverse-deploy.zip` file
   - Click "Deploy" and wait for the process to complete

#### Option 2: CLI Deployment (If CLI is working correctly)

If you prefer command-line deployment and have fixed any CLI issues:

1. **Run the deployment script**:

   ```bash
   # Make the script executable
   chmod +x deploy-to-firebase.sh

   # Run the deployment script
   ./deploy-to-firebase.sh
   ```

### Firebase Authentication Setup

After deployment, configure Firebase Authentication:

1. Go to Firebase Console > Authentication > Sign-in method
2. Enable Email/Password authentication
3. Scroll down to "Authorized domains"
4. Add:
   - thestickerverse.com
   - thestickerverse.web.app
   - thestickerverse.firebaseapp.com
   - localhost (for testing)

## Part 2: Stripe Payment Processing

### Option 1: Deploy Stripe Backend to Azure (Recommended for Production)

For a secure, scalable production environment:

1. **Prepare for deployment**:

   ```bash
   # Make the script executable
   chmod +x deploy-stripe-to-azure.sh

   # Run the deployment script
   ./deploy-stripe-to-azure.sh
   ```

2. **Follow the guided process** to:
   - Create an Azure account (if needed)
   - Set up an Azure Function App
   - Deploy the Stripe backend
   - Configure environment variables
   - Connect your frontend to the Azure backend

For detailed instructions, see [AZURE_STRIPE_DEPLOYMENT_GUIDE.md](./AZURE_STRIPE_DEPLOYMENT_GUIDE.md)

### Option 2: Use Stripe Checkout Redirect (Simpler Setup)

For a quicker setup without a custom backend:

1. **Update stripe-config.js** to use Stripe Checkout redirect:

   ```javascript
   // Update the configuration to use redirect mode
   const stripeConfig = {
     publishableKey: "your_publishable_key",
     mode: "redirect",
     successUrl: "https://thestickerverse.com/checkout-success.html",
     cancelUrl: "https://thestickerverse.com/cart.html",
   };
   ```

2. **Update the checkout button in cart.html** to use redirect mode:
   ```javascript
   document
     .getElementById("checkout-button")
     .addEventListener("click", async () => {
       const stripe = Stripe(stripeConfig.publishableKey);

       const response = await fetch(
         "https://api.stripe.com/v1/checkout/sessions",
         {
           method: "POST",
           headers: {
             "Content-Type": "application/json",
           },
           body: JSON.stringify({
             payment_method_types: ["card"],
             line_items: cartItems.map((item) => ({
               price_data: {
                 currency: "usd",
                 product_data: {
                   name: item.name,
                 },
                 unit_amount: item.price * 100,
               },
               quantity: item.quantity,
             })),
             mode: "payment",
             success_url: stripeConfig.successUrl,
             cancel_url: stripeConfig.cancelUrl,
           }),
         }
       );

       const session = await response.json();
       await stripe.redirectToCheckout({
         sessionId: session.id,
       });
     });
   ```

## Part 3: Custom Domain Setup

To use your custom domain (thestickerverse.com):

1. **Set up Firebase Hosting custom domain**:

   - Go to Firebase Console > Hosting
   - Click "Add custom domain"
   - Enter "thestickerverse.com"
   - Follow the verification steps
   - Add the DNS records provided by Firebase to your domain registrar
   - Wait for DNS propagation (24-48 hours)

2. **Update Stripe configuration** with your custom domain:
   - In `stripe-config.js`, update success and cancel URLs to use your custom domain
   - If using Azure backend, update the CORS settings to allow your custom domain

## Part 4: Deployment Verification

After deployment, verify everything is working:

1. **Verify Firebase Authentication**:

   - Test signup and login functionality
   - Check that user sessions persist across page loads

2. **Verify Stripe Integration**:

   - Add items to cart
   - Proceed to checkout
   - Complete a test payment (use Stripe test card numbers)
   - Verify successful redirect to checkout-success.html

3. **Check Mobile Compatibility**:
   - Test the site on various mobile devices
   - Ensure responsive design works as expected

## Troubleshooting

### Firebase Issues

- **Login/Authentication failures**: Check authorized domains in Firebase Console
- **Deployment failures**: Use the Firebase Console method instead of CLI
- **Missing files after deployment**: Check firebase.json ignore patterns

### Stripe Issues

- **Payment failures**: Verify you're using test card numbers in test mode
- **CORS errors**: Check Azure Function CORS settings or Stripe webhook configurations
- **Redirect issues**: Ensure success and cancel URLs are correctly configured

## Security Best Practices

- **Keep API keys secure**: Never expose your Stripe secret key in client-side code
- **Use environment variables**: Store sensitive information in environment variables
- **Enable HTTPS**: Always use HTTPS for payment processing
- **Implement proper validation**: Validate all user inputs on the server side

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Stripe Documentation](https://stripe.com/docs)
- [Azure Functions Documentation](https://docs.microsoft.com/en-us/azure/azure-functions/)

---

For any questions or issues, refer to the detailed guides:

- [FIREBASE_DEPLOYMENT_GUIDE.md](./FIREBASE_DEPLOYMENT_GUIDE.md)
- [AZURE_STRIPE_DEPLOYMENT_GUIDE.md](./AZURE_STRIPE_DEPLOYMENT_GUIDE.md)
- [STRIPE_INTEGRATION_GUIDE.md](./STRIPE_INTEGRATION_GUIDE.md)
- [STRIPE_SECURITY_GUIDE.md](./STRIPE_SECURITY_GUIDE.md)
