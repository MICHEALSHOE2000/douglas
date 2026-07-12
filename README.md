# J R Electric website

A responsive, conversion-focused local-service website for J R Electric, a licensed electrical contractor serving Visalia and Tulare County, California.

## Run locally

```bash
npm install
npm run dev
```

## Central business details

The editable business details are centralized in `business.config.json`. The current static HTML/JS uses the same values, so update that config first and mirror confirmed changes into the page metadata before launch:

- Business name: J R Electric
- Phone: (559) 901-8858
- Phone link: `tel:+15599018858`
- License: California C-10 Electrical Contractor #1141870
- Service area: Visalia and Tulare County, California

Update these values before launch if J R Electric confirms different public details.

## Form endpoint and lead routing

The estimate form uses Netlify Forms by default. To send leads to Formspree, Zapier, Make, n8n or a custom endpoint, set the endpoint before `/src/main.js` loads:

```html
<script>
  window.JRE_CONFIG = { formEndpoint: 'https://example.com/your-webhook' };
</script>
```

Never place private API keys in browser code. Use a webhook, serverless function or form provider to route submissions securely.

## Documented lead object

The JavaScript prepares a lead object with:

- Submitted date and time
- Name
- Phone
- Email
- ZIP code
- Requested service
- Urgency
- Message
- Page URL
- UTM source
- UTM medium
- UTM campaign
- Lead status
- Next follow-up date

## CRM and automation options

If the project has no backend, connect the form provider or webhook to one of these tools:

1. Airtable or Google Sheets for a simple lead table.
2. Zapier, Make or n8n to create the record and send internal notifications.
3. A compliant email/SMS provider only after J R Electric confirms consent language and opt-out handling.
4. A follow-up workflow that checks `Lead status` and `Next follow-up date` so same-day and missed-call leads are not forgotten.

## Items J R Electric should confirm before launch

- Final form destination and notification recipients.
- Any additional confirmed service cities beyond Visalia and Tulare County.
- Privacy policy content and preferred legal language.
- Verified Google Business Profile URL and map embed before enabling the disabled reviews/map component.
- Any official logo, photography, or tracking IDs.
