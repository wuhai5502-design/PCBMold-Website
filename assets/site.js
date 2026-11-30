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
  briefForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(briefForm);
    const email = String(data.get('email') || '').trim();
    const details = String(data.get('details') || '').trim();
    const body = ['Work email: ' + email, '', 'Project summary', details].join('\r\n');
    const subject = 'Project inquiry - ' + email;
    const draftUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=sales@pcbmold.com&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    const opened = window.open(draftUrl, '_blank');
    if (opened) opened.opener = null;
    const result = briefForm.querySelector('[data-form-result]');
    if (!result) return;
    result.textContent = '';
    if (opened) {
      result.appendChild(document.createTextNode('Thank you. Your email draft is ready in a new tab. Please press Send. We will reply within 24 hours.'));
    } else {
      result.appendChild(document.createTextNode('Thank you. Your browser blocked the new tab. Please use this link to send your email. We will reply within 24 hours. '));
      const fallback = document.createElement('a');
      fallback.href = draftUrl;
      fallback.target = '_blank';
      fallback.rel = 'noopener';
      fallback.textContent = 'Open the email draft here';
      result.appendChild(fallback);
    }
  });
}
