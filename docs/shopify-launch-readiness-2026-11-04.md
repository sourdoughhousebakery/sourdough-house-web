# Shopify readiness and product categories — November 4, 2026

Owner: Matt / bakery business owner. Scope: open the assigned bakery Chrome profile, inspect current launch readiness, apply the subsequently requested product-category updates, and configure Texas collection after the owner's explicit request and permit provision. No public launch, government registration application, real payment or order test was performed.

## Readiness verified today

- Shopify: admin@sourdoughhousebakery.com; Sourdough House Bakery, ku4tbz-mj. Selected the existing bakery account in Shopify's normal account chooser. No account switch.
- General uses Sourdough House Bakery LLC, Multi-member LLC.
- Payments: Accepting payments / Receiving payouts; test mode unchecked.
- Notifications: Email domain authentication Authenticated.
- Texas tax setup initially showed Action required and no configured collection. Owner confirmed receipt and then supplied the actual Texas Sales and Use Tax Permit for Sourdough House Bakery LLC, effective October 1, 2026. At the owner's request, entered its taxpayer number directly into Shopify's Texas Sales tax ID field and clicked Collect taxes. Texas now appears under States you're collecting in; independently reloaded the regional overview and revisited US settings to confirm persistence. No identifier is retained in this ledger.
- Store remains private: an independent public request returned HTTP 200 at /password with a password form. Shopify's embedded Online Store/Preferences content stalled, so that page was not used as evidence of visibility.
- Printful My Account screenshot visibly identified admin@sourdoughhousebakery.com. General selected My Store, website ku4tbz-mj.myshopify.com, USA selling region; My products selected store18715291.
- Printful manual confirmation is still on, automatic confirmation off, automatic import and automatic stock updates on. This is the retained no-production test hold from October 25; no setting was changed today.
- Printful: 31 products, 31 synced, two product-level stock warnings: Women's Garment-Dyed Shorts and Dragonfly Front + Logo Back Hooded Long-Sleeve Tee. No fresh complete per-variant stock audit was performed today. The order queue displays its empty-order state.
- Gmail is at sign-in in an existing owner tab. No mailbox access or delivery test was performed.

## Product category update completed

US tax settings initially flagged 31 uncategorized products. Owner explicitly requested updating the categories. Applied Shopify's standard categories to all 31 existing products and read back every product/category from the saved product list. The tax page now says “Uncategorized products will show up here.” The prior list/count is cleared.

| Category | Products |
| --- | --- |
| T-Shirts | 11 |
| Hoodies | 4 |
| Water Bottles | 4 |
| Mugs | 4 |
| Beanies | 2 |
| Tumblers | 1 |
| Travel Mugs | 1 |
| Refrigerator Magnets | 1 |
| Aprons | 1 |
| Shorts | 1 |
| Shopping Totes | 1 |

Reviewed suggested categories against product type, then accepted or explicitly selected the standard entry. Corrected the suggestion for Dragonfly Front + Logo Back Hooded Long-Sleeve Tee from Hoodies to T-Shirts in Clothing Tops; this is a lightweight Bella + Canvas 3512 tee rather than a sweatshirt hoodie. The apron uses Aprons in Kitchen Tools & Utensils, beanies use Beanies in Hats, and the tote uses Shopping Totes in Luggage & Bags. No custom Product type field was normalized.

Shopify's bulk editor loaded the selected catalog in batches of five. Collapsing variant rows exposed all 31 products. First saved one representative Water Bottles assignment, then saved the remaining reviewed changes; Shopify returned Changes saved. Returned to the product list for independent readback of all 31 categories. Before/after comparisons confirm the other product-list fields—including IDs, titles, statuses, inventory summaries, variant counts, channels, custom product types and vendors—match. A full production-artwork or per-variant field audit was not repeated for this category-only change.

## Method and evidence

The structured-operation gate was completed before product writes: the Shopify connector's live identity still targets the other store and was not switched or used further; existing project scripts do not provide a bakery Admin product client. Shopify CLI 4.9.4 supports store operations, but using a new store-auth/app-scope flow would require additional authorization and was not used. The existing verified bakery browser's native bulk editor covered the requested category update. No API credentials, apps, scopes or shared account defaults were created or changed. Public Shopify category/bulk-edit documentation was used; bundled documentation search failed under network restrictions.

Evidence directory: `output/product-categories-2026-11-04/`.

- `category-mapping.json`: complete title/category mapping.
- `product-rows-before.json` / `product-rows-after.json`: product-list readbacks.
- `verification.json`: exact product IDs, all 31 category checks and unchanged-other-list-fields comparison.
- `categories-saved.jpg`: saved category column.

References: [Shopify standard product categories and bulk editing](https://help.shopify.com/en/manual/products/details/product-category), [Shopify Tax product categories](https://help.shopify.com/en/manual/taxes/shopify-tax/product-categories-tax), [US tax setup](https://help.shopify.com/en/manual/taxes/us/us-tax-setup).

## Remaining launch work and closeout

1. Texas registration and collection are now configured. Confirm the owner's filing/remittance arrangements; this settings change alone does not establish an automatic filing enrollment.
   Printful's supplier resale exemption is a separate open item: its live Billing > Tax information > Resale certificate page shows no submitted resale certificates. To avoid eligible supplier sales-tax charges, confirm Legal info matches the LLC, complete the appropriate resale form using the permit, have the owner sign/date it, and submit through Printful. Approval applies to accepted states and selected product categories, for orders after approval; do not assume blanket US exemption. No certificate was created, signed or submitted in this review.
2. Finish the controlled no-charge checkout test with the Printful hold active, including US shipping and tax totals, emails, and unavailable-variant behavior. The October 25 test remains unfinished; no new test order was placed today.
3. Cancel or confirm absence of all test orders/fulfillments, then restore the intended automatic Printful processing and verify payment test mode is off.
4. Complete final presentation/contact checks; with the owner's separate Shopify launch instruction, open the shop. The bakery website Shop link is now published (see follow-up below).

Existing dirty README/owner-guide and dated ledgers were preserved. No application code, source branch, worktree or process was created; no commit, merge, push or deployment was performed. Documentation and category evidence are retained for Matt's launch handoff. The task-created Printful inspection tab was closed. Shopify's US tax page is left open as the requested browser deliverable. No provider resource was deleted. Documentation diff check passed; application tests are not applicable to provider category updates.

### Texas collection follow-up

Expected account/store were rechecked as admin@sourdoughhousebakery.com / ku4tbz-mj before submission. Shopify's setup form requested only Sales tax ID; rates are automatically calculated from location, products and buyer addresses. No custom rates, sourcing rules, shipping-tax overrides, filing enrollment or other states were configured. The actual sales permit supersedes the earlier franchise-tax letter as evidence of the sales registration; the permit itself and its number were not copied into repository records. Existing product categories remain applied.

Successful saved-state evidence: `output/texas-tax-2026-11-04/collection-enabled.jpg` shows the regional Collecting column with a Taxes badge for the United States; `texas-collecting.jpg` shows Texas beneath States you're collecting in, after the independent reload. Both evidence views exclude the tax ID. The original no-charge order test remains unfinished and Printful's manual approval hold is unchanged. The Shopify US tax tab is retained for the owner. No customer emails, payment or fulfillment request were initiated.

### Printful resale-exemption follow-up

Owner asked whether Printful also needs tax documentation to avoid taxing the bakery's fulfillment purchases. Read the live bakery Printful certificate page in the same verified profile/account used earlier today; it says no resale certificates have been submitted. No provider settings were changed. Printful's current instructions require matching Legal info, an active/verifiable seller permit, selected merchandise categories and a completed signed resale certificate. The permit photo alone is not a completed resale certificate. Printful states review within two business days; eligible exemption starts only after approval for accepted destinations/categories. Supplier tax exemption and Shopify customer-tax collection are separate transactions. This has been added to the owner handoff before paid production, not represented as an automatic all-state exemption or a completed setup.

Sources: [Printful submission and approval requirements](https://help.printful.com/hc/en-us/articles/50266424807569-How-do-I-submit-a-resale-certificate-or-tax-exemption-certificate), [Texas permit versus resale certificate](https://comptroller.texas.gov/taxes/sales/faq/resale.php). The read-only inspection tab is disposable; no unsigned draft or upload is being left pending.

### Bakery website Shop link published

Owner explicitly authorized publishing the Shop link ahead of removing Shopify's password so the bakery owner can launch independently. Added https://shop.sourdoughhousebakery.com/ as Shop in the shared navigation registry, which renders in the desktop header, mobile menu and footer. No Shopify access/fulfillment/tax setting changed. The link uses the bakery subdomain.

Release source: 613d0c1ec3791969b05db2498e1bf16e746e5bae, one line in content/site-content.ts, pushed to main after a fast-forward merge from task branch codex/bakery-shop-link. Verified saved GitHub account sourdoughhousebakery through a command-specific credential, then visually verified primary/verified email admin@sourdoughhousebakery.com in the assigned Chrome profile. Shared active CLI account was not switched. Vercel reported success for that exact commit; live www homepage returned the correct header/footer Shop links, and a signed-out shop request still redirects to /password.

Verification: 88 existing tests, typecheck, changed-file ESLint, diff check and production build (webpack) passed; desktop/mobile navigation was checked on the verified LAN preview http://192.168.1.249:3088/. Repository-wide lint still reports 13 pre-existing require-import errors in four unchanged artwork-export CJS scripts and three warnings in unchanged scripts; this is not recorded as a passing full lint run. No new test was added for the one-line navigation data change.

Evidence is outside the temporary worktree in output/shop-link-2026-11-04/: preview-desktop.jpg, preview-mobile.jpg, live-shop-navigation.jpg and release-verification.json. The task preview was stopped, dependency symlink removed, and clean completed worktree/merged local source branch removed after verifying containment in pushed origin/main. No remote source branch was created. Root main now points at the released commit; pre-existing dirty launch documents and unrelated worktrees are preserved. New owner report about a mobile Shopify category-card arrow is a separate storefront issue under investigation.

### Active theme, private mode restored and category arrow corrected

Owner asked to ensure the intended template is published while the shop stays password protected, and reported a strange mobile category arrow. Fresh storefront DOM declares Sourdough House - design preview, ID 139515527253, role main (Horizon 4.1.5); the theme editor also showed Active. Its legacy preview name does not mean it is a draft. No theme publication change was needed.

Initial independent public requests redirected to /password. During the owner's theme-editor handoff, the owner reported accidentally going live; a fresh public request then returned the storefront without a password form, and Preferences showed the restriction off. Under the existing instruction to keep the shop protected, turned the existing password restriction back on and saved, without changing the password. Preferences persisted the enabled state, Themes showed Storefront visibility: Private, and fresh independent unauthenticated requests redirected to /password both before and after the CSS fix. No conclusion about orders during the brief public interval is asserted by this check.

Arrow cause: the category heading's Unicode diagonal arrow inherited DM Serif Display at 22.4px on mobile. Backed up the exact source through the native code editor, then added one scoped rule to assets/sdh-brand.css in the verified active theme: decorative heading spans use 16px/16px DM Sans and do not flex-shrink. Staged source exactly matched the intended candidate; saved-state readback showed File Saved. Fresh storefront CSS computes all four arrows at 16px DM Sans, with no desktop horizontal overflow. A public CDN readback proves the only semantic stylesheet change is the added rule, ignoring generated source-map comments. No category links, headings, product data or other theme files changed.

Verified the corrected visual rendering on desktop and in Chrome's native responsive toolbar at 390 × 844. The browser viewport capability did not affect the native Chrome view in this run; used the actual native toolbar instead and removed device emulation/closed DevTools afterward. Normal viewport restored. No tests were added for this small CSS correction; focused saved-source, public CSS comparison and visual checks cover it. The original embedded editor was blank; the owner's newly opened working tab enabled the change. The transient direct-editor fallback tab was closed; the task-created code-editor tab and duplicate verification tab were closed. Existing owner tabs were preserved; the storefront and Themes remain owner deliverables. No new branch, worktree, local server, order or fulfillment was created for this correction.

Evidence and recovery: output/mobile-category-arrow-2026-11-04/ contains sdh-brand.source.before.css (exact rollback source), sdh-brand.source.after.css, public CDN before/after CSS, sha256.json, arrow-verification.json, active-theme-verification.json, password-verification.json, private-active-theme.jpg, desktop-after.jpg and mobile-after.jpg. The earlier file named mobile-before.jpg was captured while the native viewport stayed desktop-sized and is not relied on as a mobile baseline; the owner's supplied screenshot is the mobile baseline. The proposed CSS file is retained only as preparation evidence; the fix itself is saved in the active provider theme. Restore the exact source backup in the same theme asset to roll back. Theme edits do not belong to the Next.js website repository; no additional application release or Git merge is pending for them. Unrelated dirty launch documents remain preserved.

### Stock and controlled checkout completed

The subsequent owner-authorized [November 4 checkout test](shopify-shipping-order-test-2026-11-04.md) supersedes the earlier pending-test/manual-hold notes above. All 1,254 variants audited; four supplier exceptions correctly disabled, and the earlier V-neck exception recovered. Shirt/mug/mixed Texas checkout rates and USA-only delivery verified. Simulated order #1001 completed with an explicit Test order banner, canceled and restocked; simulated refund remains pending, no real money charged. No Printful order or production request created. Customer/owner/cancellation emails delivered; Primary-only inbox layout confirmed. Corrected next-business-day fulfillment claim to five business days and verified checkout. Shopify test mode is off, Printful automatic approval/import/stock updates are restored and persisted, final Printful queue is empty and public storefront still password protected. No application code change or deployment required. Owner resale exemption, filing/remittance and final launch decision remain; see the [owner checklist](launch-owner-checklist-2026-11-04.md). Live production handoff remains untested and should be monitored on the first real order.
