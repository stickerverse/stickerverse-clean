#!/bin/bash

# Web Console Deployment Preparation Script for thestickerverse.com
# This script prepares your files for easy upload to Firebase Console
# Created by GitHub Copilot

echo "🔧 Starting Thestickerverse Firebase Web Console Deployment Preparation..."

# Check if the branding update script exists
if [ -f "./update_branding.sh" ]; then
  echo "🔄 Running branding update script to ensure all references use thestickerverse.com..."
  chmod +x ./update_branding.sh
  ./update_branding.sh
else
  echo "⚠️ Warning: update_branding.sh not found. Some references may still use stickershuttle.com."
fi

# Create a clean directory for deployment
echo "📁 Creating a clean deployment directory..."
DEPLOY_DIR="./deploy-thestickerverse"
rm -rf $DEPLOY_DIR
mkdir -p $DEPLOY_DIR

# Copy all files, excluding those not needed for deployment
echo "📋 Copying website files to deployment directory..."
rsync -av --progress ./ $DEPLOY_DIR/ \
  --exclude .git \
  --exclude node_modules \
  --exclude "*.md" \
  --exclude "*.sh" \
  --exclude package.json \
  --exclude package-lock.json \
  --exclude server.js \
  --exclude stripe-backend-config.js \
  --exclude firebase-debug.log \
  --exclude .vscode \
  --exclude .DS_Store \
  --exclude $DEPLOY_DIR

# Create a zip file for easy upload
echo "🗜️ Creating zip file for easy upload to Firebase Console..."
cd $DEPLOY_DIR
zip -r ../thestickerverse-deploy.zip .
cd ..

echo "✅ Deployment preparation complete!"
echo "📦 Your deployment package is ready: thestickerverse-deploy.zip"
echo ""
echo "🌐 To deploy to Firebase Hosting:"
echo "  1. Go to Firebase Console: https://console.firebase.google.com/"
echo "  2. Select your project"
echo "  3. Navigate to 'Hosting' in the left menu"
echo "  4. Click 'Get started' or 'Add another site'"
echo "  5. Enter 'thestickerverse' as your site name"
echo "  6. In the next screen, choose 'Upload files'"
echo "  7. Drag and drop thestickerverse-deploy.zip or use the file browser"
echo "  8. Click 'Deploy' and wait for the process to complete"
echo ""
echo "🔗 After deployment, your site will be available at: https://thestickerverse.web.app"
