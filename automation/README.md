# J R Electric lead automation guide

## Production workflow

1. The website submits an estimate request through Netlify Forms or the configured `window.JRE_CONFIG.formEndpoint` webhook.
2. The automation creates a lead record with status `New`.
3. Internal notifications should include name, phone, email, ZIP code, requested service, urgency, message and page/UTM attribution.
4. Follow-up automation should use `Lead status` and `Next follow-up date` so new same-day requests are not missed.

## Suggested accounts

- Netlify Forms, Formspree or another form provider.
- Airtable or Google Sheets for lead tracking.
- Zapier, Make or n8n for routing and reminders.
- Email or SMS providers only after consent and opt-out handling are documented.

## Lead fields

`Submitted At`, `First Name`, `Last Name`, `Phone`, `Email`, `ZIP`, `Service`, `Urgency`, `Message`, `Page URL`, `UTM Source`, `UTM Medium`, `UTM Campaign`, `Lead Status`, `Next Follow-Up Date`.

Status options: `New`, `Attempted Contact`, `Qualified`, `Estimate Scheduled`, `Estimate Sent`, `Won`, `Lost`.

## Connect the website

Set `window.JRE_CONFIG.formEndpoint` to the production webhook URL before `/src/main.js` loads. Leave it blank for Netlify Forms fallback. Never put API keys in browser code.

## Compliance and launch checks

- Confirm all public business details with J R Electric.
- Publish a privacy policy and document consent language.
- Configure STOP handling before enabling automated SMS.
- Confirm contractor-license display requirements with the business.
- Add a verified Google Business Profile URL and map embed only after verification.
