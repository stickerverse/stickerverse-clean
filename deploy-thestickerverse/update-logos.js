const fs = require('fs');
const path = require('path');

// Configuration
const OLD_LOGO_URL = 'https://res.cloudinary.com/dxcnvqk6b/image/upload/v1752XXX/stickerverse-logo-new.png';
const NEW_LOGO_URL = 'https://i.postimg.cc/KvvNMK89/stickerverselogo.png';

// List of HTML files to update
const HTML_FILES = [
  'index.html',
  'blog.html',
  'cart.html',
  'contact-us.html',
  'cookie-policy.html',
  'deals.html',
  'dmca-copyright.html',
  'forgot-password.html',
  'login.html',
  'privacy-policy.html',
  'returns.html',
  'shipping-process.html',
  'signup.html',
  'store-credit.html',
  'terms-and-conditions.html',
  'account/dashboard.html',
  'products/chrome-stickers.html',
  'products/clear-stickers.html',
  'products/glitter-stickers.html',
  'products/holographic-stickers.html',
  'products/sample-packs.html',
  'products/sticker-sheets.html',
  'products/vinyl-banners.html',
  'products/vinyl-stickers.html'
];

function updateLogoInFile(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      console.log(`⚠️  File not found: ${filePath}`);
      return false;
    }

    let content = fs.readFileSync(filePath, 'utf8');
    let updated = false;

    // Replace all instances of the old logo URL
    const regex = new RegExp(OLD_LOGO_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    const newContent = content.replace(regex, NEW_LOGO_URL);

    if (newContent !== content) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      updated = true;
      console.log(`✅ Updated: ${filePath}`);
    } else {
      console.log(`➡️  No changes needed: ${filePath}`);
    }

    return updated;
  } catch (error) {
    console.error(`❌ Error updating ${filePath}:`, error.message);
    return false;
  }
}

function main() {
  console.log('🚀 Starting logo replacement...\n');
  console.log(`Old logo: ${OLD_LOGO_URL}`);
  console.log(`New logo: ${NEW_LOGO_URL}\n`);

  let totalUpdated = 0;
  let totalProcessed = 0;

  HTML_FILES.forEach(file => {
    totalProcessed++;
    if (updateLogoInFile(file)) {
      totalUpdated++;
    }
  });

  console.log(`\n📊 Summary:`);
  console.log(`   Files processed: ${totalProcessed}`);
  console.log(`   Files updated: ${totalUpdated}`);
  console.log(`   Files unchanged: ${totalProcessed - totalUpdated}`);

  if (totalUpdated > 0) {
    console.log(`\n🎉 Logo replacement completed successfully!`);
    console.log(`\n⚠️  Remember to:`);
    console.log(`   1. Upload your new logo to Cloudinary`);
    console.log(`   2. Update the NEW_LOGO_URL in this script with the correct Cloudinary URL`);
    console.log(`   3. Run this script again if needed`);
  } else {
    console.log(`\n🤔 No files were updated. Please check:`);
    console.log(`   1. The OLD_LOGO_URL is correct`);
    console.log(`   2. The files exist in the expected locations`);
  }
}

main(); 