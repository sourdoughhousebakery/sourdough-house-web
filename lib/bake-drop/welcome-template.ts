export const WELCOME_EMAIL_SUBJECT = "Welcome to the Sourdough House Bakery Bake Drop List 🥖";
export const WELCOME_EMAIL_PREVIEW = "You're in—here's how our bi-weekly Double Oak porch pickups work.";
export const WELCOME_EMAIL_FROM = "Sourdough House Bakery <info@sourdoughhousebakery.com>";
export const WELCOME_EMAIL_REPLY_TO = "info@sourdoughhousebakery.com";

const SITE_URL = "https://www.sourdoughhousebakery.com";
const MENU_URL = "https://www.sourdoughhousebakery.com/menu";
const INSTAGRAM_URL = "https://www.instagram.com/sourdoughhousebakery2026/";
const HOTPLATE_URL = "https://hotplate.com/sourdoughhouse43";
const LOGO_URL = "https://www.sourdoughhousebakery.com/brand/logo-sourdough-house-bakery-copper.png";

const BODY_FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const HEADING_FONT = "Georgia, 'Times New Roman', serif";

export type WelcomeEmailContent = {
  html: string;
  text: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderBakeDropWelcomeEmail(unsubscribeUrl: string): WelcomeEmailContent {
  const safeUnsubscribeUrl = escapeHtml(unsubscribeUrl);

  const html = `<!DOCTYPE html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${WELCOME_EMAIL_SUBJECT}</title>
  </head>
  <body lang="en" dir="ltr" bgcolor="#F3ECE1" style="margin:0;padding:0;background-color:#F3ECE1;">
    <div lang="en" dir="ltr">
      <div style="display:none;font-size:1px;color:#F3ECE1;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
        ${WELCOME_EMAIL_PREVIEW}
      </div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F3ECE1" style="background-color:#F3ECE1;margin:0;padding:0;width:100%;">
        <tr>
          <td align="center" bgcolor="#F3ECE1" style="background-color:#F3ECE1;padding:24px 12px;">
            <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#FAF6F0" style="width:100%;max-width:600px;background-color:#FAF6F0;border:1px solid #E4D7C5;border-radius:10px;overflow:hidden;">
              <tr>
                <td bgcolor="#8F4F28" height="4" style="background-color:#8F4F28;height:4px;line-height:4px;font-size:0;">&nbsp;</td>
              </tr>
              <tr>
                <td align="center" bgcolor="#FAF6F0" style="background-color:#FAF6F0;padding:28px 28px 8px 28px;">
                  <img src="${LOGO_URL}" alt="Sourdough House Bakery" width="176" height="140" border="0" style="display:block;margin:0 auto;" />
                  <p style="margin:16px 0 0 0;font-family:${BODY_FONT};font-size:11px;line-height:1.4;letter-spacing:0.12em;text-transform:uppercase;color:#8F4F28;">DOUBLE OAK, TEXAS</p>
                </td>
              </tr>
              <tr>
                <td bgcolor="#FAF6F0" style="background-color:#FAF6F0;padding:20px 32px 8px 32px;">
                  <h1 style="margin:0 0 16px 0;font-family:${HEADING_FONT};font-size:26px;line-height:1.3;color:#2C1F17;font-weight:normal;">Hi neighbor,</h1>
                  <p style="margin:0 0 20px 0;font-family:${BODY_FONT};font-size:15px;line-height:1.6;color:#3B2B21;">Thanks for joining the Bake Drop List! We're Mindy and Ray, baking small-batch sourdough loaves, sweet rolls, scones, cookies, and brownies right from our Double Oak home kitchen.</p>
                </td>
              </tr>
              <tr>
                <td bgcolor="#FAF6F0" style="background-color:#FAF6F0;padding:0 32px 20px 32px;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F4EDE2" style="width:100%;background-color:#F4EDE2;border:1px solid #E4D7C5;border-radius:8px;">
                    <tr>
                      <td bgcolor="#F4EDE2" style="background-color:#F4EDE2;padding:16px 18px;">
                        <p style="margin:0 0 12px 0;font-family:${BODY_FONT};font-size:11px;line-height:1.4;font-weight:bold;letter-spacing:0.12em;text-transform:uppercase;color:#8F4F28;">WHAT TO EXPECT</p>
                        <p style="margin:0 0 10px 0;font-family:${BODY_FONT};font-size:15px;line-height:1.6;color:#3B2B21;">• Bi-weekly bake drops: We bake every other Saturday for morning porch pickup in Double Oak.</p>
                        <p style="margin:0 0 10px 0;font-family:${BODY_FONT};font-size:15px;line-height:1.6;color:#3B2B21;">• Early heads-up: We'll email you when pre-orders open and send a quick reminder before the menu closes.</p>
                        <p style="margin:0;font-family:${BODY_FONT};font-size:15px;line-height:1.6;color:#3B2B21;">• Want text alerts too? You can join our SMS drop reminders anytime on Hotplate at <a href="${HOTPLATE_URL}" style="color:#8F4F28;text-decoration:underline;">hotplate.com/sourdoughhouse43</a>.</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td bgcolor="#FAF6F0" style="background-color:#FAF6F0;padding:0 32px 8px 32px;">
                  <p style="margin:0 0 20px 0;font-family:${BODY_FONT};font-size:15px;line-height:1.6;color:#3B2B21;">In the meantime, feel free to browse our full menu anytime at <a href="${SITE_URL}" style="color:#8F4F28;text-decoration:underline;">sourdoughhousebakery.com</a>.</p>
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td align="center" bgcolor="#A9432C" style="background-color:#A9432C;border-radius:8px;">
                        <a href="${MENU_URL}" style="display:inline-block;padding:13px 28px;font-family:${BODY_FONT};font-size:15px;line-height:1.2;font-weight:bold;color:#FFFFFF;text-decoration:none;border-radius:8px;">Browse the Full Menu →</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td bgcolor="#FAF6F0" style="background-color:#FAF6F0;padding:24px 32px 28px 32px;">
                  <p style="margin:0 0 4px 0;font-family:${BODY_FONT};font-size:15px;line-height:1.6;color:#3B2B21;">See you on the porch soon,</p>
                  <p style="margin:0 0 4px 0;font-family:${HEADING_FONT};font-size:18px;line-height:1.4;color:#2C1F17;"><strong>Mindy &amp; Ray</strong></p>
                  <p style="margin:0 0 4px 0;font-family:${BODY_FONT};font-size:15px;line-height:1.6;color:#3B2B21;">Sourdough House Bakery · Double Oak, TX</p>
                  <p style="margin:0;font-family:${HEADING_FONT};font-size:15px;line-height:1.6;color:#3B2B21;font-style:italic;">Baked with a little magic.</p>
                </td>
              </tr>
              <tr>
                <td bgcolor="#F4EDE2" style="background-color:#F4EDE2;border-top:1px solid #E4D7C5;padding:18px 32px 24px 32px;">
                  <p style="margin:0 0 10px 0;font-family:${BODY_FONT};font-size:12px;line-height:1.6;color:#7A6556;">
                    <a href="${SITE_URL}" style="color:#8F4F28;text-decoration:underline;">sourdoughhousebakery.com</a>
                    &nbsp;·&nbsp;
                    <a href="${INSTAGRAM_URL}" style="color:#8F4F28;text-decoration:underline;">Instagram</a>
                    &nbsp;·&nbsp;
                    <a href="${HOTPLATE_URL}" style="color:#8F4F28;text-decoration:underline;">Hotplate</a>
                    &nbsp;·&nbsp;
                    <a href="${safeUnsubscribeUrl}" style="color:#8F4F28;text-decoration:underline;">Unsubscribe</a>
                  </p>
                  <p style="margin:0;font-family:${BODY_FONT};font-size:12px;line-height:1.6;color:#7A6556;">You're receiving this because you signed up at <a href="${SITE_URL}" style="color:#8F4F28;text-decoration:underline;">sourdoughhousebakery.com</a>. Unsubscribe anytime <a href="${safeUnsubscribeUrl}" style="color:#8F4F28;text-decoration:underline;">here</a>.</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>`;

  const text = [
    WELCOME_EMAIL_PREVIEW,
    "",
    "Hi neighbor,",
    "",
    "Thanks for joining the Bake Drop List! We're Mindy and Ray, baking small-batch sourdough loaves, sweet rolls, scones, cookies, and brownies right from our Double Oak home kitchen.",
    "",
    "WHAT TO EXPECT",
    "- Bi-weekly bake drops: We bake every other Saturday for morning porch pickup in Double Oak.",
    "- Early heads-up: We'll email you when pre-orders open and send a quick reminder before the menu closes.",
    "- Want text alerts too? You can join our SMS drop reminders anytime on Hotplate at hotplate.com/sourdoughhouse43.",
    "",
    "In the meantime, feel free to browse our full menu anytime at sourdoughhousebakery.com.",
    "Browse the Full Menu: https://www.sourdoughhousebakery.com/menu",
    "",
    "See you on the porch soon,",
    "Mindy & Ray",
    "Sourdough House Bakery · Double Oak, TX",
    "Baked with a little magic.",
    "",
    "sourdoughhousebakery.com · Instagram · Hotplate",
    SITE_URL,
    INSTAGRAM_URL,
    HOTPLATE_URL,
    "",
    "You're receiving this because you signed up at sourdoughhousebakery.com. Unsubscribe anytime here:",
    unsubscribeUrl
  ].join("\n");

  return { html, text };
}
