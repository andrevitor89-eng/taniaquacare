document.querySelectorAll('.quote-form').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = form.querySelector('[name="name"]').value.trim();
    var email = form.querySelector('[name="email"]').value.trim();
    var phone = form.querySelector('[name="phone"]').value.trim();

    if (!name || !email || !phone) return;

    form.innerHTML =
      '<div class="form-success">' +
      '<p>Thank you, ' + escapeHtml(name) + '!</p>' +
      '<p>We received your request and will get back to you shortly.</p>' +
      '</div>';
  });
});

function escapeHtml(text) {
  var div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

document.querySelectorAll('.faq-item').forEach(function (item) {
  item.addEventListener('toggle', function () {
    if (item.open) {
      document.querySelectorAll('.faq-item').forEach(function (other) {
        if (other !== item) other.open = false;
      });
    }
  });
});
