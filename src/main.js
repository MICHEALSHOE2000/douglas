const business = {
  name: 'J R Electric',
  phoneDisplay: '(559) 901-8858',
  phoneHref: 'tel:+15599018858',
  formEndpoint: window.JRE_CONFIG?.formEndpoint || ''
};

const pushEvent = (event, details = {}) => {
  window.dataLayer?.push({ event, ...details });
  window.gtag?.('event', event, details);
};

document.querySelectorAll('[data-analytics]').forEach((element) => {
  element.addEventListener('click', () => pushEvent(element.dataset.analytics, { label: element.textContent.trim() }));
});

document.querySelectorAll('.service-grid article').forEach((card) => {
  card.addEventListener('click', () => pushEvent('service_card_click', { service: card.querySelector('h3')?.textContent || '' }));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      card.click();
    }
  });
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primaryNav');
menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('is-open', !isOpen);
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
}));

const form = document.querySelector('#leadForm');
const message = document.querySelector('#formMessage');
const submit = form?.querySelector('.submit');
const params = new URLSearchParams(window.location.search);

const setHiddenValue = (name, value) => {
  const field = form?.elements.namedItem(name);
  if (field) field.value = value;
};

setHiddenValue('page_url', window.location.href);
setHiddenValue('utm_source', params.get('utm_source') || '');
setHiddenValue('utm_medium', params.get('utm_medium') || '');
setHiddenValue('utm_campaign', params.get('utm_campaign') || '');

let started = false;
form?.addEventListener('input', () => {
  if (!started) {
    started = true;
    pushEvent('form_start');
  }
});

const showFormMessage = (text, type) => {
  message.textContent = text;
  message.className = `form-message ${type}`;
};

const validate = () => {
  const fields = [...form.querySelectorAll('input:not([type="hidden"]), select, textarea')];
  for (const field of fields) {
    if (!field.checkValidity()) {
      field.reportValidity();
      field.focus();
      showFormMessage(field.validationMessage || 'Please complete all required fields.', 'error');
      pushEvent('form_error', { field: field.name });
      return false;
    }
  }
  return true;
};

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!validate()) return;

  const now = new Date();
  setHiddenValue('submitted_at', now.toISOString());
  setHiddenValue('next_follow_up_date', '');

  const data = new FormData(form);
  const lead = {
    submittedDateTime: data.get('submitted_at'),
    name: `${data.get('first_name')} ${data.get('last_name')}`.trim(),
    phone: data.get('phone'),
    email: data.get('email'),
    zipCode: data.get('zip'),
    requestedService: data.get('service'),
    urgency: data.get('urgency'),
    message: data.get('message'),
    pageUrl: data.get('page_url'),
    utmSource: data.get('utm_source'),
    utmMedium: data.get('utm_medium'),
    utmCampaign: data.get('utm_campaign'),
    leadStatus: data.get('lead_status'),
    nextFollowUpDate: data.get('next_follow_up_date')
  };

  submit.disabled = true;
  submit.textContent = 'Submitting…';
  showFormMessage('', '');

  try {
    if (business.formEndpoint) {
      await fetch(business.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) });
    } else {
      await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString() });
    }
    showFormMessage(`Thank you. Your request has been received. For urgent same-day availability, call ${business.phoneDisplay}.`, 'success');
    pushEvent('form_submit', { service: lead.requestedService, urgency: lead.urgency });
    form.reset();
    setHiddenValue('page_url', window.location.href);
  } catch (error) {
    submit.disabled = false;
    submit.textContent = 'Request My Estimate';
    showFormMessage(`Your request could not be sent. Please call ${business.phoneDisplay} as an alternative.`, 'error');
    pushEvent('form_error', { message: 'submission_failed' });
  }
});
