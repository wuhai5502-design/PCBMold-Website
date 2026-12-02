'use strict';

window.dataLayer = window.dataLayer || [];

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
  const typeField = briefForm.querySelector('[name="project_type"]');
  const subjectField = briefForm.querySelector('[name="_subject"]');
  const emailField = briefForm.querySelector('[name="email"]');
  const replyField = briefForm.querySelector('[name="_replyto"]');
  const button = briefForm.querySelector('[data-send-brief]');
  const successPanel = document.querySelector('[data-form-success]');
  const sendAnother = document.querySelector('[data-send-another]');
  const resultNote = briefForm.querySelector('[data-form-result]');
  const originalButton = button ? button.innerHTML : '';
  let submitted = false;
  let submitTimer = null;
  const frame = document.createElement('iframe');
  frame.name = 'quote-submit-frame';
  frame.title = 'Quote form submission';
  frame.hidden = true;
  frame.setAttribute('aria-hidden', 'true');
  document.body.appendChild(frame);
  briefForm.target = frame.name;

  const showSuccess = () => {
    if (!successPanel || !successPanel.hidden) return;
    if (submitTimer) clearTimeout(submitTimer);
    briefForm.hidden = true;
    successPanel.hidden = false;
    successPanel.focus({ preventScroll: true });
    successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.dataLayer.push({ event: 'quote_success' });
  };

  frame.addEventListener('load', () => {
    if (submitted) showSuccess();
  });

  if (sendAnother) {
    sendAnother.addEventListener('click', () => {
      if (!successPanel) return;
      successPanel.hidden = true;
      briefForm.hidden = false;
      briefForm.reset();
      submitted = false;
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

  briefForm.addEventListener('submit', () => {
    submitted = true;
    window.dataLayer.push({ event: 'quote_submit', project_type: typeField ? typeField.value : '' });
    if (emailField && replyField) replyField.value = emailField.value.trim();
    if (resultNote) {
      resultNote.classList.remove('form-error');
      resultNote.textContent = 'We will reply within 24 hours after receiving your inquiry.';
    }
    if (button) {
      button.disabled = true;
      button.textContent = 'Sending...';
    }
    if (submitTimer) clearTimeout(submitTimer);
    submitTimer = setTimeout(() => {
      if (!successPanel || !successPanel.hidden) return;
      if (button) {
        button.disabled = false;
        button.innerHTML = originalButton;
      }
      if (resultNote) {
        resultNote.textContent = 'We could not confirm the submission yet. Please wait a moment, or email sales@pcbmold.com.';
        resultNote.classList.add('form-error');
      }
    }, 15000);
  });
}


document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  if (link.href.startsWith('https://wa.me/')) {
    window.dataLayer.push({ event: 'whatsapp_click', page: location.pathname });
  } else if (link.href.startsWith('mailto:')) {
    window.dataLayer.push({ event: 'email_click', page: location.pathname });
  }
});
