# Merchant onboarding

Every supported merchant requires official artwork. Never substitute a letter, emoji, scraped favicon or third-party image service. Verify brand usage rights, cashback extension approval, advertiser terms and allowed destinations before launch. Record the source of the approved artwork. For the initial three stores the source is each advertiser’s Awin profile.

## Single catalog

Edit `merchants.json` in the website repository. Add the original PNG or JPEG under `public/merchants/`. Use a unique lowercase filename. Each entry requires the brand name, primary domain, aliases (an empty array is valid), category, numeric cashback percentage, rate type (fixed or up_to), advertiser ID, affiliate link, local logo filename, official logo source URL, intrinsic pixel dimensions, public store URL and eligibility details. Never include API keys, authentication tokens or personal click references.

Run the following from the website checkout with the extension checked out beside it.

```sh
node .github/scripts/merchants.mjs ../the2club-extension
```

Commit both sets of changes. This validates the catalog and generates the extension’s content/merchants.js and assets/merchant-logos SVG containers with the original image bytes embedded. Do not edit generated entries separately. The website uses MerchantLogo and the extension uses createTPCMerchantLogo. The list, active store, confirmation and account preview share these data. Use these components for any new merchant rows in dashboards and purchase history. Resolve by verified merchant domain or ID. Unknown merchants should show readable text without a guessed logo. Never label an unrelated withdrawal with a store brand.

## Launch checks

1. Configure the matching backend merchant, program, rates and approved domains. Confirm eligibility, attribution, deduplication and settlement safeguards. Server data controls rewards. Never activate tracking from a catalog link.
2. Update Chrome host permissions, content matches, permitted sender hosts and accessible resources only for approved domains. Bump the release version. Store additions require no per-merchant presentation code.
3. Verify local logos in desktop and mobile builds, the popup list, merchant card, banner and confirmation. Check the original aspect ratio, accessible merchant name and no third-party image requests. Run release validation and inspect the ZIP.
4. Deploy the verified website and backend and submit the approved extension package for Chrome Web Store review. Keep unreleased offers clearly identified.
