#!/bin/bash

# Stickerverse - Stripe to Azure Deployment Script
# This script deploys a Node.js server for Stripe payment processing to Azure

echo "🚀 Starting Stripe Backend Deployment to Azure"
echo "==============================================="

# Check if Azure CLI is installed
if ! command -v az &> /dev/null; then
    echo "❌ Azure CLI not found. Please install it first:"
    echo "   brew update && brew install azure-cli"
    exit 1
fi

# Check if logged in to Azure
echo "🔑 Checking Azure login status..."
az account show &> /dev/null
if [ $? -ne 0 ]; then
    echo "🔐 Please login to your Azure account:"
    az login
fi

# Ask for deployment details
read -p "Enter your Stripe secret key (sk_live_xxx): " STRIPE_SECRET_KEY
read -p "Enter your Stripe webhook secret (whsec_xxx): " STRIPE_WEBHOOK_SECRET
read -p "Enter a name for your Azure App Service (e.g., stickerverse-payments): " APP_NAME
read -p "Enter your Azure resource group name (e.g., stickerverse-rg): " RESOURCE_GROUP
read -p "Enter Azure region (e.g., eastus): " LOCATION

# Create temporary deployment directory
echo "📁 Creating deployment directory..."
DEPLOY_DIR="./stripe-azure-deploy"
mkdir -p $DEPLOY_DIR

# Create server.js based on stripe-backend-config.js
echo "📝 Creating server files..."
cp stripe-backend-config.js $DEPLOY_DIR/server.js

# Create package.json
cat > $DEPLOY_DIR/package.json << EOF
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
    "dotenv": "^16.3.1",
    "body-parser": "^1.20.2"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
EOF

# Create .env file
cat > $DEPLOY_DIR/.env << EOF
STRIPE_SECRET_KEY=$STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET=$STRIPE_WEBHOOK_SECRET
PORT=8080
EOF

# Create .gitignore
cat > $DEPLOY_DIR/.gitignore << EOF
.env
node_modules/
npm-debug.log
.DS_Store
EOF

# Create web.config for Azure App Service
cat > $DEPLOY_DIR/web.config << EOF
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <system.webServer>
    <handlers>
      <add name="iisnode" path="server.js" verb="*" modules="iisnode" />
    </handlers>
    <rewrite>
      <rules>
        <rule name="myapp">
          <match url="/*" />
          <action type="Rewrite" url="server.js" />
        </rule>
      </rules>
    </rewrite>
    <security>
      <requestFiltering>
        <hiddenSegments>
          <add segment=".env" />
        </hiddenSegments>
      </requestFiltering>
    </security>
  </system.webServer>
</configuration>
EOF

# Navigate to deployment directory
cd $DEPLOY_DIR

# Create resource group if it doesn't exist
echo "☁️ Creating Azure resource group if it doesn't exist..."
az group create --name $RESOURCE_GROUP --location $LOCATION

# Create App Service plan
echo "📊 Creating App Service plan..."
PLAN_NAME="${APP_NAME}-plan"
az appservice plan create --name $PLAN_NAME --resource-group $RESOURCE_GROUP --sku B1 --is-linux

# Create Web App
echo "🌐 Creating Web App..."
az webapp create --name $APP_NAME --resource-group $RESOURCE_GROUP --plan $PLAN_NAME --runtime "NODE|18-lts"

# Set environment variables
echo "🔧 Setting environment variables..."
az webapp config appsettings set --name $APP_NAME --resource-group $RESOURCE_GROUP --settings STRIPE_SECRET_KEY="$STRIPE_SECRET_KEY" STRIPE_WEBHOOK_SECRET="$STRIPE_WEBHOOK_SECRET" WEBSITE_NODE_DEFAULT_VERSION="~18" PORT="8080"

# Initialize Git repository
echo "🔄 Initializing Git repository..."
git init
git add .
git commit -m "Initial commit for Stripe backend"

# Deploy to Azure
echo "🚀 Deploying to Azure..."
az webapp deployment source config-local-git --name $APP_NAME --resource-group $RESOURCE_GROUP
DEPLOYMENT_URL=$(az webapp deployment source config-local-git --name $APP_NAME --resource-group $RESOURCE_GROUP --query url -o tsv)

# Add Azure remote to Git
git remote add azure $DEPLOYMENT_URL

# Deploy using Git
echo "📤 Pushing to Azure... (You may be prompted for credentials)"
git push azure master

# Clean up
cd ..
echo "🧹 Cleaning up temporary files..."
rm -rf $DEPLOY_DIR

# Get the app URL
APP_URL=$(az webapp show --name $APP_NAME --resource-group $RESOURCE_GROUP --query defaultHostName -o tsv)

# Create client-side configuration update
echo "🔗 Updating Stripe client configuration..."
cat > update-stripe-frontend.js << EOF
// This script updates the frontend Stripe configuration to use the Azure backend
const fs = require('fs');
const path = require('path');

const stripeConfigPath = path.join(__dirname, 'stripe-config.js');
const stripeConfig = fs.readFileSync(stripeConfigPath, 'utf8');

// Replace the demo checkout with the real Azure backend checkout
const updatedConfig = stripeConfig.replace(
  /async createCheckoutSession\(\) {[\s\S]*?this\.handleCheckoutSuccess\(\);[\s\S]*?}/m,
  \`async createCheckoutSession() {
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
        const response = await fetch('https://${APP_URL}/create-checkout-session', {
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
}\`
);

fs.writeFileSync(stripeConfigPath, updatedConfig);
console.log('✅ Frontend Stripe configuration updated to use Azure backend');
EOF

# Execute the update script
echo "🔄 Running update script for frontend configuration..."
node update-stripe-frontend.js

echo ""
echo "✅ Deployment Complete!"
echo "======================="
echo "Your Stripe backend is now hosted at: https://${APP_URL}"
echo ""
echo "Webhook URL (add to Stripe Dashboard):"
echo "https://${APP_URL}/stripe-webhook"
echo ""
echo "Update your CORS settings in Azure if you experience cross-origin issues:"
echo "az webapp cors add --allowed-origins 'https://www.stickershuttle.com' --name $APP_NAME --resource-group $RESOURCE_GROUP"
echo ""
echo "Next steps:"
echo "1. Test a payment through your website"
echo "2. Add the webhook URL to your Stripe Dashboard (Dashboard > Developers > Webhooks)"
echo "3. Set up monitoring and alerts in Azure Portal"
