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

for (const input of document.querySelectorAll('[data-file-check]')) {
  const status = document.querySelector('#file-state');
  input.addEventListener('change', () => {
    const files = Array.from(input.files);
    const limit = Number(input.dataset.maxCount);
    const fileSize = Number(input.dataset.maxSize);
    let error = '';
    if (files.length > limit) error = `Select up to ${limit} files.`;
    else if (files.some(file => file.size > fileSize)) error = `Each file must be ${fileSize / 1024 / 1024} MB or smaller.`;
    input.setCustomValidity(error);
    if (status) status.textContent = error || (files.length ? `${files.length} file${files.length === 1 ? '' : 's'} selected.` : '');
  });
}

const briefForm = document.querySelector('[data-project-brief]');

if (briefForm) {
  const parameters = new URLSearchParams(location.search);
  for (const key of ['mode', 'service']) {
    const select = briefForm.elements.namedItem(key);
    const desired = parameters.get(key);
    if (Array.from(select.options).some(option => option.value === desired)) {
      select.value = desired;
    }
  }

  const fieldNames = {
    mode: 'Starting point',
    service: 'Service',
    stage: 'Project stage',
    proto_qty: 'Prototype quantity',
    production_qty: 'Estimated production quantity',
    date_target: 'Target delivery date',
    name: 'Your name',
    email: 'Work email',
    company: 'Company',
    country: 'Country or region',
  };

  briefForm.querySelector('[data-download-brief]').disabled = false;
  briefForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(briefForm);
    const lines = ['PCBMold project brief', ''];
    for (const [key, label] of Object.entries(fieldNames)) {
      const control = briefForm.elements.namedItem(key);
      const value = control instanceof HTMLSelectElement
        ? control.selectedOptions[0]?.textContent
        : data.get(key)?.trim();
      if (value) lines.push(label + ': ' + value);
    }
    lines.push('NDA requested: ' + (data.has('nda') ? 'Yes' : 'No'), '', 'Project details', data.get('details'), '');

    const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/plain;charset=utf-8' }));
    const download = document.createElement('a');
    download.href = url;
    download.download = 'PCBMold_Project_Brief.txt';
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    briefForm.querySelector('[data-brief-result]').textContent = 'Your project brief is ready to share.';
  });
}
