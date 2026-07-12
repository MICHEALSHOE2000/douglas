# Voltura lead automation

## Production workflow

1. The website POSTs the evaluation to the webhook URL.
2. The automation creates a lead in Airtable with status `New`.
3. The homeowner receives an immediate confirmation by SMS and email.
4. Doug receives an SMS/email containing the service, ZIP code, problem and contact preference.
5. After 15 minutes, the workflow checks Airtable. If the status is still `New`, it alerts Doug again.
6. After 24 hours, an uncontacted lead receives a helpful follow-up.
7. When status changes to `Job Complete`, a separate automation requests a Google review.

## Required accounts

- Netlify (site and form fallback)
- Airtable (CRM)
- n8n or Make (automation engine)
- Twilio (SMS, with documented customer consent) or an equivalent provider
- Resend, Gmail, or Outlook (email)

## Airtable fields

`Lead ID`, `Created At`, `First Name`, `Last Name`, `Phone`, `Email`, `Service`, `Property Type`, `ZIP`, `Details`, `Contact Preference`, `Best Time`, `Source`, `Landing Page`, `Status`, `Owner`, `Last Contacted`, `Next Action`, `Appointment Date`, `Estimated Value`, `Won Revenue`.

Status options: `New`, `Attempted Contact`, `Qualified`, `Evaluation Booked`, `Estimate Sent`, `Won`, `Lost`, `Job Complete`.

## Connect the website

Set `window.VOLTURA_WEBHOOK_URL` to the production webhook URL before `/src/main.js` loads. Leave it blank for Netlify Forms fallback. Never put API keys in browser code.

## Messages

Customer confirmation:

> Thanks, {{first_name}}. Voltura received your request about {{service}}. Doug will review the details and contact you shortly from (559) 770-5993. Reply STOP to opt out.

Internal alert:

> New Voltura lead: {{first_name}} {{last_name}}, {{service}}, {{zip}}, prefers {{contact_preference}}. {{phone}}. Issue: {{details}}

24-hour follow-up (only if the lead has not opted out):

> Hi {{first_name}}, this is Voltura following up on your {{service}} request. If you can share a photo or equipment model, reply here and we’ll review it before speaking. Reply STOP to opt out.

## Compliance and launch checks

- Obtain Voltura’s written approval for all claims, contact information and messages.
- Publish a privacy policy and document SMS consent.
- Configure STOP handling and suppression before enabling automated SMS.
- Confirm contractor-license display requirements with the business.
- Test with internal contact details before using real customer information.
- Claim/verify the Google Business Profile using accurate business details; do not create duplicates.
