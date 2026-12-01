'use strict';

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
  const button = briefForm.querySelector('[data-send-brief]');
  const result = briefForm.querySelector('[data-form-result]');
  const originalLabel = button ? button.innerHTML : '';

  const typeField = briefForm.querySelector('[name="project_type"]');
  const subjectField = briefForm.querySelector('[name="_subject"]');
  const modeMap = {
    enclosure: 'enclosure',
    pcb: 'pcb',
    files: 'pcb',
    assembly: 'boxbuild',
    boxbuild: 'boxbuild',
    new: 'full',
    full: 'full'
  };
  const params = new URLSearchParams(location.search);
  const requestedType = modeMap[params.get('mode')] || modeMap[params.get('service')];
  const typeLabel = () => typeField && typeField.selectedIndex > 0 ? typeField.options[typeField.selectedIndex].text : '';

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
    if (!button || !result) return;

    const data = new FormData(briefForm);
    const email = String(data.get('email') || '').trim();
    const details = String(data.get('details') || '').trim();
    data.set('_replyto', email);

    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    button.textContent = 'Sending…';
    result.textContent = 'Sending your message...';

    try {
      const response = await fetch(briefForm.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data
      });
      let payload;
      try {
        payload = await response.json();
      } catch {
        throw new Error('The form service returned an unexpected response.');
      }
      if (!response.ok || (payload.ok !== true && payload.success !== 'true' && payload.success !== true)) {
        throw new Error(payload.message || 'The form service could not accept the message.');
      }

      briefForm.reset();
      result.textContent = 'Thank you. Your message has been sent. We will reply within 24 hours.';
    } catch (error) {
      const typeText = typeLabel();
      const body = ['Work email: ' + email, typeText ? 'Project type: ' + typeText : '', '', 'Project summary', details].join('\r\n');
      const mailto = 'mailto:sales@pcbmold.com?subject=' + encodeURIComponent('Project inquiry - ' + email) + '&body=' + encodeURIComponent(body);
      result.textContent = 'We could not send the form automatically. Please email us directly or use WhatsApp. We will reply within 24 hours. ';
      const fallback = document.createElement('a');
      fallback.href = mailto;
      fallback.textContent = 'Email us directly';
      result.appendChild(fallback);
    } finally {
      button.disabled = false;
      button.removeAttribute('aria-busy');
      button.innerHTML = originalLabel;
    }
  });
}
