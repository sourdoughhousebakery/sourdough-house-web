# Shopify launch readiness — October 11, 2026

Owner: Matt / bakery business owner. Task: inspect current readiness of the existing merchandise store and implement the owner's USA-only shipping, automatic Printful confirmation and Shopify email-authentication instructions. Public launch remains deferred pending operating checks; no password removal, paid order, financial-service deactivation or closure, new subscription or customer messages were performed. The requested LLC entity has been saved, but its assignment to the store is blocked by active financial services. Six Shopify email CNAME records are now saved in GoDaddy; Shopify verification is propagating.

This review supersedes September observations where live state was rechecked. Historical product/file audits remain dated evidence, not a fresh complete variant audit.

## Identity and execution

- Shopify: live account menu and settings footer show admin@sourdoughhousebakery.com; selected Sourdough House Bakery, ku4tbz-mj.myshopify.com, primary storefront shop.sourdoughhousebakery.com.
- Printful: My Account shows admin@sourdoughhousebakery.com. Selected My Store is the Shopify-linked store 18715291; General shows ku4tbz-mj.myshopify.com. Its default selling region is USA.
- Browser inventory initially exposed only Codex internal surfaces. At the user's instruction to use Chrome, native Chrome was inspected and its window explicitly identified Mindy (sourdoughhousebakery.com). All browser work used that verified bakery profile, with no account switching. The Chrome extension was not connected.
- Supported Shopify connector identity check returned TopDog Merch. No further shop data or mutations used that connection; its access was not revoked or switched because other TopDog work is active. The local Shopify helper skill is explicitly TopDog-only and was not used. Native Chrome covered account settings and saved storefront checks.

## Verified current setup

| Area | Observation | Meaning |
| --- | --- | --- |
| Subscription | Basic; promotional price shown through December 12, 2026 | A plan is selected; no plan change made |
| Shopify Payments | Accepting payments / Receiving payouts; test mode unchecked | Onboarding has advanced since September; an actual transaction/payout was not tested |
| Account security | Payments management still offers Turn on two-step | Owner should complete/review two-step authentication on the account |
| Launch eligibility | Initially required business details. Owner supplied the business address and phone and confirmed operating under Mindy's own name. Entered the supplied details under Mindy Camarena with registered-business unchecked; Save business address returned “Business address saved,” then Themes showed Launch store and Storefront visibility: Private | Business-address requirement cleared; public launch remains deferred. Street address and phone are not retained in this ledger |
| Shop domain | Public CNAME shop → shops.myshopify.com; valid HTTPS; root redirects to /password | Domain works, public access remains protected |
| Theme | 139515527253, Sourdough House - design preview, marked Active in editor; Horizon themes are drafts | Branded theme is now selected/active; its legacy name does not mean it is unpublished |
| Policies | Return/refund, automated privacy, terms, shipping and contact policies published | Existence verified; no comprehensive legal review performed |
| Printful catalog | Published view shows All (31), Synced (31), Out of stock (2) | Product-level sync summary verified; complete file/variant audit was not repeated |
| Printful billing | Initially no saved method. Owner subsequently reported Mindy added one; live Billing methods reload now shows a saved primary account method and the same masked method for My Store. The connected Chrome extension profile is sourdoughhousebakery.com; published-products navigation targets store18715291. | Saved billing-method setup verified complete; charge success remains untested. The agent did not add, remove or change a payment method; no card details or billing address are retained in this ledger |
| Order queue | Printful shows the empty-order welcome state | No existing order was released when confirmation mode changed |
| Shopify order processing | Don't fulfill any line items automatically | Left unchanged; this does not override Printful's independent automatic import/confirmation |
| Shipping profiles | 13 profiles; shirt profile 91737882709 fulfills from Printful App, US $4.95, Canada $8.59 | Saved configuration, not destination quotes; unused warehouse is under Not fulfilling from |
| Customer shipping | Checkout country menu contains only United States | USA-only restriction verified in actual checkout after market change |
| Tax | United States: Not collecting; Canada: Not collecting | Owner must establish registrations and configure required collection before launch |
| Notification sender | shopsupport@sourdoughhousebakery.com; six CNAME records saved and authoritative DNS verified; Shopify status Propagating | DNS setup completed; final Authenticated status and actual notification delivery remain pending |
| Bakery site | Public www homepage serves successfully; extracted links include Hotplate but no merchandise destination | Add the Shop navigation/link as part of the separately reviewed bakery-site release |

## Changes explicitly requested and saved

1. Market 27977777237: removed Canada; renamed United States and Canada to United States. Reload confirmed Active, Includes United States only, Shipping 15 rates / Shipping to United States. No additional active market was present before this edit. Printful-managed international shipping zones were preserved; inactive countries cannot be selected in the checked checkout.
2. Shipping policy: changed United States and Canada to United States only and removed the Canadian-orders paragraph. Saved notification and reopened editor confirmed persistence. Production estimates, separate parcels, support, bakery separation and consumer-rights paragraph preserved.
3. Merchandise help page 108964151381: changed USA and Canada to USA only and removed the Canadian-customs question. Existing formatting and other links retained. Storefront reload confirmed USA-only wording.
4. Active theme 139515527253, default product template, product-details text block sdh_order_notes: replaced USA or Canada with USA only through the theme editor. Help link and other guidance retained. Save completed; hard refresh of the Crumb Queen product confirmed the saved wording.
5. Printful store 18715291: changed Manually confirm imported orders to Automatically confirm orders to be fulfilled, saved, observed success message and reloaded. Manual radio 0, automatic radio 1; Automatically import orders with synced products remains checked. Automatic stock updates and existing backup/alternative settings preserved. No Printful order existed beforehand.
6. GoDaddy, sourdoughhousebakery.com: added the six exact Shopify email-authentication CNAME records below. GoDaddy save succeeded after owner-completed verification. Read back all 24 records and compared them with the 18-record pre-change snapshot: exactly six additions, no original record changes. Authoritative DNS ns11.domaincontrol.com returns all six expected targets. Shopify's I updated DNS records action now shows Propagating; Authenticated is not yet verified.

The October 11 choices supersede the September USA/Canada market and initial owner-approval mode. They do not authorize a paid test purchase or additional product changes.

## Checkout walkthrough and limitations

Started with an empty storefront cart. Added Crumb Queen T-Shirt, Brown Triblend / XS, variant 42971649179733, quantity 1, $32. Reached the standard checkout with guest email/address fields and Pay now available. Country/Region menu contained only United States. No address, email or payment details entered; no order submitted. Returned and removed this exact test line, confirming Your cart is empty.

This establishes checkout-page access and country restriction only. Shirt/mug/magnet/mixed-cart destination rates, sales tax, actual capture, Printful import/charge, notifications, tracking and cancellation/refund handling remain untested. A controlled test must prevent unintended paid production now that automatic confirmation is enabled, and restore the selected production state afterward. A real sample order requires explicit item/destination/spending authorization.

## Required launch work

| Priority | Work | Owner / next action |
| --- | --- | --- |
| LLC saved; store switch blocked | Shopify legal business entity | Saved Sourdough House Bakery LLC as Multi-Member LLC with Melinda Camarena as account representative and 50% equity owner, and Ray Camarena as 50% equity owner. Owner entered EIN directly in Shopify. Shopify confirmed “New business entity saved” but requires Support to switch while Payments, Balance or Capital accounts are active. The existing individual entity has not been switched. Owner / Shopify Support must resolve the financial-service restriction and verify the assigned entity and payment eligibility. Evidence: output/launch-readiness-2026-10-11/shopify-llc-saved-switch-blocked.jpg |
| Complete setup | Printful billing method | Owner added a method; saved primary and bakery-store method verified after reload. Actual charge success is part of the controlled order test |
| Required | US sales-tax registration review | Owner/accountant checks existing Texas permit and merchandise coverage; establish applicable registrations before configuring collection |
| DNS saved; verification propagating | Sender-domain authentication | Six exact CNAMEs saved and verified on authoritative DNS; all 18 original records preserved. Owner/next store review checks Shopify for Authenticated after propagation; actual notification delivery belongs to the controlled test |
| Required | Controlled order test | Agree on a safe test procedure; verify US totals, notification delivery, capture, automatic import and fulfillment behavior |
| Review | Two product stock exceptions | Women's Garment-Dyed Shorts (Shopify 7544095244373 / Printful 469289832); Dragonfly Front + Logo Back Hooded Long-Sleeve Tee (7544056741973 / 469270736). Inspect affected variants and buyer-visible availability; do not assume the entire product is unavailable or substitute without review |
| Review | Account security/contact/owner handoff | Review two-step authentication, business/contact accuracy, support mailbox monitoring and owner access |
| Launch | Bakery Shop link and storefront visibility | Prepare bakery-site change and final phone/desktop check; obtain exact release/launch disposition after the operating blockers clear |

## Exact email DNS records observed in Shopify

### Support inbox follow-up

Owner confirms Google Workspace handles shopsupport@sourdoughhousebakery.com and Mindy monitors its primary inbox. Live Gmail in Chrome profile sourdoughhousebakery.com identifies Mindy Camarena, admin@sourdoughhousebakery.com. Shopify/ShopSupport already existed as a nested label; initially only Shopify-sender and Printful-sender filters existed. At the owner's explicit request, created and verified the incoming-mail filter `to:(shopsupport@sourdoughhousebakery.com)` with actions Apply label Shopify/ShopSupport and Categorize as Primary. Skip Inbox, Mark as read, forwarding, deletion and spam bypass remain off. Existing Shopify and Printful sender filters still skip the inbox and were preserved unchanged; those actions can also affect any mail matching their criteria. No existing messages matched the new recipient criterion, so no historical messages were relabeled. No test message was sent; end-to-end alias delivery and reply-from remain untested. Screenshot: `output/launch-readiness-2026-10-11/gmail-shopsupport-filter.jpg`. This completes the requested filter setup, independently of the pending Shopify sending-domain authentication.

Shopify Notifications → Email domain authentication → Manual setup displayed these CNAME records on October 11. Before adding them, public DNS returned no answers for all six queried names. After saving, authoritative DNS returns all six exact targets. Existing _dmarc TXT is present with p=quarantine and was preserved.

Authentication follow-up: owner explicitly requested adding the Shopify DNS records and verifying authentication. Reopened the verified bakery Shopify store in the assigned Chrome extension profile; Notifications still shows shopsupport@sourdoughhousebakery.com and Needs setup. Manual setup re-displayed the same six records below. All six public CNAME queries were empty; Google Workspace MX records and the existing DMARC p=quarantine record are present. Owner completed GoDaddy sign-in and six-digit verification directly in Chrome. Its portfolio lists sourdoughhousebakery.com, but the live profile identifies Ray Camarena with a verified Gmail address instead of the required admin@sourdoughhousebakery.com. Owner explicitly approved using that GoDaddy account for this one job and adding the six Shopify records, including mail-signing delegation. This does not change the persistent project account rules.

Inspected all 18 saved DNS records across both pages and preserved their visible values in output/launch-readiness-2026-10-11/dns-before.json. None conflicted with the six new Shopify CNAME names. Entered the exact six records below as one batch using the form's default half-hour TTL, verified all six form values and types, clicked Save All Records, and accepted the provider's six-record update warning. Owner completed the second six-digit verification from the iPhone app specifically for saving DNS. GoDaddy returned Success. Saved-state readback displays one-hour TTL for the new records; the before/after comparison confirms 24 records with exactly the six intended additions and all 18 originals unchanged. Full saved values: output/launch-readiness-2026-10-11/dns-after.json. All six authoritative queries at ns11.domaincontrol.com return the expected CNAME targets; the machine's recursive resolver still returned empty cached answers at that check. Shopify's I updated DNS records action changed status to Propagating and states it can take up to 48 hours to reach Authenticated. Final authentication and notification delivery remain pending external propagation. Evidence: output/launch-readiness-2026-10-11/godaddy-shopify-records-saved.jpg and shopify-email-propagating.jpg. Owner/next review should recheck the Shopify email-domain page; no additional records should be added unless its live instructions actually change.

| Type | Host in sourdoughhousebakery.com | Target |
| --- | --- | --- |
| CNAME | mailernak | b9b73bf0feb6.p132.email.myshopify.com |
| CNAME | nak._domainkey | dkim1.b9b73bf0feb6.p132.email.myshopify.com |
| CNAME | nak2._domainkey | dkim2.b9b73bf0feb6.p132.email.myshopify.com |
| CNAME | mailerad7 | 2bfa6aacbbe2.p172.email.myshopify.com |
| CNAME | pdk1._domainkey.mailerad7 | dkim3.2bfa6aacbbe2.p172.email.myshopify.com |
| CNAME | pdk2._domainkey.mailerad7 | dkim4.2bfa6aacbbe2.p172.email.myshopify.com |

## Tax explanation supplied to owner

Owner supplied an October 2, 2026 Comptroller letter addressed to Sourdough House Bakery LLC. It states a franchise-tax account was created after Texas Secretary of State registration; it is not a Texas Sales and Use Tax Permit and does not establish active sales-tax registration. Letter also requests the online Franchise Tax Accountability Questionnaire within 30 days; owner/accountant should handle that separately. No taxpayer, filing or Webfile identifiers were copied into this ledger or submitted to a provider. The letter prompted clarification of the earlier own-name answer. The owner subsequently requested moving the store to the LLC and explicitly confirmed multiple owners/members; that authorization is independent of the letter.

### LLC setup follow-up

Owner requested performing the legal-entity change on the existing, pre-launch store after the sister's AI stated that an individual entity could not be converted to an LLC. Current official Shopify guidance describes creating a new entity for a business-type change and potential restrictions from active financial services. The bakery has Shopify Payments and Shopify Balance active. The connector remains unsuitable because its previously verified target is another store; no connector account switch was performed.

Re-discovered the assigned Chrome extension profile sourdoughhousebakery.com and verified live Shopify account admin@sourdoughhousebakery.com and selected store ku4tbz-mj. Settings > General showed current entity My Store - entity. More actions > Edit opened the Individual entity form; after the owner confirmed multiple members, selected Multi-Member LLC and entered Sourdough House Bakery LLC with the previously supplied business address and phone. The owner/sister entered the EIN directly in Shopify; field completion was inspected without copying or logging its value.

Owner confirmed Melinda (Mindy) Camarena and Ray Camarena each own 50%. Added the existing Melinda record as account representative and 50% equity owner. Added Ray as 50% equity owner using owner-provided name, residential address and date of birth; the birth date is not retained here. Executive and director roles were not selected. Both people were read back in the draft before the overall Save.

Save returned “New business entity saved,” stating that country and business type cannot change while Shopify Payments, Balance or Capital accounts are active, and that Support must assist with the switch. This confirms a newly saved entity, not a completed store assignment. Evidence: output/launch-readiness-2026-10-11/shopify-llc-saved-switch-blocked.jpg. Clicked Contact support and opened Shopify Help Center with the bakery store selected; no support message was sent. No financial service was deactivated, no Balance account was closed, and no new financial account was opened. Owner reports the store has not accepted customer payments; this is an owner statement, not a transaction audit.

Official documentation confirms Payments can be deactivated in admin and later reactivated, while closure of the main Balance account requires Shopify Support. Next action: owner / Shopify Support resolve the financial-service restriction, switch to the already saved LLC without creating a duplicate entity, complete any required verification and verify the assigned entity and payment status. The store remains private. Financial-account closure requires owner handoff; no closure or deactivation is inferred from the owner's question about whether it is possible.

- [Deactivate Shopify Payments](https://help.shopify.com/en/manual/payments/shopify-payments/configuring-shopify-payments#deactivate-shopify-payments)
- [Close main Shopify Balance account](https://help.shopify.com/en/manual/finance/shopify-balance/managing-account/multiple-accounts#close-your-main-shopify-balance-account)
- [Shopify business entities](https://help.shopify.com/en/manual/your-account/business-entities)
- [Updating Shopify Payments business details](https://help.shopify.com/en/manual/payments/shopify-payments/configuring-shopify-payments#updating-business-and-owner-details-for-shopify-payments)

Owner is unsure whether a Texas permit exists. Given the verified Texas business location and planned taxable merchandise, Texas permit requirements generally apply; confirm the actual entity/registrations with the Comptroller or accountant. Shopify can calculate/collect configured tax, while registration and filing/remittance remain the merchant's responsibility unless an eligible filing service is separately activated. Printful's supplier tax charges are a separate transaction; valid resale certificates can affect those charges. No registration, resale certificate or tax setting was submitted.

- [Texas permit requirements](https://comptroller.texas.gov/help/sales-tax-registration/requirements.php)
- [Shopify US tax setup](https://help.shopify.com/en/manual/taxes/us/us-tax-setup)
- [Shopify tax responsibilities](https://help.shopify.com/en/manual/taxes)
- [Shopify automated filing setup](https://help.shopify.com/en/manual/taxes/shopify-tax/automated-filing/setup): October 11 official documentation says automated filing is closed to new enrollment and applies only to stores already enrolled. No bakery enrollment has been verified. Calculation/collection can be configured after registration review, but a separate filing/remittance owner or service is required unless existing enrollment is established; Shopify Tax does not substitute for Texas registration or the letter's franchise-tax obligations.
- [Printful sales tax](https://help.printful.com/hc/en-us/articles/50264697020817-How-does-sales-tax-affect-me)
- [Shopify launch testing](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-prepare-for-launch)

## Lifecycle and closeout

- Original checkout: main, e9730f346a68a221e00f4633fc931d8eeabbe5e1; origin https://github.com/sourdoughhousebakery/sourdough-house-web.git. Baseline clean. No source branch, worktree, preview server, order or provider product created by this task.
- Disposition: requested USA-only and automatic-confirmation settings accepted and verified; public launch deferred for owner inputs and controlled testing. Local documentation is retained for Matt's review, with no commit/push/deployment performed because no source release was approved.
- Existing worktrees preserved unchanged: codex/shopify-theme (registered at missing /private/tmp/sdh-shopify-theme), codex/merch-preview, codex/merch-store, codex/shop-template-alignment and codex/shopify-color-swatch-correction. Ownership/disposition are outside this task; Matt should review recovery/integration separately. No pruning or deletion performed.
- Storefront audit line removed; empty cart verified. The temporary theme-editor tab was closed after save. Existing Printful/Shopify tabs are retained for owner handoff; task-created storefront preview tab may be closed after verification.
- Verification: live settings save/reload, customer-facing help/product readback, checkout country-menu check, public DNS/HTTPS and bakery-link inspection. No application code changed, so application tests were not run.
- Recovery: market can be restored by re-adding Canada to the same ID; Printful confirmation can be restored using the manual radio. Prior customer content is preserved in output/before-launch-2026-09-10/customer-content.json and store-content-readback.json, with the exact changes above recorded for reversal. Theme changes use the existing provider theme/history; the old /private/tmp source is absent and must not be treated as a current backup.
- Owner guide updated for USA-only/automatic processing; its existing September printable PDF remains historical and should be regenerated at final handoff.
