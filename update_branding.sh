#!/bin/bash

# Script to update stickershuttle to thestickerverse in text content

echo "Starting rebranding process: stickershuttle → thestickerverse"

# Update text references in HTML files
echo "Updating HTML files..."
find . -name "*.html" -not -path "*/node_modules/*" -exec sed -i '' 's/Sticker Shuttle/Stickerverse/g' {} \;
find . -name "*.html" -not -path "*/node_modules/*" -exec sed -i '' 's/stickershuttle\.com/thestickerverse\.com/g' {} \;
find . -name "*.html" -not -path "*/node_modules/*" -exec sed -i '' 's/orbit@stickershuttle\.com/orbit@thestickerverse\.com/g' {} \;

# Update JS files with string replacements
echo "Updating JavaScript files..."
find . -name "*.js" -not -path "*/node_modules/*" -exec sed -i '' 's/Sticker Shuttle/Stickerverse/g' {} \;
find . -name "*.js" -not -path "*/node_modules/*" -exec sed -i '' 's/stickershuttle\.com/thestickerverse\.com/g' {} \;
find . -name "*.js" -not -path "*/node_modules/*" -exec sed -i '' 's/orbit@stickershuttle\.com/orbit@thestickerverse\.com/g' {} \;

echo "Rebranding complete!"
