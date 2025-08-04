#!/bin/bash

# Simple Firebase Deployment Script for thestickerverse.com

echo "🚀 Starting Firebase Deployment for thestickerverse.com"
echo "======================================================"

# Use locally installed Firebase CLI
FIREBASE="./node_modules/.bin/firebase"

# Check if Firebase CLI is installed locally
if [ ! -f "$FIREBASE" ]; then
  echo "❌ Firebase CLI not found locally. Installing..."
  npm install firebase-tools
  FIREBASE="./node_modules/.bin/firebase"
fi

# Check if logged in to Firebase
echo "🔑 Checking Firebase login status..."
$FIREBASE projects:list &> /dev/null
if [ $? -ne 0 ]; then
  echo "🔐 Please login to your Firebase account:"
  $FIREBASE login
fi

# Verify Firebase configuration
if [ ! -f ".firebaserc" ]; then
  echo "⚙️ Firebase project configuration not found. Setting up..."
  echo "Please select your Firebase project:"
  $FIREBASE projects:list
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

# Run the branding update script to ensure all references are updated
echo "🔄 Running branding update script..."
./update_branding.sh

# Deploy to Firebase
echo "🚀 Deploying to Firebase..."
$FIREBASE deploy --only hosting

if [ $? -eq 0 ]; then
  echo ""
  echo "✅ Deployment Complete!"
  echo "======================="
  echo "Your website is now live at: https://$(grep -o '"default": "[^"]*' .firebaserc | cut -d'"' -f4).web.app"
  echo ""
  echo "To set up your custom domain (thestickerverse.com):"
  echo "1. Go to Firebase Console > Hosting > Add custom domain"
  echo "2. Add thestickerverse.com as your custom domain"
  echo "3. Follow the verification and DNS setup steps"
else
  echo ""
  echo "❌ Deployment failed. Please check the error messages above."
fi
