# Stickerverse Website

This directory contains the rebranded version of the website with the following changes:

1. Domain updated from stickershuttle.com to thestickerverse.com
2. Brand name changed from "Sticker Shuttle" to "Stickerverse"
3. Logo updated to the new Stickerverse logo
4. All email addresses updated to use the new domain

## Updates Completed

- All HTML files updated with new branding
- JavaScript files updated with new branding
- Logo references updated to use the new logo
- Email addresses changed to use @thestickerverse.com domain

## Next Steps

1. Deploy the updated website using the deployment guide:

   - See [THESTICKERVERSE_DEPLOYMENT_GUIDE.md](./THESTICKERVERSE_DEPLOYMENT_GUIDE.md) for complete deployment instructions
   - For Firebase-specific deployment: [FIREBASE_DEPLOYMENT_GUIDE.md](./FIREBASE_DEPLOYMENT_GUIDE.md)
   - For Stripe payment processing: [AZURE_STRIPE_DEPLOYMENT_GUIDE.md](./AZURE_STRIPE_DEPLOYMENT_GUIDE.md)

2. Update DNS settings to point to the new domain

   - Add the DNS records provided by Firebase after adding your custom domain
   - Wait 24-48 hours for DNS propagation

3. Set up email forwarding for the new domain

4. Update any external references or links to the website

5. Submit the new sitemap to search engines for indexing
   - Google Search Console: https://search.google.com/search-console
   - Bing Webmaster Tools: https://www.bing.com/webmasters

## Maintenance

If you find any remaining references to the old branding, you can run the update scripts again:

```bash
# For text content updates
./update_branding.sh

# For logo updates
./update_logo.sh
```
