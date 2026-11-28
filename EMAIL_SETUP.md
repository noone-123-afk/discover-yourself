# Workbook email Worker setup

This Worker accepts a generated PDF from the Discover Yourself Pages site and emails it only to the platform supervisor. It does not send the PDF to the participant and does not store a server-side copy.

## Deploy

1. In Cloudflare, open **Workers & Pages** and select the existing Worker `discover-yourself-mailer`.
2. Select **Edit Code**, replace the starter code with the contents of `cloudflare/worker.js`, and select **Deploy**.
3. In **Settings → Variables and Secrets**, add these values as **Secret** bindings:
   - `RESEND_API_KEY`: a Resend API key with sending access.
   - `TURNSTILE_SECRET_KEY`: the secret key for a Turnstile widget configured for `noone-123-afk.github.io`.
4. The Worker endpoint is `https://discover-yourself-mailer.one497303.workers.dev/send-book`.

The sender is currently Resend's `onboarding@resend.dev` testing sender, and the recipient is fixed in the Worker as `one497303@gmail.com`. Keep the Resend account registered to that same recipient for the testing configuration. For production use, verify a sending domain in Resend.

## Turnstile site key

The Turnstile **site key** is public and is configured in `index.html` as `window.TURNSTILE_SITE_KEY`. Do not put the Turnstile secret or Resend API key in the website or GitHub repository. Send the public site key to the maintainer so it can be placed in the site; add the secret key directly to Cloudflare as described above.

## Data flow

After a participant completes the assessment, the site creates a PDF in their browser. If they consented before starting, the site requests human verification and sends the PDF to this Worker. The Worker verifies consent and Turnstile, then sends the attachment through Resend to the fixed supervisor address. If the participant did not consent earlier, the report page offers a separate opt-in and send action. The Worker rejects requests from origins other than the GitHub Pages site.

The PDF includes the participant's selected item responses and the generated reflective workbook. These are personal data. Review the site's privacy notice and obtain explicit consent before sending.
