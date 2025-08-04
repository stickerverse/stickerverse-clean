# Azure Stripe Deployment Guide for Stickerverse

This guide walks you through deploying your Stripe payment processing backend to Azure, allowing you to securely process payments for your Stickerverse store.

## 📋 Prerequisites

Before you begin, ensure you have:

- An active Azure account
- Azure CLI installed (`brew install azure-cli`)
- Node.js 18+ installed (`brew install node`)
- A Stripe account with API keys
- Your Stickerverse website codebase

## 🔑 Stripe API Keys

You'll need these Stripe keys for deployment:

1. **Stripe Secret Key**: Found in the Stripe Dashboard > Developers > API keys
2. **Stripe Webhook Secret**: Created when setting up a webhook endpoint

⚠️ **NEVER** commit these keys to Git or expose them in frontend code!

## 🚀 Deployment Steps

### 1. One-Click Deployment (Recommended)

We've created a deployment script that handles everything automatically:

```bash
# Make the script executable
chmod +x deploy-stripe-to-azure.sh

# Run the deployment script
./deploy-stripe-to-azure.sh
```

The script will:

- Create necessary Azure resources
- Deploy your Stripe backend
- Configure environment variables securely
- Update your frontend code to use the new backend

### 2. Manual Deployment

If you prefer to deploy manually, follow these steps:

#### A. Prepare Your Backend Code

1. Create a new directory for your backend:

   ```bash
   mkdir stripe-backend
   cd stripe-backend
   ```

2. Copy your `stripe-backend-config.js` as `server.js`:

   ```bash
   cp ../stripe-backend-config.js server.js
   ```

3. Create a `package.json`:

   ```json
   {
     "name": "stickerverse-stripe-backend",
     "version": "1.0.0",
     "description": "Stripe payment processing backend for Stickerverse",
     "main": "server.js",
     "scripts": {
       "start": "node server.js"
     },
     "dependencies": {
       "stripe": "^14.0.0",
       "express": "^4.18.2",
       "cors": "^2.8.5",
       "dotenv": "^16.3.1"
     },
     "engines": {
       "node": ">=18.0.0"
     }
   }
   ```

4. Create a `.env` file:
   ```
   STRIPE_SECRET_KEY=sk_live_your_key_here
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
   PORT=8080
   ```

#### B. Deploy to Azure

1. Login to Azure:

   ```bash
   az login
   ```

2. Create a resource group:

   ```bash
   az group create --name stickerverse-rg --location eastus
   ```

3. Create an App Service plan:

   ```bash
   az appservice plan create --name stickerverse-plan --resource-group stickerverse-rg --sku B1 --is-linux
   ```

4. Create a Web App:

   ```bash
   az webapp create --name stickerverse-payments --resource-group stickerverse-rg --plan stickerverse-plan --runtime "NODE|18-lts"
   ```

5. Configure environment variables:

   ```bash
   az webapp config appsettings set --name stickerverse-payments --resource-group stickerverse-rg --settings STRIPE_SECRET_KEY="your_key_here" STRIPE_WEBHOOK_SECRET="your_webhook_secret_here" WEBSITE_NODE_DEFAULT_VERSION="~18" PORT="8080"
   ```

6. Deploy via Git:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"

   az webapp deployment source config-local-git --name stickerverse-payments --resource-group stickerverse-rg

   # Get the deployment URL
   DEPLOYMENT_URL=$(az webapp deployment source config-local-git --name stickerverse-payments --resource-group stickerverse-rg --query url -o tsv)

   git remote add azure $DEPLOYMENT_URL
   git push azure master
   ```

#### C. Update Frontend Code

Modify your `stripe-config.js` to use the Azure backend:

```javascript
async createCheckoutSession() {
  if (this.cart.items.length === 0) {
    this.showMessage('Your cart is empty', 'error');
    return;
  }

  try {
    // Prepare line items for the backend
    const items = this.cart.items.map(item => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image
    }));

    // Send to the backend
    const response = await fetch('https://your-app-name.azurewebsites.net/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items })
    });

    const result = await response.json();

    if (result.url) {
      // Redirect to Stripe Checkout
      window.location.href = result.url;
    } else {
      throw new Error('Failed to create checkout session');
    }
  } catch (error) {
    console.error('Checkout error:', error);
    this.showMessage('Checkout failed. Please try again.', 'error');
  }
}
```

## 🔄 Webhook Configuration

1. Get your Azure webhook URL:

   ```
   https://your-app-name.azurewebsites.net/stripe-webhook
   ```

2. Add this URL to Stripe Dashboard:
   - Go to Dashboard > Developers > Webhooks
   - Click "Add endpoint"
   - Enter your webhook URL
   - Select events: `checkout.session.completed`, `payment_intent.payment_failed`
   - Click "Add endpoint"
   - Copy the "Signing secret" and update your Azure environment variable

## 🔒 Security Best Practices

- ✅ **Environment Variables**: Store secrets as environment variables, never in code
- ✅ **HTTPS Only**: Azure App Service uses HTTPS by default
- ✅ **CORS Configuration**: Set appropriate CORS headers if needed:
  ```bash
  az webapp cors add --allowed-origins 'https://www.stickershuttle.com' --name your-app-name --resource-group your-resource-group
  ```
- ✅ **IP Restrictions**: Consider restricting access to your admin endpoints:
  ```bash
  az webapp config access-restriction add --name your-app-name --resource-group your-resource-group --rule-name 'Allow office' --action Allow --ip-address 'your-office-ip/32' --priority 100
  ```

## 📊 Monitoring & Logging

Azure provides powerful monitoring tools:

1. **Application Insights**: Enable in the Azure Portal for your App Service
2. **Log Streaming**: View logs in real-time:
   ```bash
   az webapp log tail --name your-app-name --resource-group your-resource-group
   ```
3. **Alerts**: Set up alerts for errors or high response times

## 🧪 Testing Your Integration

1. Make a test purchase on your development site
2. Check Stripe Dashboard > Payments to verify the test charge
3. Confirm webhooks are received properly (check logs)
4. Test refund process if applicable

## 🆘 Troubleshooting

### Common Issues

**CORS Errors**:

- Add your website origin to the allowed origins list:
  ```bash
  az webapp cors add --allowed-origins 'https://www.stickershuttle.com' --name your-app-name --resource-group your-resource-group
  ```

**Webhook Not Received**:

- Verify the webhook URL is correct
- Check Stripe Dashboard > Webhooks > Recent events
- Ensure your `STRIPE_WEBHOOK_SECRET` is correct

**Deployment Failures**:

- Check logs: `az webapp log tail --name your-app-name --resource-group your-resource-group`
- Verify Node.js version is 18+ (`WEBSITE_NODE_DEFAULT_VERSION` setting)

## 📈 Scaling Considerations

As your business grows:

1. **App Service Plan**: Consider upgrading from B1 to higher tiers
2. **Autoscaling**: Configure autoscaling in the Azure Portal
3. **Redis Cache**: Add Azure Redis Cache for session state if needed
4. **CDN**: Use Azure CDN for static assets

## 🏁 Going Live Checklist

Before accepting real payments:

- [ ] Switch from Stripe test mode to live mode
- [ ] Update all Stripe API keys to production keys
- [ ] Test end-to-end payment flow on production
- [ ] Set up monitoring and alerts
- [ ] Document recovery procedures
- [ ] Configure backup and restore options

## 📚 Additional Resources

- [Azure App Service Documentation](https://docs.microsoft.com/en-us/azure/app-service/)
- [Stripe API Reference](https://stripe.com/docs/api)
- [Stripe Webhooks Guide](https://stripe.com/docs/webhooks)
- [Azure CLI Reference](https://docs.microsoft.com/en-us/cli/azure/)

---

**Remember**: Always keep your Stripe Secret Key secure and never expose it in your frontend code or source control.
