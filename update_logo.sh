#!/bin/bash

# Script to update the logo to the new Stickerverse logo

echo "Starting logo update process..."

# Update logo in JS files
echo "Updating logo in JavaScript files..."
find . -name "*.js" -not -path "*/node_modules/*" -exec sed -i '' 's|https://res.cloudinary.com/dxcnvqk6b/image/upload/v1749591683/White_Logo_ojmn3s.png|https://i.postimg.cc/KvvNMK89/stickerverselogo.png|g' {} \;

# Update logo in HTML files
echo "Updating logo in HTML files..."
find . -name "*.html" -not -path "*/node_modules/*" -exec sed -i '' 's|https://res.cloudinary.com/dxcnvqk6b/image/upload/v1749591683/White_Logo_ojmn3s.png|https://i.postimg.cc/KvvNMK89/stickerverselogo.png|g' {} \;

echo "Logo update complete!"
