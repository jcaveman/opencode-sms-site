const disclosure = "I agree to receive automated coding-session status notifications, questions, and approval requests from Jon Caveman SMS Companion at the mobile number I provide. Message frequency varies with coding activity. Message and data rates may apply. Reply STOP to unsubscribe and HELP for assistance. Consent is not a condition of purchase. SMS is optional; coding tools remain usable without it.";
document.getElementById('consent-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const fields = new FormData(form);
  if (fields.get('sms') !== 'on' || !String(fields.get('name')).trim()) return;
  const receipt = {version: 1, program: 'Jon Caveman SMS Companion', name: String(fields.get('name')).trim(), phone: fields.get('phone'), smsConsent: true, recordedAt: new Date().toISOString(), disclosure, source: new URL('consent.html', location.href).href, privacy: new URL('privacy.html', location.href).href, terms: new URL('terms.html', location.href).href};
  const url = URL.createObjectURL(new Blob([JSON.stringify(receipt, null, 2)+'\n'], {type:'application/json'}));
  const link = document.createElement('a'); link.href=url; link.download='opencode-sms-consent.json'; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  document.getElementById('result').textContent='Consent receipt created for download. Import it privately into your local companion to activate SMS after carrier approval. This website has not enrolled you or transmitted your information.';
});
