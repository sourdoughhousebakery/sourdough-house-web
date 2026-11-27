# Safe checkout test — November 4, 2026

Owner: Matt / bakery owner. Scope: audit stock, perform a simulated checkout without paid production, resolve technical launch checks, and restore normal settings while retaining the storefront password. Completed within these limits. No application branch, worktree, local preview server, commit or deployment was needed for these provider operations.

## Result

Verified Shopify admin@sourdoughhousebakery.com / ku4tbz-mj and Printful same email visually / store18715291. Printful API /store independently correlates to ku4tbz-mj. Used the existing project Printful client credential in memory; no credential creation or account/connector switch. Structured API handled the complete stock/order reads. Bakery Shopify connector is assigned elsewhere; existing verified bakery browser handled checkout/payment and unsupported confirmation settings. No API scope/app change.

31 products / 1,254 variants audited: all synced, none ignored; 1,250 active and four temporarily unavailable. Women’s Garment-Dyed Shorts: Washed Black S/M. Dragonfly Front + Logo Back Hooded Long-Sleeve Tee: Heather True Royal XL/2XL. Each exact unavailable combination is disabled on the storefront. Size remains selectable with viable alternate colors; Washed Black L and Heather True Royal M remain selectable. The previous V-neck exception is back active. No stock, variants or artwork required changing; warnings reflect current supplier stock, not broken sync.

## Controlled checkout

Both order queues were empty before testing. Verified Printful manual confirmation persisted. Verified private public storefront gate. Enabled Shopify Payments test mode and independently reloaded its checked state. Used the bakery support mailbox, the owner-provided bakery address, a clearly named Bakery Launch Test contact and Shopify’s documented Visa test card; no newsletter opt-in, Shop account enrollment or payment-card storage. Native Chrome fresh-tab navigation resolved secure card frames that remained loading in the original automation tab. No real card was entered.

| Basket | Subtotal | US shipping | Estimated Texas tax | Total |
| --- | ---: | ---: | ---: | ---: |
| Crumb Queen shirt, Solid Black Triblend / M | $32.00 | $4.95 | $3.04 | $39.99 |
| Classic White Mug, 11 oz / Brown | $14.00 | $6.69 | $1.71 | $22.40 |
| One of each | $46.00 | $11.64 | $4.75 | $62.39 |

United States is the only delivery country. Mixed cart correctly displays two shipments. These are actual Texas checkout observations; no fresh CA/NY checkout was run. They are not a certification of every destination, carrier or tax jurisdiction.

Submitted only the mixed simulated order. Shopify order #1001, ID 7056382132309, explicitly showed Test order / Your payment gateway is in test mode. Both items assigned to Printful. No fulfillment was requested. Printful order queue remained zero before, after submission, after cancellation and after restoring automatic confirmation. The simulated order did not import; a live Shopify-to-Printful production handoff has not been exercised by this test.

Canceled #1001, choosing Other with a staff note explaining the launch test; restored both test inventory units and sent the transactional cancellation notice. Final record shows Canceled and simulated Refund pending. Do not call that refund completed; the order used a test gateway and no real money was charged. Retain this canceled test record and the test customer for audit; no permanent deletion authorized or performed.

## Email and shipping correction

Customer confirmation, owner new-order alert and cancellation email all arrived in the bakery Gmail inbox. Customer-facing messages carry Shopify/ShopSupport. Initial Gmail read was blocked by automatic approval review; owner then explicitly authorized reading only test-order messages. Searches stayed scoped to #1001/its confirmation. A category:primary search returned no matches; inbox-layout inspection showed only the Primary tab enabled, with other category tabs off, so all received Inbox messages appear there. No mail/filter change was needed, no message was opened/marked read, and no manual outbound email was sent. Test search is left open for the owner. No shipping notification was tested because nothing was fulfilled.

Found Shopify fulfillment time set to Next business day, causing misleading Ships next business day checkout text. Changed only fulfillment time to Custom / 5 business days to align with the upper end of existing 2–5 business day made-to-order guidance. Preserved automated delivery method, shipping prices, zones and product settings. Reopened the saved setting and verified 5; a fresh mug checkout now says Ships in 5 business days with the same $6.69 shipping / $22.40 Texas total. No order submitted from this final live-mode rate check. Removed its sole mug afterward and verified cart empty.

## Final saved state and handoff

Shopify Payments: test mode OFF (unchecked after final separate settings revisit); accepting payments / receiving payouts. Printful: automatic confirmation ON, manual OFF, automatic import and stock update ON, persisted after reload. Final Printful API total orders 0. Public shop still redirects unauthenticated requests to /password. Closed task-created Printful, checkout and confirmation tabs; normal viewport retained; existing owner tabs preserved. Shopify payment settings and scoped test-email search remain useful owner views.

Evidence: output/launch-test-2026-11-04/verification.json, complete stock audit/summary, storefront option snapshots, basket totals, test banner/confirmation/canceled-order screenshots, final payment/automatic-confirmation screenshots, saved five-day timing/checkout proof, Primary-only inbox layout and test-email delivery screenshots, and final Printful order/password-gate summaries. Records and screenshots use only bakery test/business details, not real customer/payment credentials. Existing dirty project documents preserved.

Remaining owner work: Printful resale certificate (instructions already sent, owner signature/submission/approval still unverified); Texas filing/remittance arrangements and first due date; final owner pricing/policy review and deliberate password removal. Monitor the first real order in both Shopify and Printful because live production was intentionally excluded. The canceled test’s simulated refund still shows pending; no real-bank refund is involved. Do not send Printful a second order to compensate.

References: [Shopify payment testing](https://help.shopify.com/en/manual/payments/shopify-payments/testing-shopify-payments), [Printful import/confirmation settings](https://help.printful.com/hc/en-us/articles/50262167491217-How-do-the-import-order-settings-for-my-integration-work), [Shopify fulfillment time](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/overview).
