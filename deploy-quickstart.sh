#!/bin/bash

# Deploy Thestickerverse Website - Quickstart
# This script will guide you through the deployment process

echo "========================================================"
echo "🚀 THESTICKERVERSE DEPLOYMENT QUICKSTART 🚀"
echo "========================================================"
echo ""
echo "This script will help you deploy the Thestickerverse website."
echo ""
echo "1️⃣  PREPARE FILES FOR FIREBASE CONSOLE DEPLOYMENT"
echo "   This will create a zip file ready for upload to Firebase Console."
echo ""
echo "2️⃣  DEPLOY TO FIREBASE VIA CLI (Alternative Option)"
echo "   This will attempt to deploy directly using Firebase CLI."
echo ""
echo "3️⃣  DEPLOY STRIPE BACKEND TO AZURE"
echo "   This will guide you through setting up Stripe payment processing."
echo ""
echo "4️⃣  EXIT"
echo ""
echo "========================================================"

read -p "Enter your choice (1-4): " choice

case $choice in
  1)
    echo "Running Firebase Console preparation script..."
    chmod +x prepare-for-firebase-console.sh
    ./prepare-for-firebase-console.sh
    ;;
  2)
    echo "Running Firebase CLI deployment script..."
    chmod +x deploy-to-firebase.sh
    ./deploy-to-firebase.sh
    ;;
  3)
    echo "Running Stripe Azure deployment script..."
    chmod +x deploy-stripe-to-azure.sh
    ./deploy-stripe-to-azure.sh
    ;;
  4)
    echo "Exiting..."
    exit 0
    ;;
  *)
    echo "Invalid option. Please run the script again."
    exit 1
    ;;
esac

echo ""
echo "========================================================"
echo "📚 For detailed deployment guides, see:"
echo "   - THESTICKERVERSE_DEPLOYMENT_GUIDE.md (Complete guide)"
echo "   - FIREBASE_DEPLOYMENT_GUIDE.md (Firebase-specific)"
echo "   - AZURE_STRIPE_DEPLOYMENT_GUIDE.md (Stripe backend)"
echo "========================================================"
