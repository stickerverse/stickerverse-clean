#!/bin/bash

# Stickerverse - Firebase Deployment Script
# This script deploys your Stickerverse website to Firebase Hosting

echo "🚀 Starting Firebase Deployment for thestickerverse.com"
echo "======================================================"

# Check if Firebase CLI is installed
if ! command -v firebase &> /dev/null; then
    echo "❌ Firebase CLI not found. Installing it now..."
    npm install -g firebase-tools
fi

# Check if logged in to Firebase
echo "🔑 Checking Firebase login status..."
firebase projects:list &> /dev/null
if [ $? -ne 0 ]; then
    echo "🔐 Please login to your Firebase account:"
    firebase login
fi

# Verify Firebase configuration
if [ ! -f ".firebaserc" ] || [ ! -f "firebase.json" ]; then
    echo "⚙️ Firebase configuration not found. Creating default configuration..."
    
    # Create firebase.json if it doesn't exist
    if [ ! -f "firebase.json" ]; then
        cat > firebase.json << EOF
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
      "stripe-backend-config.js",
      "deploy-stripe-to-azure.sh"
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
EOF
    fi
    
    # Check if .firebaserc exists
    if [ ! -f ".firebaserc" ]; then
        # Get Firebase project ID
        echo "Please select your Firebase project:"
        firebase projects:list
        read -p "Enter your Firebase project ID: " PROJECT_ID
        
        # Create .firebaserc
        cat > .firebaserc << EOF
{
  "projects": {
    "default": "${PROJECT_ID}"
  }
}
EOF
    fi
fi

# Pre-deployment cleanup
echo "🧹 Cleaning up files before deployment..."
# No cleanup needed for static site deployment

# Verify branding is correct
echo "🔍 Verifying branding is correct..."
if grep -r "stickershuttle.com" --include="*.html" --include="*.js" .; then
    echo "⚠️ Warning: Some files still contain references to stickershuttle.com"
    echo "Would you like to run the branding update script? (y/n)"
    read -p "> " RUN_UPDATE
    if [[ $RUN_UPDATE == "y" || $RUN_UPDATE == "Y" ]]; then
        echo "Running update_branding.sh..."
        ./update_branding.sh
    else
        echo "Continuing with deployment. Please fix these references manually."
    fi
else
    echo "✅ No references to stickershuttle.com found in HTML and JS files"
fi

# Deploy to Firebase
echo "🚀 Deploying to Firebase..."
firebase deploy --only hosting

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Deployment Complete!"
    echo "======================="
    echo "Your website is now live at: https://$(grep -o '"default": "[^"]*' .firebaserc | cut -d'"' -f4).web.app"
    echo ""
    echo "Custom domain setup instructions:"
    echo "1. Go to Firebase Console > Hosting > Add custom domain"
    echo "2. Add thestickerverse.com as your custom domain"
    echo "3. Follow the verification and DNS setup steps"
    echo ""
    echo "Next steps:"
    echo "1. Test your website functionality"
    echo "2. Set up Firebase Analytics for visitor tracking"
    echo "3. Configure Firebase Authentication rules"
else
    echo ""
    echo "❌ Deployment failed. Please check the error messages above."
fi
