# Merchant rollout • 2026-12-28

Website PRs 7 and 8 merged. Build and mobile and desktop browser review passed. This PR runs the existing Pages ZIP verification on merchant PRs too. Website files include merchants.json, src/components/Stores.jsx, .github/scripts/merchants.mjs and .github/workflows/website-release-bundle.yml.

Extension PR 17 merged. Render live at ba61f70. Verified all six public read-only lookups. AliExpress up to 2% and Simpletics 2% active. Tribesigns paused pending expiry. Three additions disabled until account terms and artwork are verified. No independent traffic permissions confirmed. Chrome 0.2.5 ZIP built in Actions run 52409699946. No store submission.
Deployed the verified eight-file bundle from Actions run 52410082961 to the existing Cloudflare static Worker shy-feather-60f1, which serves jointhe2club.com. A transient stale entry point cleared. Confirmed the normal live homepage loads index-D44xlOHi.js, two store cards, the updated Simpletics category and both local logos. This project uses Workers static assets rather than a Pages project. Verify Awin permissions and timezone, then follow extension DEVELOPMENT_PROGRESS.md before enabling anything else. Keep automatic release off and verify actual variant return manually on legitimate shopping visits.

## Six-store rollout
Publisher confirmed all six permissions. Added original header files for ZAPAKA, Moosehill and Ashimary Hair, restored Tribesigns with expiry review and retained the four conservative February cutoffs. Verify custom domain after release.

PR 10 merged. Cloudflare Worker shy-feather-60f1 serves index-B37CBCoS.js on jointhe2club.com. Verified six visible cards and six decoded images in a new tab. Desktop/mobile browser CI passed. Render PR 18 live and all six public lookups return the expected rates. Supabase migration committed after rollback test.
