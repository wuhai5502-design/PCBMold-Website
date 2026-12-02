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
    window.dataLayer.push({ event: 'quote_submit', project_type: typeField ? typeField.value : '' });
    if (emailField && replyField) replyField.value = emailField.value.trim();
    if (button) {
      button.disabled = true;
      button.textContent = 'Sending...';
    }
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
