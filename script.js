/* Deonix - enquiry form
   Builds a copyable project brief. It does not send anything on its own.
   To receive enquiries automatically, connect the form to a form service
   or your own backend and replace the submit handler below. */
(function () {
  var form = document.getElementById('briefForm');
  var out = document.getElementById('out');
  var text = document.getElementById('briefText');
  var status = document.getElementById('status');
  var copyBtn = document.getElementById('copyBtn');
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  function val(id) { return (document.getElementById(id).value || '').trim(); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var picked = Array.prototype.map.call(form.querySelectorAll('input[name="svc"]:checked'), function (i) { return i.value; });
    var need = val('f-need');
    if (!picked.length && !need) {
      status.textContent = 'Choose a service or describe what you need first.';
      out.hidden = true;
      return;
    }
    status.textContent = '';
    var lines = [
      'Project brief',
      '',
      'Name: ' + (val('f-name') || '-'),
      'Organisation: ' + (val('f-org') || '-'),
      'Email: ' + (val('f-mail') || '-'),
      'Services: ' + (picked.length ? picked.join(', ') : 'Not sure yet'),
      'Timeline: ' + document.getElementById('f-when').value,
      '',
      'What we are trying to achieve:',
      need || '-'
    ];
    text.value = lines.join('\n');
    out.hidden = false;
    copyBtn.textContent = 'Copy brief';
  });

  copyBtn.addEventListener('click', function () {
    function fallback() {
      text.focus(); text.select();
      copyBtn.textContent = 'Text selected: press Ctrl+C';
    }
    try {
      navigator.clipboard.writeText(text.value).then(function () {
        copyBtn.textContent = 'Copied';
      }, fallback);
    } catch (err) { fallback(); }
  });
})();
