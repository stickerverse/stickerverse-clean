# 🎨 Stickerverse Logo Replacement Guide

This guide will help you replace the header logo with your new Stickerverse logo across **all site pages**.

## 📋 What You Need

- Your new Stickerverse logo image (the horizontal one with space character)
- Access to Cloudinary (for hosting the logo)
- Node.js installed (for running the update script)

## 🚀 Step-by-Step Instructions

### 1. **Save Your Logo Image**

**For React Project:**
```bash
# Save your logo image as:
stickerverse-react/public/stickerverse-logo-new.png
```

**For Static HTML Files:**
- Upload your logo to Cloudinary
- Copy the Cloudinary URL (it will look like: `https://res.cloudinary.com/dxcnvqk6b/image/upload/v1752XXX/stickerverse-logo-new.png`)

### 2. **Update React Project** ✅ (Already Done!)

I've already created:
- ✅ `src/components/header.tsx` - New header component with logo
- ✅ Updated `src/app/page.tsx` - Main page with header
- ✅ Responsive design that works on desktop and mobile

**To test the React project:**
```bash
cd stickerverse-react
npm run dev
# Visit http://localhost:3000
```

### 3. **Update Static HTML Files**

**Option A: Use the Automated Script** (Recommended)

1. **Update the script configuration:**
   ```bash
   # Edit update-logos.js and replace:
   const NEW_LOGO_URL = 'https://res.cloudinary.com/dxcnvqk6b/image/upload/v1752XXX/stickerverse-logo-new.png';
   # With your actual Cloudinary URL
   ```

2. **Run the script:**
   ```bash
   node update-logos.js
   ```

**Option B: Manual Replacement**

Find and replace this URL in all HTML files:
```
OLD: https://res.cloudinary.com/dxcnvqk6b/image/upload/v1749591683/White_Logo_ojmn3s.png
NEW: [Your new Cloudinary URL]
```

### 4. **Files That Will Be Updated**

The script will update logos in these locations:

#### **Header Logos:**
- Desktop navigation logo (large)
- Mobile navigation logo (centered)
- Mobile menu drawer logo

#### **Footer Logos:**
- Footer logo with version badge

#### **Performance Optimizations:**
- Preload links in `<head>`
- JSON-LD structured data (SEO)

#### **All HTML Pages:**
- `index.html` (Homepage)
- `blog.html`, `cart.html`, `contact-us.html`
- `cookie-policy.html`, `deals.html`, `dmca-copyright.html`
- `forgot-password.html`, `login.html`, `privacy-policy.html`
- `returns.html`, `shipping-process.html`, `signup.html`
- `store-credit.html`, `terms-and-conditions.html`
- `account/dashboard.html`
- All product pages in `products/` folder

## 🎯 Logo Specifications

Your new logo should be:
- **Format:** PNG with transparent background
- **Dimensions:** Approximately 250px wide × 48px tall
- **Style:** Horizontal layout with "STICKERVERSE" text and space character
- **Quality:** High resolution for Retina displays

## ✨ Logo Effects Included

I've added these visual enhancements:
- **Hover effects:** Scale and rotate on hover
- **Smooth transitions:** 300ms duration
- **Drop shadows:** Subtle glow effects
- **Responsive sizing:** Adapts to screen size

## 🔧 Troubleshooting

**Logo not showing in React:**
- Make sure the image is saved as `public/stickerverse-logo-new.png`
- Check the file name matches exactly
- Restart the dev server

**Logo not updating in HTML:**
- Verify the Cloudinary URL is correct
- Clear browser cache
- Check that the old URL was replaced correctly

**Script not finding files:**
- Run the script from the project root directory
- Check that all HTML files exist
- Verify file paths in the script

## 🚀 Testing Your Changes

1. **React Project:** Visit `http://localhost:3000`
2. **Static HTML:** Open any HTML file in your browser
3. **Check all breakpoints:** Desktop, tablet, mobile
4. **Verify hover effects:** Logo should scale and rotate slightly

## 📝 Next Steps

After replacing the logos:
1. Test all pages to ensure logos display correctly
2. Check both light and dark themes (if applicable)
3. Verify mobile responsiveness
4. Update any documentation that references the old logo
5. Consider updating favicons to match the new brand

---

**Need help?** The logo replacement script will show detailed output and any errors encountered during the update process. 