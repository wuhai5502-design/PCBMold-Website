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
  if (button) button.disabled = false;

  briefForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(briefForm);
    const email = String(data.get('email') || '').trim();
    const details = String(data.get('details') || '').trim();
    const body = ['Work email: ' + email, '', 'Project summary', details].join('\r\n');
    const subject = 'Project inquiry - ' + email;
    const mailto = 'mailto:sales@pcbmold.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    const result = briefForm.querySelector('[data-brief-result]');
    if (result) result.textContent = 'Your email app will open. Please send the prepared email to reach us.';
    window.location.href = mailto;
  });
}
