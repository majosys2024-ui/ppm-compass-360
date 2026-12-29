/* German texts for what js/app.js writes into the page (prices, calculator, form). Loaded only on /de/ pages, after app.js. */
(function () {
  var TAX = { EUR: 'ohne die am jeweiligen Ort geltende Mehrwertsteuer.', USD: 'ohne die je nach Bundesstaat oder Land geltende Verkaufssteuer.', GBP: 'ohne britische Mehrwertsteuer (VAT).', AUD: 'ohne australische oder neuseeländische GST.', CAD: 'ohne GST/HST/QST der jeweiligen Provinz.', CHF: 'ohne Schweizer Mehrwertsteuer (MWST).' };
  Object.keys(CURRENCY_CONFIG).forEach(function (k) {
    var c = CURRENCY_CONFIG[k];
    c.taxNoteShort = c.taxNoteLong = TAX[k];
    if (k === 'CHF') {
      c.name = 'CHF';
      ['p1Year', 'p1YearDiscounted', 'pTenant', 'pTenantDiscounted'].forEach(function (p) { c[p] = c[p].replace(',', '’'); });
    }
  });

  var baseCurrency = window.applyCurrency;
  window.applyCurrency = function (code) {
    baseCurrency(code);
    var c = CURRENCY_CONFIG[code] || CURRENCY_CONFIG.EUR;
    var T = {
      trial: 'Kostenloser Test (10 % Rabatt im ersten Jahr)',
      '1year': 'PPM Compass, eine Website (' + c.p1Year + '/Jahr · ' + c.p1YearDiscounted + ' im ersten Jahr mit Test bis 31. März 2027)',
      multiyear: 'Mehrjährige Optionen / Gespräch',
      '3year': 'Mehrjährige Optionen / Gespräch',
      tenant: 'Ganzer Tenant (' + c.pTenant + '/Jahr · ' + c.pTenantDiscounted + ' im ersten Jahr mit Test bis 31. März 2027)'
    };
    document.querySelectorAll('#modal-plan-select option, select[name="role"] option').forEach(function (o) { if (T[o.value]) o.textContent = T[o.value]; });
    var st = document.getElementById('form-status');
    if (st) st.textContent = '🔒 Feste, transparente Preise. Mit einem Test bis 31. März 2027 erhalten Sie 10 % Rabatt im ersten Jahr. Rechnung direkt von MonVogo Ventures Inc. Alle Preise ' + c.taxNoteShort + ' Wir verwenden Ihre Angaben nur, um Ihnen zu antworten.';
  };

  var M = {
    general: ['Kontakt', 'Haben Sie Fragen zu PPM Compass? Wir antworten in der Regel innerhalb von 24 Stunden.', 'Nachricht senden →'],
    trial: ['Kostenlose Testversion anfordern', 'Wir senden Ihnen das Installationspaket (.sppkg) innerhalb von 24 Stunden an Ihre geschäftliche E-Mail-Adresse.', 'Kostenlosen Test starten →'],
    'budget-planner': ['Budget Planner anfordern', 'Kostenlos für frühe Anwender, die das Tool mitgestalten. Wir senden Ihnen das Paket und die Anleitung.', 'Budget Planner anfordern →'],
    order: ['Lizenz für PPM Compass bestellen', 'Fester Preis, direkt von uns • Rechnung mit 30 Tagen Geld-zurück-Garantie.', 'Bestellung senden →'],
    multiyear: ['Mehrjährige Optionen', 'Sprechen Sie mit uns über mehrjährige Verträge und planbare Kosten.', 'Anfrage senden →'],
    partner: ['Partnerprogramm', 'Sprechen Sie mit uns über Partnerschaft, Einführung bei Kunden und Beratung.', 'Anfrage senden →'],
    support: ['Technische Frage', 'Unsere Technik antwortet in der Regel innerhalb von 24 Stunden.', 'Frage senden →']
  };
  M['1year'] = M.tenant = M.order;
  M['3year'] = M.multiyear;
  window.updateModalTexts = function (key) {
    var t = M[(key || '').toLowerCase()] || M.general;
    [['modal-title', 0], ['modal-subtitle', 1], ['modal-submit-btn', 2]].forEach(function (x) { var el = document.getElementById(x[0]); if (el) el.textContent = t[x[1]]; });
  };

  document.addEventListener('DOMContentLoaded', function () {
    var baseCalc = window.updateRoiCalculator, users = document.getElementById('calc-users'), price = document.getElementById('calc-price');
    function calcDe() {
      if (!users || !price) return;
      var cur = CURRENCY_CONFIG[window.currentPpmCurrency] || CURRENCY_CONFIG.EUR, perUser = users.value * price.value * 12;
      document.getElementById('calc-diff-label').textContent = perUser >= cur.calcPpmAnnual ? 'PPM Compass ist günstiger um' : 'Die Lizenz pro Person ist günstiger um';
      document.getElementById('calc-even').textContent = 'Bei diesem Preis ist PPM Compass ab ' + (Math.floor(cur.calcPpmAnnual / (price.value * 12)) + 1) + ' Personen günstiger.';
    }
    window.updateRoiCalculator = function () { baseCalc(); calcDe(); };
    [users, price].forEach(function (el) { if (el) el.addEventListener('input', calcDe); });
    calcDe();

    // Messages the form shows while and after sending.
    var form = document.getElementById('lead-form');
    if (!form) return;
    var S = { 'Sending...': 'Wird gesendet ...', 'Thank You!': 'Vielen Dank!', 'We have received your inquiry and will be in touch within 24 hours.': 'Wir haben Ihre Anfrage erhalten und melden uns innerhalb von 24 Stunden.', 'Close': 'Schliessen', 'Submission error. Please try again or email us.': 'Senden fehlgeschlagen. Bitte versuchen Sie es noch einmal oder schreiben Sie uns eine E-Mail.', 'Network error. Please try again later.': 'Netzwerkfehler. Bitte versuchen Sie es später noch einmal.' };
    new MutationObserver(function () {
      var w = document.createTreeWalker(form, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) { var t = S[n.nodeValue.trim()]; if (t) n.nodeValue = t; }
    }).observe(form, { childList: true, subtree: true });
  });
})();
