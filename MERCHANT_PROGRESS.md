# Merchant rollout • 2026-12-28

Website PRs 7 and 8 merged. Build and mobile and desktop browser review passed. This PR runs the existing Pages ZIP verification on merchant PRs too. Website files include merchants.json, src/components/Stores.jsx, .github/scripts/merchants.mjs and .github/workflows/website-release-bundle.yml.

Extension PR 17 merged. Render live at ba61f70. Verified all six public read-only lookups. AliExpress up to 2% and Simpletics 2% active. Tribesigns paused pending expiry. Three additions disabled until account terms and artwork are verified. No independent traffic permissions confirmed. Chrome 0.2.5 ZIP built in Actions run 52409699946. No store submission.
Production website still showed the former three-store list at inspection. Sign in to Cloudflare Pages and upload the verified cloudflare-website-upload.zip to the existing project, then confirm only two supported stores and the updated Simpletics category. Verify Awin permissions and timezone, then follow extension DEVELOPMENT_PROGRESS.md before enabling anything else. Keep automatic release off and verify actual variant return manually on legitimate shopping visits.
