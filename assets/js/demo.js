// Keep template forms usable in a static preview without pretending to send mail.
document.querySelectorAll('form').forEach(function (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var notice = form.querySelector('[role="status"]');
    if (!notice) {
      notice = document.createElement('p');
      notice.setAttribute('role', 'status');
      form.appendChild(notice);
    }
    notice.textContent = 'This is a demo form. No message has been sent.';
  });
});

var closeButton = document.querySelector('#navPanel .close');
if (closeButton) closeButton.setAttribute('aria-label', 'Close menu');
var toggle = document.getElementById('navPanelToggle');
if (toggle) {
  toggle.setAttribute('aria-controls', 'navPanel');
  function updateMenuState() {
    toggle.setAttribute('aria-expanded', String(document.body.classList.contains('is-navPanel-visible')));
  }
  new MutationObserver(updateMenuState).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  updateMenuState();
}
