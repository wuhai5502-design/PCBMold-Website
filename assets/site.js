'use strict';

window.dataLayer = window.dataLayer || [];

// Carry only a recognized source label between local pages. No cookies or storage.
const sources = new Map(Object.entries({
  'chatgpt.com':'ChatGPT', 'chat.openai.com':'ChatGPT', 'perplexity.ai':'Perplexity',
  'copilot.microsoft.com':'Copilot', 'gemini.google.com':'Gemini', 'claude.ai':'Claude',
  'google.com':'Google', 'bing.com':'Bing'
}));
const incoming = new URLSearchParams(location.search);
const refHost = document.referrer ? new URL(document.referrer).hostname : '';
const sourceLabel = [incoming.get('utm_source'), incoming.get('via'), refHost]
  .map(v => sources.get((v || '').toLowerCase().replace(/^www\./,'')))
  .find(Boolean);
if (sourceLabel && /^https?:$/.test(location.protocol)) {
  window.dataLayer.push({ event:'discovery_source', source_label:sourceLabel });
  const key = [...sources].find(pair => pair[1] === sourceLabel)[0];
  document.querySelectorAll('a[href]').forEach(a => {
    if (a.origin !== location.origin || !a.pathname.endsWith('.html') || a.pathname === location.pathname) return;
    const url = new URL(a.href);
    url.searchParams.set('via', key);
    a.href = url.href;
  });
}


if (location.hostname === 'pcbmold.com') {
  location.replace('https://www.pcbmold.com' + location.pathname + location.search + location.hash);
}

document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

if (menu && navigation) {
  menu.hidden = false;
  const setOpen = open => {
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  };
  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menu.focus();
    }
  });
}

const briefForm = document.querySelector('[data-project-brief]');

if (briefForm) {
  const sourceField = briefForm.querySelector('[name="discovery_source"]');
  if (sourceField && sourceLabel) sourceField.value = sourceLabel;
  const typeField = briefForm.querySelector('[name="project_type"]');
  const subjectField = briefForm.querySelector('[name="subject"]');
  const emailField = briefForm.querySelector('[name="email"]');
  const button = briefForm.querySelector('[data-send-brief]');
  const successPanel = document.querySelector('[data-form-success]');
  const errorPanel = document.querySelector('[data-form-error]');
  const errorMail = document.querySelector('[data-error-mail]');
  const errorWhatsApp = document.querySelector('[data-error-whatsapp]');
  const sendAnother = document.querySelector('[data-send-another]');
  const resultNote = briefForm.querySelector('[data-form-result]');
  const originalButton = button ? button.innerHTML : '';
  let submitting = false;

  const typeLabel = () => typeField && typeField.selectedIndex > 0 ? typeField.options[typeField.selectedIndex].text : '';
  const fieldValue = name => {
    const el = briefForm.querySelector('[name="' + name + '"]');
    return el ? el.value.trim() : '';
  };
  const summary = () => {
    const lines = [
      'Project type: ' + (fieldValue('project_type') || 'Not specified'),
      'Starting point: ' + fieldValue('stage'),
      'Scope: ' + scope(),
      'Name: ' + fieldValue('contact_name'),
      'Country: ' + fieldValue('country'),
      'Email: ' + fieldValue('email'),
      'Company: ' + (fieldValue('company') || 'Not specified'),
      'Quantity: ' + (fieldValue('quantity') || 'Not specified'),
      'Target date: ' + (fieldValue('target_date') || 'Not specified'),
      '',
      fieldValue('details')
    ];
    if (fieldValue('discovery_source')) lines.push('Source: ' + fieldValue('discovery_source'));
    if (briefForm.elements.nda.checked) lines.push('', 'NDA required before files are shared.');
    return lines.join('\n');
  };

  const showSuccess = () => {
    if (!successPanel) return;
    if (errorPanel) errorPanel.hidden = true;
    briefForm.hidden = true;
    successPanel.hidden = false;
    successPanel.focus({ preventScroll: true });
    successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.dataLayer.push({ event: 'quote_success', source_label: sourceField?.value || 'Unspecified' });
  };

  const showError = () => {
    if (errorPanel) {
      const body = encodeURIComponent(summary());
      const subject = encodeURIComponent('Project inquiry from PCBMold website');
      if (errorMail) errorMail.href = 'mailto:sales@pcbmold.com?subject=' + subject + '&body=' + body;
      if (errorWhatsApp) errorWhatsApp.href = 'https://wa.me/8613927498231?text=' + body;
      errorPanel.hidden = false;
    }
    if (button) {
      button.disabled = false;
      button.innerHTML = originalButton;
    }
    if (resultNote) {
      resultNote.textContent = 'The form service did not confirm the send. Use the direct email or WhatsApp buttons below.';
      resultNote.classList.add('form-error');
    }
    window.dataLayer.push({ event: 'quote_error' });
  };

  if (sendAnother) {
    sendAnother.addEventListener('click', () => {
      if (successPanel) successPanel.hidden = true;
      if (errorPanel) errorPanel.hidden = true;
      briefForm.hidden = false;
      briefForm.reset();
      started = false;
      typeField.dispatchEvent(new Event('change'));
      if (button) {
        button.disabled = false;
        button.innerHTML = originalButton;
      }
      if (resultNote) {
        resultNote.classList.remove('form-error');
        resultNote.textContent = 'We will reply within 24 hours after receiving your inquiry.';
      }
      briefForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  const modeMap = {
    enclosure: 'Enclosure design or molding',
    pcb: 'PCB fabrication and assembly',
    box: 'Box build assembly',
    assembly: 'Box build assembly',
    boxbuild: 'Box build assembly',
    new: 'Full product: PCB, enclosure and assembly',
    full: 'Full product: PCB, enclosure and assembly'
  };
  const params = incoming;
  if (params.get('product') === 'th01') {
    const details = briefForm.elements.details;
    if (!details.value) details.value = 'TH-01 prototype inquiry (temperature, humidity, O₂, CO and H₂S) — ';
  }
  const mode = params.get('mode');
  const requestedType = mode === 'files' ? '' : modeMap[mode] || modeMap[params.get('service')];
  if (['files','new','enclosure'].includes(mode)) briefForm.elements.stage.value = mode;
  const scope = () => Array.from(briefForm.querySelectorAll('[data-scope]:checked'), input => input.value).join(', ');
  let started = false;
  briefForm.addEventListener('input', () => {
    if (!started) window.dataLayer.push({event:'quote_start'});
    started = true;
  });

  if (typeField && requestedType) {
    typeField.value = requestedType;
    if (subjectField) subjectField.value = 'New project inquiry: ' + typeLabel();
  }
  if (typeField && subjectField) {
    typeField.addEventListener('change', () => {
      subjectField.value = typeLabel() ? 'New project inquiry: ' + typeLabel() : 'New project inquiry from PCBMold website';
    });
  }

  briefForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitting) return;
    submitting = true;
    window.dataLayer.push({ event: 'quote_submit', project_type: typeField ? typeField.value : '' });
    if (resultNote) {
      resultNote.classList.remove('form-error');
      resultNote.textContent = 'Sending your inquiry...';
    }
    if (errorPanel) errorPanel.hidden = true;
    if (button) {
      button.disabled = true;
      button.textContent = 'Sending...';
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const data = new FormData(briefForm);
      data.delete('redirect');
      if (!sourceField?.value) data.delete('discovery_source');
      if (scope()) data.set('requested_services', scope());
      const response = await fetch(briefForm.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        signal: controller.signal
      });
      const payload = await response.json().catch(() => ({}));
      const accepted = payload && (payload.success === true || payload.success === 'true');
      if (!response.ok || !accepted) {
        throw new Error(payload && payload.message ? payload.message : 'The form service did not accept the submission.');
      }
      if (resultNote) resultNote.textContent = 'We will reply within 24 hours after receiving your inquiry.';
      showSuccess();
    } catch (error) {
      showError();
    } finally {
      clearTimeout(timer);
      submitting = false;
    }
  });
}

document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  if (link.pathname.endsWith('/request-a-quote.html')) {
    window.dataLayer.push({event:'quote_click', page:location.pathname});
  } else if (link.href.startsWith('https://wa.me/')) {
    window.dataLayer.push({ event: 'whatsapp_click', page: location.pathname });
  } else if (link.href.startsWith('mailto:')) {
    window.dataLayer.push({ event: 'email_click', page: location.pathname });
  }
});

const slug = location.pathname.split('/').pop();
if (['th-01-temperature-humidity-logger.html','compact-iot-controller.html','contact-card-reader.html','usb-fingerprint-reader.html'].includes(slug)) {
  window.dataLayer.push({event:'case_view',page:location.pathname});
}
if (['pcb-assembly.html','box-build-assembly.html','custom-electronics-enclosures.html','prototype-pcb-assembly.html'].includes(slug)) {
  window.dataLayer.push({event:'service_view',page:location.pathname});
}
