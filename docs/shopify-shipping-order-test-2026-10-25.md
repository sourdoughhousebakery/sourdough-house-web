# Shipping, stock and safe order test — October 25, 2026

Owner: Matt / bakery owner. Authorized scope: check shipping and stock issues and perform a test order without paid production. No public launch, real payment, production approval or product replacement is authorized.

## Current execution state

Partially complete; checkout and buyer-visible stock checks are blocked by browser control. Browser extension disconnected after saving the Printful safety hold and before enabling Shopify payment test mode. The assigned sourdoughhousebakery.com Chrome profile later reappeared, but read/claim calls returned Debugger unattached. No further browser mutation was attempted. Owner was asked to reconnect the assigned profile. No test order, checkout address or test payment has been submitted. No production charge or fulfillment approval was initiated. Printful manual approval is intentionally retained until the test can be completed safely; restore the original automatic setting only after every test order/fulfillment is canceled or confirmed absent.

Owner replied that the bakery is working on its sales-tax certificate. Permit and collection remain pending; this does not prevent a safely simulated checkout test, but tax collection cannot be certified by that test while unconfigured. Do not represent certificate work as the cause of the unfinished test: browser control is the concrete blocker.

## Identity and method

- Discovered the assigned Chrome extension profile. Reused Shopify store ku4tbz-mj and the previous turn's live account verification admin@sourdoughhousebakery.com.
- Printful My Account screenshot visibly confirmed admin@sourdoughhousebakery.com. Its DOM email value was redacted, so visual evidence established identity. Store controls selected My Store; current API /store identified 18715291, type shopify, website ku4tbz-mj.myshopify.com.
- Shopify connector identity still returned another store. No further data was requested through it and no connector/account switch was performed.
- Existing project Printful client identified its local credential source. Used that source only in process memory against api.printful.com, with X-PF-Store-Id 18715291. No credential was copied or printed.
- API covered stock and supplier shipping estimates. Browser is required for bakery checkout/payment settings and the unsupported order-approval setting; no suitable bakery Shopify API connection is available. No new credential, app or scope was created.

## Safety baseline and saved hold

- Printful Orders API returned total 0 before testing.
- Original Printful state: automatic confirmation on, manual off; automatic stock updates on; automatic import of synced orders on.
- Selected Manually confirm imported orders and saved its section. Reload verified manual 1 / automatic 0. Existing stock/import/backup settings were preserved.
- Proof: `output/launch-test-2026-10-25/printful-production-hold.jpg`.
- Shopify payment test mode was off in the preceding review; payment management was opened but its test-mode setting has not yet been changed in this task.

## Complete Printful stock audit

Retrieved all 31 synced products and every one of their 1,254 variants. All variants are synced and none ignored. Supplier status is active for 1,249 and temporary_out_of_stock for five. Active is the supplier status, not a guarantee for every US facility or a readback of Shopify sellability.

| Product | Unavailable color / size | Shopify variant |
| --- | --- | --- |
| Women’s Garment-Dyed Shorts | Washed Black / S | 42970883784789 |
| Women’s Garment-Dyed Shorts | Washed Black / M | 42970883817557 |
| Dragonfly Front + Logo Back Hooded Long-Sleeve Tee | Heather True Royal / XL | 42970821492821 |
| Dragonfly Front + Logo Back Hooded Long-Sleeve Tee | Heather True Royal / 2XL | 42970821525589 |
| Women’s Logo V-Neck T-Shirt | Solid White Blend / 2XL | 42970729578581 |

The V-neck exception is newly observed compared with October 11. Pending: verify these exact variants are unpurchasable in Shopify/storefront, and that viable alternate choices remain selectable. No stock quantities, options, artwork or publication statuses have been changed.

Evidence: `output/launch-test-2026-10-25/stock-audit.json` and `stock-summary.json`.

## Supplier shipping estimate baseline

Printful POST /shipping/rates is a quote operation, not order creation. Sent only US country/state and catalog variant quantities, no customer contact or street address. These are supplier estimates, not actual Shopify checkout observations.

| Basket | Destination | Standard estimate |
| --- | --- | --- |
| One Crumb Queen shirt, Solid Black Triblend / M (catalog 6586) | Texas | $4.95 |
| One Classic White Mug, 11 oz (catalog 1320) | Texas | $6.69 |
| One of each above | Texas | $11.64 |
| One of each above | California | $11.64 |
| One of each above | New York | $11.64 |

Printful's current official holiday notice adds $0.40 per US order October 15, 2026–January 17, 2027, once even for split shipments. Passing it to customers requires the corresponding shipping setting. The quote values alone do not establish whether that fee is passed through or included in final supplier costs. Pending: inspect the actual store surcharge setting and compare Shopify checkout rates without silently changing the bakery's pricing decision.

Evidence: `output/launch-test-2026-10-25/printful-shipping-estimates.json`.

## Next steps and retained resources

1. Reconnect assigned Chrome; inspect the existing task tabs and current state without switching accounts.
2. Confirm manual approval persists; confirm store still private; enable Shopify Payments test mode and verify saved state.
3. Inspect exact unavailable storefront variants, USA-only checkout and representative shirt/mug/mixed-cart rates.
4. Use Shopify test card details and safe test contact/address data, submit the authorized simulated order, verify test-order banner and no real charge; inspect Printful's queue without requesting fulfillment.
5. Cancel test order/fulfillment before restoring automatic processing, restore payment test mode off, read back both providers, clear only test cart lines and retain useful test evidence.

Existing user Shopify tab was reused. Task-created Printful settings and storefront tabs survived the browser restart, were rediscovered and marked for handoff. They are retained for Matt, reason saved production hold and unfinished checkout test, next action restore control and finish testing. No branch, worktree or process was created. Local reports are retained for Matt, reason ongoing launch audit, next action complete test after reconnection. Baseline existing README/owner-guide and launch-ledger edits were preserved. No commit, push, deployment or permanent cleanup.

References: [Shopify safe test orders](https://help.shopify.com/en/manual/checkout-settings/test-orders/processing-test-order), [Shopify Payments test numbers](https://help.shopify.com/en/manual/payments/shopify-payments/testing-shopify-payments), [Printful manual confirmation](https://help.printful.com/hc/en-us/articles/50262167491217-How-do-the-import-order-settings-for-my-integration-work), [Printful holiday surcharge](https://help.printful.com/hc/en-us/articles/41396792413457-What-is-the-holiday-shipping-surcharge-and-does-it-affect-my-orders).
