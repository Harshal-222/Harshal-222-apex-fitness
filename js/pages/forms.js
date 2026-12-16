(function () {
  var U = FP.util;
  function say(form, text) { form.querySelector('[data-msg]').textContent = text; }

  var contact = document.getElementById('contact-form');
  if (contact) contact.addEventListener('submit', function (ev) {
    ev.preventDefault(); var e = {};
    var d = { name: U.readText(contact, 'name', 2, 60, e, 'Name'), email: contact.elements.email.value.trim(), message: U.readText(contact, 'message', 10, 500, e, 'Message') };
    if (!U.isEmail(d.email)) e.email = 'Enter a valid email address.';
    if (!U.applyErrors(contact, ['name', 'email', 'message'], e)) return;
    var all = FP.storage.get('messages', []); if (!Array.isArray(all)) all = [];
    all.push(Object.assign({ id: Date.now() }, d));
    if (FP.storage.set('messages', all)) { say(contact, 'Message saved locally.'); contact.reset(); }
    else say(contact, 'Could not save. Browser storage may be blocked or full.');
  });

  var reg = document.getElementById('register-form'), card = document.getElementById('profile-card');
  if (reg) {
    function showProfile() {
      var p = FP.storage.get('profile', null);
      card.hidden = !p;
      if (p) card.querySelector('[data-who]').textContent = p.name + ' (' + p.email + ')' + (p.goal ? ' · Goal: ' + p.goal : '');
    }
    reg.addEventListener('submit', function (ev) {
      ev.preventDefault(); var e = {};
      var name = U.readText(reg, 'name', 2, 60, e, 'Name'), email = reg.elements.email.value.trim();
      if (!U.isEmail(email)) e.email = 'Enter a valid email address.';
      if (!U.applyErrors(reg, ['name', 'email'], e)) return;
      var goal = reg.elements.goal ? reg.elements.goal.value : 'Build strength';
      var profile = { name: name, email: email, goal: goal, signedInAt: new Date().toISOString() };
      FP.storage.set('profile', profile);
      window.dispatchEvent(new CustomEvent('apex:auth', { detail: profile }));
      reg.reset(); say(reg, 'Account profile updated.'); showProfile();
    });
    document.getElementById('signout').addEventListener('click', function () {
      FP.storage.remove('profile');
      window.dispatchEvent(new CustomEvent('apex:auth', { detail: null }));
      showProfile(); say(reg, '');
    });
    window.addEventListener('apex:auth', showProfile);
    showProfile();
  }
})();
