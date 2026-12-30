// One-tap contact on the offer pages (/hair-colour-offers and the rest). No salon question: every general Call link
// rings Sarjapur Road and every general WhatsApp link opens HSR Layout, with the house message
// ("Hi Xing! I'd like to book …. Preferred salon: "). Links for one named salon ([data-salon]) keep that salon's number.
// The enquiry forms carry a "Preferred salon" select ("Not sure" goes to HSR Layout) and send to the site's form API.
// If a form can't be sent, its links go to the salon chosen in it. The numbers come from src/data/branches.ts: the build
// writes them into the page as JSON (#xing-contacts).
(() => {
  const contacts = JSON.parse(document.getElementById('xing-contacts').textContent);
  const CALL = contacts.general.call;
  const WHATSAPP = contacts.general.whatsapp;
  const ASK = 'Preferred salon: ';

  // "Hi Xing! I would like to inquire about Global Color." -> "Hi Xing! I'd like to book Global Color. Preferred salon: "
  const houseMessage = (text) => {
    let t = (text || "Hi Xing! I'd like to book an appointment.")
      .replace(/^Hi Xing[^!]*!/, 'Hi Xing!')
      .replace(/I(?: would|['’]d) like to (?:inquire about|know about|talk about)(?: the)?/, "I'd like to book")
      .replace(/ offer\.$/, '.')
      .trim();
    if (t.includes(ASK.trim())) return t;
    if (!/[.!?]$/.test(t)) t += '.';
    return `${t} ${ASK}`;
  };

  const general = (link) => !link.closest('[data-salon], [data-site-header]');

  const fixLinks = (root = document) => {
    root.querySelectorAll('a[href^="tel:"]').forEach((link) => general(link) && link.setAttribute('href', CALL));
    root.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
      if (!general(link)) return;
      const text = new URL(link.getAttribute('href'), location.href).searchParams.get('text');
      link.setAttribute('href', `${WHATSAPP}?text=${encodeURIComponent(houseMessage(text))}`);
    });
  };
  fixLinks();
  // Links added later (the offer cards' action row) get the same treatment.
  new MutationObserver((records) => records.forEach((r) => r.addedNodes.forEach((n) => n instanceof Element && fixLinks(n.parentElement ?? n)))).observe(
    document.body,
    { childList: true, subtree: true },
  );

  // Enquiry forms: validate (the page's own handler runs first), then send to /api/form-submit.php, no salon popup.
  document.querySelectorAll('form.lead-form').forEach((form) => {
    const status = document.createElement('p');
    status.className = 'form-status';
    status.setAttribute('role', 'status');
    form.append(status);
    form.addEventListener('submit', async (event) => {
      if (event.defaultPrevented) return; // invalid: the page's handler already stopped it
      event.preventDefault();
      const data = new FormData(form);
      const chosen = String(data.get('salon') || '');
      const salon = !chosen || chosen === 'Not sure' ? 'HSR Layout (not sure)' : chosen;
      const button = form.querySelector('[type="submit"]');
      button?.setAttribute('disabled', '');
      status.textContent = 'Sending…';
      try {
        const response = await fetch('/api/form-submit.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'appointment',
            name: data.get('name'),
            phone: data.get('phone'),
            service: data.get('service'),
            salon,
            location: salon,
            offer: data.get('service'),
            detail: `${data.get('page') || ''} · ${data.get('source') || ''}`,
            company_website: data.get('_honey') || '',
          }),
        });
        const body = await response.json().catch(() => ({}));
        if (!response.ok || !body.ok) throw new Error(body.code || 'failed');
        form.reset();
        status.textContent = 'Thank you. We’ll call you back soon.';
      } catch {
        // data-salon keeps fixLinks from moving a chosen salon's links to the general numbers.
        const own = contacts.salons[chosen];
        const to = own || contacts.general;
        const service = data.get('service') || 'an appointment';
        const text = own ? `Hi Xing ${chosen}! I'd like to book ${service}.` : houseMessage(`Hi Xing! I'd like to book ${service}.`);
        status.innerHTML = `We couldn’t send that just now. Please <span${own ? ` data-salon="${own.id}"` : ''}><a href="${to.call}" aria-label="Call ${to.callName}">call</a> or <a href="${to.whatsapp}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener" aria-label="WhatsApp us, ${to.whatsappName}">WhatsApp us</a></span>.`;
      } finally {
        button?.removeAttribute('disabled');
      }
    });
  });
})();
