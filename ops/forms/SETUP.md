# Enquiry form: setup steps for Jawad

The form at `/start/` sends each entry to a small Cloudflare Pages Function. The function checks it and passes it to a Google Apps Script in your Google Workspace account. The script adds a row to a Google Sheet and emails `hello@dataceam.com`.

Until steps 1 to 3 are done, the form shows "Sorry, that didn't send" and stores nothing.

Never paste any of these values into the chat, the repo or a commit. They go only where each step says.

## 1. Google Sheet and script (about 5 minutes)

Sign in to Google as `hello@dataceam.com`.

1. Create a new Google Sheet. Name it "Dataceam enquiries". Keep it private (don't share it).
2. In the Sheet: Extensions → Apps Script.
3. Delete the sample code. Paste the whole of `ops/forms/apps-script.gs` and save.
4. Make up a long random secret (40 or more letters and digits; a password manager can generate one).
5. In Apps Script: Project Settings (gear icon) → Script Properties → Add script property. Property `FORM_SHARED_SECRET`, value: your secret. Save.
6. Deploy → New deployment → type "Web app". Execute as: **Me**. Who has access: **Anyone**. Deploy, and approve the permissions Google asks for (Sheets and sending email as you).
7. Copy the web app URL (it ends in `/exec`).

"Anyone" is needed so Cloudflare can reach the script. The script ignores every request that doesn't carry your secret.

If you later change the script, use Deploy → Manage deployments → Edit → Version "New version", so the URL stays the same.

## 2. Cloudflare Turnstile (about 2 minutes)

1. Cloudflare dashboard → Turnstile → Add widget.
2. Name "Dataceam enquiry form". Hostnames: `dataceam.com` and `dataceam-site.pages.dev`. Mode: Managed.
3. Copy the **site key** and the **secret key**.

## 3. Cloudflare Pages variables

Cloudflare dashboard → Workers & Pages → `dataceam-site` → Settings → Variables and Secrets. Add each one for **both Production and Preview**:

| Name | Type | Value |
|---|---|---|
| `PUBLIC_TURNSTILE_SITE_KEY` | Text | the Turnstile site key (this one is public) |
| `TURNSTILE_SECRET` | Secret | the Turnstile secret key |
| `APPS_SCRIPT_URL` | Secret | the web app URL from step 1.7 |
| `FORM_SHARED_SECRET` | Secret | the secret you made up in step 1.4 |

All four must be set in both environments:
- If `TURNSTILE_SECRET` is missing, the form still works but only the hidden trap field stops spam.
- If `TURNSTILE_SECRET` is set but `PUBLIC_TURNSTILE_SITE_KEY` is missing, the form refuses every entry.
- A build made on a laptop and uploaded by hand has no spam-check widget unless `PUBLIC_TURNSTILE_SITE_KEY` is set there too. Normal deploys through GitHub are not affected.

Then redeploy: Deployments → latest deployment of the branch → Retry deployment. The site key is read when the site is built, so a redeploy is required.

## 4. Test

On the preview URL (from the PR), on your phone:

1. Open `/start/?src=ig`, send one company entry and one partner entry.
2. Check the Sheet has two rows with the right path and source `ig`, and that two emails arrived ("Company enquiry: …", "Partner enquiry: …").
3. Delete the test rows.

## 5. After go-live

- Instagram bio link: `https://dataceam.com/start/?src=ig`. Other source labels that are accepted: `site`, `x`, `fb`. Anything else is stored as `site`.
- Submit `https://dataceam.com/sitemap-index.xml` in Google Search Console.
- Once a month: delete rows whose last exchange was more than 12 months ago, unless an introduction is still in progress (the privacy policy promises this), and delete a row whenever someone asks.
- The Sheet is the record. If Gmail can't send the notice email (for example a daily limit), the row is still saved, so look at the Sheet now and then, not only the inbox.

## Switching the form off

Remove `APPS_SCRIPT_URL` from the Pages variables and redeploy. The form then refuses every entry and asks people to email instead.
