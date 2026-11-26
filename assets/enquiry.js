const form = document.querySelector('#contact form');

document.querySelectorAll('.cards article').forEach(card => {
  card.querySelector('a').addEventListener('click', () => {
    form.elements.service.value = card.querySelector('h3').textContent.trim();
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(form);
  const service = fields.get('service');
  const subject = encodeURIComponent('Website enquiry: ' + service);
  const body = [
    'Name: ' + fields.get('name'),
    'Email: ' + fields.get('email'),
    'Telephone: ' + fields.get('phone'),
    'Service: ' + service,
    '',
    fields.get('message')
  ].join('\n');
  window.location.href = 'mailto:mail@gfconsultancy.co.uk?subject=' + subject + '&body=' + encodeURIComponent(body);
});
