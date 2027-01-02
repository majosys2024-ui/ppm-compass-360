/*!
 * PPM Compass -- interactive website demo (app version 1.11).
 * Vanilla JS (ES6+ IIFE), no dependencies, no bundler. Styled with Tailwind utility classes
 * (incl. dark: variants). Reads mock data from window.PPM_DEMO_DATA (see ppm-demo-data.js).
 *
 * Usage:
 *   <div id="ppm-compass-demo" data-page="allProjects" data-chrome="sharepoint" data-height="760"></div>
 *   <script src="ppm-demo-data.js"><\/script>
 *   <script src="ppm-compass-demo.js"><\/script>
 * Options (data- attributes on the mount element):
 *   data-page    myProjects (default) | allProjects | myPortfolio | approvals | requests | lessons | ranking | search | strategy | milestones | risks | analytics | heatmap | project
 *   data-project project number to open when data-page="project" (e.g. PPM-101)
 *   data-tab     overview | history | milestones | crs | decisions | risks | financials | team
 *   data-chrome  sharepoint (default) | none
 *   data-lang    en (default) | de
 *   data-height  px height of the scrolling app area (default 760; "auto" = no inner scroll)
 * Also exposes window.PPMCompassDemo.mount(el, options) and .go(page, projectNumber, tab).
 */
(function () {
  'use strict';

  // ---------- design tokens (from the app's SCSS) ----------
  var BRAND = '#1a4fa0';
  var AXES = ['Schedule health', 'Cost health', 'Output', 'Team health', 'Risk health'];
  var OUTPUT_AXIS = 2;
  var PROB = { Low: 0.1, Medium: 0.4, High: 0.7 };
  var RATING_ORDER = ['Critical', 'High', 'Medium', 'Low'];
  var MS_ICON = { Milestone: '🏁', Approval: '✅', Gate: '🔒', Launch: '🚀', Technical: '⚙️', Submission: '📤', Kickoff: '🎬',
    Review: '🔍', 'Go-Live': '🎯', Training: '🎓', 'Sign-off': '✍️', Release: '📦', Test: '🧪', UAT: '🧪', SAT: '🧪' };
  var MS_COLOR = { Completed: '#16a34a', 'On Track': '#0d9488', 'At Risk': '#d97706', Delayed: '#dc2626', 'Not Started': '#6b7280', Cancelled: '#9ca3af' };
  var FACES = ['😞', '🙁', '😐', '🙂', '😀'];

  // ---------- small helpers ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function fmtDate(iso) { if (!iso) return '-'; var d = new Date(iso + (iso.length === 10 ? 'T00:00:00Z' : '')); return pad(d.getUTCDate()) + '.' + pad(d.getUTCMonth() + 1) + '.' + d.getUTCFullYear(); }
  function msDate(m, k) { return m.acc === 'Quarter' ? 'Q' + Math.ceil(+m[k].slice(5, 7) / 3) + ' ' + m[k].slice(0, 4) : m.acc === 'Month' ? monthLabel(m[k].slice(0, 7)) : fmtDate(m[k]); }
  function fmtNum(n) { return n == null ? '-' : Math.round(n).toLocaleString(S.lang === 'de' ? 'de-CH' : 'en-US'); }
  var DE_COMPACT = typeof Intl !== 'undefined' ? new Intl.NumberFormat('de-CH', { notation: 'compact', maximumFractionDigits: 1 }) : null;
  function fmtMoney(n) { if (n == null) return '-'; if (S.lang === 'de' && DE_COMPACT) return DE_COMPACT.format(n); if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'M'; if (n >= 1e3) return Math.round(n / 1e3) + 'k'; return String(n); } // no currency symbol, as in the app
  function monthLabel(ym) { var m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; var p = ym.split('-'); return m[+p[1] - 1] + ' ' + p[0]; }
  function daysBetween(a, b) { return Math.round((new Date(b) - new Date(a)) / 864e5); }
  function initials(name) { return (name || '?').replace(/^Dr\.\s*/, '').split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); }
  var AV = [['#e7f6ec', '#067647'], ['#fdf3e3', '#b45309'], ['#efeafd', '#6d28d9'], ['#e8f0fc', '#1a4fa0'], ['#fde8ef', '#be185d'], ['#e6f6f5', '#0f766e']];
  function avatar(name) {
    var h = 0; for (var i = 0; i < (name || '').length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    var c = AV[h % AV.length];
    return '<span class="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full text-[8px] font-bold shrink-0" style="background:' + c[0] + ';color:' + c[1] + '">' + initials(name) + '</span>';
  }
  function person(name) { return name ? '<span class="inline-flex items-center gap-1.5 whitespace-nowrap">' + avatar(name) + '<span>' + esc(name) + '</span></span>' : '<span class="text-[#9aa3b2]">-</span>'; }

  // RAG / status pills --------------------------------------------------------
  var PILL = {
    Green: 'bg-[#e7f6ec] text-[#15803d] dark:bg-emerald-900/40 dark:text-emerald-300',
    Yellow: 'bg-[#fdf3e3] text-[#b45309] dark:bg-amber-900/40 dark:text-amber-300',
    Red: 'bg-[#fbe9e9] text-[#dc2626] dark:bg-red-900/40 dark:text-red-300',
    Gray: 'bg-[#eceef1] text-[#4b5563] dark:bg-slate-700 dark:text-slate-300'
  };
  function ragKey(v) { return v === 'Green' || v === 'Yellow' || v === 'Red' ? v : 'Gray'; }
  function displayStatus(p) {
    if (p.status === 'Running') return { label: p.rag.overall === 'Unclear' ? 'Unclear' : p.rag.overall, key: ragKey(p.rag.overall) };
    return { label: p.status, key: 'Gray' };
  }
  function pill(label, key, dot) {
    return '<span class="inline-flex items-center gap-1 rounded-full px-2 py-[2px] text-[11px] font-semibold whitespace-nowrap ' + PILL[key] + '">' + (dot ? '<span class="text-[9px] leading-none">●</span>' : '') + esc(label) + '</span>';
  }
  function statusPill(p) { var d = displayStatus(p); return pill(d.label, d.key, true); }
  function ragBadge(v) { return '<span class="inline-block rounded px-1.5 py-[1px] text-[10px] font-bold ' + PILL[ragKey(v)] + '">' + esc(v || 'Unclear') + '</span>'; }
  var RATING_CLS = { Critical: 'bg-[#fbe9e9] text-[#b91c1c]', High: 'bg-[#fdecec] text-[#dc2626]', Medium: 'bg-[#fdf3e3] text-[#b45309]', Low: 'bg-[#e7f6ec] text-[#15803d]' };
  function ratingBadge(r) { return '<span class="inline-block rounded px-1.5 py-[1px] text-[10px] font-bold ' + (RATING_CLS[r] || PILL.Gray) + '">' + esc(r) + '</span>'; }
  var MS_CLS = { Completed: 'text-[#15803d]', 'On Track': 'text-[#0d9488]', 'At Risk': 'text-[#b45309]', Delayed: 'text-[#dc2626]', 'Not Started': 'text-[#6b7280]' };

  // ---------- health scoring (mirrors utils/projectHealth.ts) ----------
  function totalBudget(f) { var b = (f.opexBudget || 0) + (f.capexBudget || 0); return b > 0 ? b : null; }
  function scoresFor(p, now, outputOverride, engOverride) {
    if (p.status === 'Not Started') return [null, null, null, null, null];
    now = now || new Date(DATA.today);
    var s = new Date(p.start), e = new Date(p.end);
    var t = Math.max(0, Math.min(100, (now - s) / (e - s) * 100));
    var f = p.financials, B = totalBudget(f);
    var bu = B ? ((f.opexActual || 0) + (f.capexActual || 0)) / B * 100 : null;
    var o = outputOverride != null ? outputOverride : p.outputPct;
    var g = engOverride != null ? engOverride : p.engagement;
    var sched = o == null ? null : t <= 0 ? 100 : Math.min(100, o / t * 100);
    var cost = o == null || bu == null ? null : bu <= 0 ? 100 : Math.min(100, o / bu * 100);
    var eng = g ? g * 20 : null; // 1-5 smiley -> 20/40/60/80/100
    var risk = B ? Math.max(0, Math.min(100, 100 - (p.riskExposure || 0) / B * 100)) : null;
    return [sched, cost, o == null ? null : o, eng, risk];
  }
  function rawInputs(p) {
    var now = new Date(DATA.today), s = new Date(p.start), e = new Date(p.end), f = p.financials, B = totalBudget(f);
    return { time: Math.max(0, Math.min(100, (now - s) / (e - s) * 100)), budget: B ? ((f.opexActual + f.capexActual) / B * 100) : null,
      output: p.outputPct, eng: p.engagement, exposure: B ? (p.riskExposure || 0) / B * 100 : null };
  }
  function worstScore(sc) {
    if (sc.filter(function (v) { return v != null; }).length < 3) return null;
    var j = sc.filter(function (v, i) { return v != null && i !== OUTPUT_AXIS; });
    return j.length ? Math.min.apply(null, j) : null;
  }
  function band(v) { return v == null ? 'none' : v >= 80 ? 'good' : v >= 60 ? 'watch' : 'act'; }
  var BAND_COLOR = { good: '#16a34a', watch: '#d97706', act: '#dc2626', none: '#9aa3b2' };
  var BAND_TEXT = { good: '✔ On track', watch: '▲ Watch', act: '■ Act', none: 'no data' };
  var BAND_CLS = { good: 'text-[#15803d] font-bold', watch: 'text-[#b45309] font-bold', act: 'text-[#dc2626] font-bold', none: 'text-[#9aa3b2]' };
  function bandLabel(v, axis) {
    if (axis === OUTPUT_AXIS) return { cls: 'none', text: v == null ? 'no data' : Math.round(v) + '% done' };
    var b = band(v); return { cls: b, text: BAND_TEXT[b] };
  }
  function median(all) {
    return AXES.map(function (_, i) {
      var v = all.map(function (s) { return s[i]; }).filter(function (x) { return x != null; }).sort(function (a, b) { return a - b; });
      if (!v.length) return null; var m = Math.floor(v.length / 2); return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
    });
  }

  // ---------- radar SVG ----------
  function pt(i, v, c, r) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [c + Math.cos(a) * r * v / 100, c + Math.sin(a) * r * v / 100]; }
  function poly(sc, c, r) { return sc.map(function (v, i) { var p = pt(i, v == null ? 0 : v, c, r); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  function radar(scores, size, opt) {
    opt = opt || {};
    var mini = !!opt.mini, m = mini ? 3 : 62, S = size, c = S / 2, r = S / 2 - (mini ? 3 : 34);
    var enough = scores.filter(function (v) { return v != null; }).length >= 3;
    var out = '<svg viewBox="' + (-m + (mini ? 3 : 0)) + ' ' + (mini ? 0 : -6) + ' ' + (S + 2 * m - (mini ? 6 : 0)) + ' ' + (S + (mini ? 0 : 12)) + '" width="' + (mini ? S : S + 2 * m) + '" height="' + (mini ? S : S + 12) + '" class="block overflow-visible" role="img" aria-label="Project health radar">';
    [25, 50, 75, 100].forEach(function (g) { out += '<polygon points="' + poly([g, g, g, g, g], c, r) + '" fill="' + (g === 100 ? 'rgba(26,79,160,.03)' : 'none') + '" stroke="#d6dbe3" stroke-width="' + (mini ? 0.6 : 1) + '"/>'; });
    for (var i = 0; i < 5; i++) { var q = pt(i, 100, c, r); out += '<line x1="' + c + '" y1="' + c + '" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '" stroke="#e1e5eb" stroke-width="' + (mini ? 0.6 : 1) + '"/>'; }
    if (opt.previous && opt.previous.filter(function (v) { return v != null; }).length >= 3) out += '<polygon points="' + poly(opt.previous, c, r) + '" fill="none" stroke="#9aa3b2" stroke-width="1.5" stroke-dasharray="4 3"/>';
    if (enough) {
      out += '<polygon points="' + poly(scores, c, r) + '" fill="rgba(26,79,160,.18)" stroke="' + BRAND + '" stroke-width="' + (mini ? 1.4 : 2) + '" stroke-linejoin="round"/>';
      if (!mini) scores.forEach(function (v, i) { if (v != null) { var p = pt(i, v, c, r); out += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.2" fill="' + BRAND + '"/>'; } });
    }
    if (!mini) {
      AXES.forEach(function (a, i) {
        var p = pt(i, 118, c, r), anchor = Math.abs(p[0] - c) < 4 ? 'middle' : p[0] > c ? 'start' : 'end';
        var v = scores[i], val = v == null ? 'no data' : i === OUTPUT_AXIS ? Math.round(v) + '% done' : Math.round(v);
        out += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + (i === 0 ? -6 : 4)).toFixed(1) + '" text-anchor="' + anchor + '" font-size="11" font-weight="600" fill="currentColor">' + a + '</text>';
        out += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + (i === 0 ? 7 : 17)).toFixed(1) + '" text-anchor="' + anchor + '" font-size="10.5" fill="' + (v == null ? '#9aa3b2' : i === OUTPUT_AXIS ? '#6b7280' : BAND_COLOR[band(v)]) + '" font-weight="700">' + val + '</text>';
      });
      if (!enough) out += '<text x="' + c + '" y="' + c + '" text-anchor="middle" font-size="12" fill="#6b7280">Not enough data yet</text>';
    }
    return out + '</svg>';
  }
  function healthIcon(p) {
    var sc = scoresFor(p), w = worstScore(sc), b = band(w), col = BAND_COLOR[b];
    var inner = w == null
      ? '<polygon points="' + poly([100, 100, 100, 100, 100], 10, 8.5) + '" fill="none" stroke="#9aa3b2" stroke-width="1.2" stroke-dasharray="2 1.6"/>'
      : '<polygon points="' + poly([100, 100, 100, 100, 100], 10, 8.5) + '" fill="none" stroke="' + col + '" stroke-opacity=".35" stroke-width=".8"/><polygon points="' + poly(sc, 10, 8.5) + '" fill="' + col + '" fill-opacity=".28" stroke="' + col + '" stroke-width="1.3" stroke-linejoin="round"/>';
    return '<span class="inline-flex align-middle ml-1.5 cursor-help rounded focus:outline-none focus:ring-2 focus:ring-[#1a4fa0]/40" tabindex="0" data-health="' + esc(p.number) + '" aria-label="Project health for ' + esc(p.number) + '"><svg width="20" height="20" viewBox="0 0 20 20">' + inner + '</svg></span>';
  }

  // ---------- data ----------
  var DATA, ROOT, OPTS;
  function freshState() { return { flip: null, archive: 'active', lang: 'en', stView: 'map', stNode: null, stType: 'all', stCollapsed: [], stStrategy: '', stPortfolio: '', stAssess: '', stMine: false, flowBy: 'budget', flowSec: false, flowCollapsed: [2], flowFocus: null, storyClosed: ['comments'], page: 'myProjects', f: {}, unit: 'pct', project: null, tab: 'overview', portfolios: [], view: 'list', query: '', expanded: {}, zoom: 100,
    reportsOpen: false, userMenuOpen: false, modal: null, overviewTab: 'overview', includeClosed: false, showClosedMyProjects: false, analyticsProject: '', searchQ: 'warehouse', riskCell: null, sort: {}, needsAll: false, showClosedPf: false, present: null }; }
  var S = freshState();
  function projects() { return DATA.projects; }
  function byNum(n) { return projects().filter(function (p) { return p.number === n; })[0]; }
  function inScope(p) { return !S.portfolios.length || S.portfolios.indexOf(p.portfolio) !== -1; }
  function ended(p) { return p.status === 'Closed' || p.status === 'Stopped'; }
  function live(p) { return !ended(p) && p.active !== false; }
  function schedCheck(p) {
    var open = !ended(p) && !archived(p), latest = null;
    p.milestones.forEach(function (m) { if (m.status === 'Cancelled') return; var d = m.actual || m.forecast || m.baseline; if (d && (!latest || d > latest)) latest = d; });
    return { endPassed: open && p.end < DATA.today, msAfter: !!latest && latest > p.end, latest: latest };
  }
  function schedText(c) { return (c.endPassed ? 'The Target End Date has passed but the project is not closed. Update the date or close the project. ' : '') + (c.msAfter ? 'A milestone (' + fmtDate(c.latest) + ') lies after the Target End Date. Update the end date or the milestone.' : ''); }
  function schedWarn(p) { var c = schedCheck(p); return c.endPassed || c.msAfter ? ' <span role="img" class="text-[#d97706] cursor-help" title="' + esc(schedText(c).trim()) + '">⚠</span>' : ''; }
  function archived(p) { return p.active === false; }
  function archiveMatch(p) { return S.archive === 'all' || (S.archive === 'archived' ? archived(p) : !archived(p)); }
  function archiveSelect() { return '<select data-input="archive" aria-label="Show active or archived projects" class="rounded-md border border-[#d5dbe4] dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-1.5 text-[12.5px]">' + [['active', 'Active projects'], ['archived', 'Archived projects'], ['all', 'Active and archived']].map(function (o) { return '<option value="' + o[0] + '"' + (S.archive === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>'; }
  function archivedTag(p) { return archived(p) ? ' <span class="ml-1 rounded bg-[#eceef1] dark:bg-slate-700 text-[#4b5563] dark:text-slate-300 px-1.5 py-[1px] text-[10px] font-semibold align-middle">Archived</span>' : ''; }
  function isMyProject(p, userName) {
    var u = userName || DATA.currentUser.name;
    return p.lead === u || p.deputy === u || p.sponsor === u;
  }
  function getOwnedPortfolios(userName) {
    var u = userName || DATA.currentUser.name;
    var owned = [];
    if (DATA.portfolioManagers) {
      for (var pf in DATA.portfolioManagers) {
        if (DATA.portfolioManagers[pf] === u) owned.push(pf);
      }
    }
    return owned;
  }
  function isPortfolioManager(userName) {
    return getOwnedPortfolios(userName).length > 0;
  }
  function openRisks(p) { return p.risks.filter(function (r) { return r.status !== 'Resolved' && r.status !== 'Closed'; }); }
  function allMs(list) { var o = []; list.forEach(function (p) { p.milestones.forEach(function (m) { o.push(Object.assign({ p: p }, m)); }); }); return o; }
  function allRisks(list) { var o = []; list.forEach(function (p) { openRisks(p).forEach(function (r) { o.push(Object.assign({ p: p }, r)); }); }); return o; }
  function nextMs(p) { return p.milestones.filter(function (m) { return !m.actual && m.status !== 'Completed' && m.status !== 'Cancelled'; }).sort(function (a, b) { return a.forecast < b.forecast ? -1 : 1; })[0]; } // v1.8.2: also when its date has passed
  function slip(m) { return daysBetween(m.baseline, m.forecast); }

  // ---------- v1.8.3: items that need attention (mirrors utils/attention.ts) ----------
  // Every mark has a symbol and its own border, so it reads without colour; due soon = before the
  // next status report (one reporting period, 30 days for monthly reporting).
  function addDaysIso(d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); }
  function lastReportDate(p) { var h = p.statusHistory.filter(function (x) { return x.submitted; })[0]; return h ? h.submitted : undefined; }
  function msAtt(m, p) {
    if (!live(p) || m.actual || m.status === 'Completed' || m.status === 'Cancelled') return null;
    var t = DATA.today, f = m.forecast || m.baseline, ns = m.status === 'Not Started', r = lastReportDate(p), rr = r && r < t ? r : t;
    if (f && r && f < rr) return { k: 'overdue', ns: ns };
    if (f && f < t) return { k: 'pastDue', ns: ns };
    if (m.status === 'Delayed') return { k: 'delayed' };
    if (m.status === 'At Risk') return { k: 'atRisk' };
    if (f && f <= addDaysIso(t, 30)) return { k: 'dueSoon', ns: ns };
    return null;
  }
  function riskAtt(r, p) {
    if (!p || !live(p) || ['Resolved', 'Closed', 'Accepted'].indexOf(r.status) !== -1) return null;
    var t = DATA.today, noOwner = !r.owner, noAction = !(r.mitigation || '').trim();
    if (r.target && r.target < t) return { k: 'overdue' };
    if ((r.rating === 'High' || r.rating === 'Critical') && (noOwner || noAction)) return { k: noOwner && noAction ? 'incomplete' : noOwner ? 'noOwner' : 'noAction' };
    if (r.target && r.target <= addDaysIso(t, 30)) return { k: 'dueSoon' };
    if (r.type === 'Issue' && !r.target) return { k: 'noTarget' };
    return null;
  }
  function projAtt(p) { return p.status === 'Not Started' && p.active !== false && p.start && p.start < DATA.today ? { k: 'lateStart' } : null; }
  var ATT_RED = 'color:#b42318;background:#fbe9e9;border:1.5px solid #b42318';
  var ATT = {
    overdue: ['‼', 'Overdue', 'color:#fff;background:#b42318;border:1px solid #b42318', 'The date has passed and a status report went out since; still open.'],
    pastDue: ['!', 'Past due', 'color:#92400e;background:transparent;border:1px dashed #b45309', 'The date has passed since the last status report; confirm or move it with the next report.'],
    delayed: ['↘', 'Delayed', 'color:#fff;background:#b45309;border:1px solid #b45309', 'Marked Delayed: expected to be late.'],
    atRisk: ['⚠', 'At risk', 'color:#92400e;background:#fdf3e3;border:1px solid #f0d3a8', 'Marked At Risk.'],
    dueSoon: ['◷', 'Due soon', 'color:#1a4fa0;background:#fff;border:1px solid #1a4fa0', 'Due before the next status report.'],
    incomplete: ['✎', 'Owner or action missing', ATT_RED, 'High or Critical: add an owner and a mitigation or action.'],
    noOwner: ['✎', 'Owner missing', ATT_RED, 'High or Critical: add an owner.'],
    noAction: ['✎', 'Action missing', ATT_RED, 'High or Critical: add a mitigation or action.'],
    noTarget: ['?', 'No target date', 'color:#4b5563;background:transparent;border:1px dotted #6b7280', 'Open issue without a target resolution date.'],
    lateStart: ['○', 'Start date passed', 'color:#4b5563;background:transparent;border:1px dotted #6b7280', 'Still Not Started although the start date has passed.']
  };
  var ATT_RANK = { overdue: 0, incomplete: 1, noOwner: 1, noAction: 1, pastDue: 2, lateStart: 2, delayed: 3, atRisk: 4, dueSoon: 5, noTarget: 6 };
  function attRank(a) { return a ? ATT_RANK[a.k] - (a.ns ? 0.5 : 0) : 99; }
  function attChip(a) {
    if (!a) return '';
    var d = ATT[a.k], label = a.ns ? '○ Not started · ' + d[1].toLowerCase() : d[0] + ' ' + d[1];
    return '<span title="' + esc(d[3] + (a.ns ? ' Its status is still Not Started.' : '')) + '" style="display:inline-block;margin-left:6px;padding:0 5px;border-radius:4px;font-size:10.5px;font-weight:700;line-height:16px;white-space:nowrap;vertical-align:middle;' + d[2] + (a.ns ? ';font-style:italic' : '') + '">' + esc(label) + '</span>';
  }
  // v1.8.2 -- the project's State and Health (worst of the four ratings) as separate chips.
  var STATE_STYLE = { Running: 'color:#1a4fa0;border:1px solid #1a4fa0;background:#fff', 'On Hold': 'color:#c2410c;border:1px solid #c2410c;background:#fff', 'Not Started': 'color:#4b5563;border:1px solid #d5dbe4;background:#eceef1', Closed: 'color:#4b5563;border:1px solid #d5dbe4;background:#eceef1' };
  function stateChip(p) { return '<span style="display:inline-flex;align-items:center;gap:4px;padding:0 7px;border-radius:5px;font-size:11px;font-weight:600;line-height:18px;white-space:nowrap;' + (STATE_STYLE[p.status] || STATE_STYLE.Closed) + '"><span style="font-size:8px">●</span>' + esc(p.status) + '</span>'; }
  function healthBadge(p) { return p.status === 'Not Started' && !p.statusHistory.length ? '<span class="text-[#9aa3b2]">-</span>' : ragBadge(p.rag.overall); }
  function attCounts(p) {
    return {
      ms: p.milestones.filter(function (m) { return msAtt(m, p); }).length,
      ri: p.risks.filter(function (r) { return riskAtt(r, p); }).length
    };
  }
  function tabBadge(p, key) {
    var c = attCounts(p), n = key === 'milestones' ? c.ms : key === 'risks' ? c.ri : 0;
    return n ? '<span title="' + n + ' need attention" style="margin-left:6px;padding:0 5px;border-radius:8px;border:1px solid #1a4fa0;color:#1a4fa0;background:#fff;font-size:10.5px;font-weight:700">⚑ ' + n + '</span>' : '';
  }

  // ---------- UI primitives ----------
  var CARD = 'bg-white border border-[#e1e5eb] rounded-lg shadow-[0_1px_2px_rgba(20,30,60,.05)] dark:bg-slate-800 dark:border-slate-700';
  var TH = 'text-left text-[10.5px] font-semibold uppercase tracking-[.06em] text-[#6b7280] dark:text-slate-400 px-3 py-2.5 border-b border-[#e1e5eb] dark:border-slate-700 whitespace-nowrap';
  var TD = 'px-3 py-2.5 border-b border-[#eef1f5] dark:border-slate-700/70 align-middle';
  var EYEBROW = 'flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.08em] text-[#6b7280] dark:text-slate-400 mb-2.5 mt-5';
  function btn(label, act, extra) { return '<button type="button" data-act="' + act + '" class="inline-flex items-center gap-1 rounded-md border border-[#d5dbe4] bg-white px-2.5 py-1 text-[12px] font-semibold text-[#1f2430] hover:bg-[#f5f8fd] dark:bg-slate-800 dark:border-slate-600 dark:text-slate-200 ' + (extra || '') + '">' + label + '</button>'; }
  function pbtn(label, act) { return '<button type="button" data-act="' + act + '" class="inline-flex items-center gap-1 rounded-md bg-[#1a4fa0] hover:bg-[#123a7c] px-2.5 py-1 text-[12px] font-semibold text-white">' + label + '</button>'; }
  function pageTitle(t, sub) { return '<h2 class="text-[17px] font-extrabold text-[#1f2430] dark:text-slate-100 mt-1">' + t + '</h2>' + (sub ? '<div class="text-[12px] text-[#6b7280] dark:text-slate-400 mb-3">' + sub + '</div>' : ''); }
  function bar(parts) { return '<div class="flex h-[5px] rounded-full overflow-hidden bg-[#eceef1] mt-2">' + parts.filter(function (x) { return x[0] > 0; }).map(function (x) { return '<span style="flex:' + x[0] + ';background:' + x[1] + '"></span>'; }).join('<span class="w-[2px] bg-white dark:bg-slate-800"></span>') + '</div>'; }
  function countDot(n, col) { return '<span class="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1 rounded-full text-[11px] font-bold text-white" style="background:' + col + '">' + n + '</span>'; }

  // ---------- chrome ----------
  function renderChrome(inner) {
    var sp = OPTS.chrome !== 'none';
    var h = OPTS.height === 'auto' ? '' : 'height:' + (OPTS.height || 760) + 'px;';
    var personas = DATA.personas || [];
    return '<div style="font-family:-apple-system,BlinkMacSystemFont,&quot;Segoe UI&quot;,Roboto,Helvetica,Arial,sans-serif" class="ppm-demo relative text-[13px] leading-[1.45] text-[#1f2430] dark:text-slate-100 rounded-xl overflow-hidden border border-[#d5dbe4] dark:border-slate-700 shadow-[0_10px_28px_rgba(20,30,60,.12)] bg-[#eef2f7] dark:bg-slate-900">' +
      (sp ? '<div class="flex items-center gap-2.5 sm:gap-3 bg-[#0f6cbd] text-white px-3 sm:px-4 h-[42px] text-[13px]"><span class="grid grid-cols-3 gap-[2px] opacity-90 mr-0.5">' + Array(10).join('<i class="block w-[3px] h-[3px] bg-white rounded-[1px]"></i>') + '</span><b class="font-semibold tracking-wide">SharePoint</b><span class="opacity-40">|</span><span class="opacity-90 truncate hidden md:inline">' + esc(DATA.sitePath) + '</span>' + orgSwitch() + '<span class="ml-auto hidden xl:inline rounded bg-white/15 px-2 py-0.5 text-[11px] font-medium">' + esc(DATA.tenant) + '</span>' +
        (personas.length ? '<div class="relative ml-auto xl:ml-0">' +
          '<button type="button" data-act="toggle-user-menu" class="flex items-center gap-2 rounded-full hover:bg-white/15 active:bg-white/25 pl-2.5 pr-1.5 py-1 text-white text-[12px] font-medium transition-colors focus:outline-none" title="Current user: ' + esc(DATA.currentUser.name) + ' (' + esc(DATA.currentUser.role) + ') - Click to switch persona">' +
            '<span class="hidden sm:inline-flex flex-col text-right leading-tight">' +
              '<span class="font-bold text-[12px]">' + esc(DATA.currentUser.name) + '</span>' +
              '<span class="text-[10px] opacity-80 max-w-[180px] truncate">' + esc(DATA.currentUser.role) + '</span>' +
            '</span>' +
            '<span class="w-7 h-7 rounded-full bg-white/20 border border-white/30 inline-flex items-center justify-center text-[11px] font-bold shrink-0">' + esc(DATA.currentUser.initials) + '</span>' +
            '<span class="opacity-75 text-[10px]">▾</span>' +
          '</button>' +
          (S.userMenuOpen ? '<div class="absolute right-0 top-11 z-50 w-[330px] ' + CARD + ' py-2 shadow-2xl text-[#1f2430] dark:text-slate-100" data-stop>' +
            '<div class="px-3.5 pb-2 border-b border-[#eef1f5] dark:border-slate-700">' +
              '<div class="text-[11px] font-bold uppercase tracking-wider text-[#6b7280] dark:text-slate-400">Switch Demo Persona</div>' +
              '<div class="text-[11px] text-[#6b7280] dark:text-slate-400 mt-0.5">Test permissions &amp; portfolio visibility across roles</div>' +
            '</div>' +
            '<div class="py-1 max-h-[360px] overflow-auto">' +
              personas.map(function (p) {
                var active = p.name === DATA.currentUser.name;
                return '<button type="button" data-act="set-persona:' + esc(p.name) + '" class="w-full text-left px-3.5 py-2 flex items-center gap-3 hover:bg-[#f2f6fc] dark:hover:bg-slate-700/60 transition-colors ' + (active ? 'bg-[#e8f0fc] dark:bg-blue-900/30' : '') + '">' +
                  '<span class="w-8 h-8 rounded-full bg-[#1a4fa0] text-white flex items-center justify-center text-[11.5px] font-bold shrink-0">' + esc(p.initials) + '</span>' +
                  '<div class="min-w-0 flex-1 leading-snug">' +
                    '<div class="flex items-center justify-between">' +
                      '<span class="font-bold text-[12.5px] truncate ' + (active ? 'text-[#1a4fa0] dark:text-blue-300' : '') + '">' + esc(p.name) + '</span>' +
                      (active ? '<span class="text-[#1a4fa0] dark:text-blue-300 text-[12px] font-bold">✔</span>' : '') +
                    '</div>' +
                    '<div class="text-[11px] text-[#4b5563] dark:text-slate-300 truncate">' + esc(p.role) + '</div>' +
                    '<div class="text-[10.5px] text-[#1a4fa0] dark:text-blue-400 font-medium truncate mt-0.5">' + esc(p.label) + '</div>' +
                  '</div>' +
                '</button>';
              }).join('') +
            '</div>' +
          '</div>' : '') +
        '</div>' : '<span class="w-7 h-7 rounded-full bg-white/20 inline-flex items-center justify-center text-[11px] font-bold shrink-0">' + esc(DATA.currentUser.initials) + '</span>') +
      '</div>' : '') +
      '<div class="ppm-scroll overflow-auto" style="' + h + '"><div class="px-4 sm:px-5 pb-8" style="zoom:' + (S.zoom / 100) + '">' + inner + '</div></div>' +
      guideButton() + renderPopoverHost() + (S.modal ? renderModal() : '') + '<div data-toast class="pointer-events-none absolute left-1/2 bottom-5 -translate-x-1/2 rounded-md bg-[#1f2430] text-white text-[12px] px-3 py-2 shadow-lg opacity-0 transition-opacity"></div></div>';
  }
  function navCount(n) { return n ? ' <span style="display:inline-block;min-width:17px;border-radius:999px;background:#b42318;color:#fff;font-size:10.5px;padding:0 5px;text-align:center">' + n + '</span>' : ''; }
  function renderPortfolioBar(note, allowedList) {
    var list = allowedList || DATA.portfolios;
    var activeInList = S.portfolios.filter(function (pf) { return list.indexOf(pf) !== -1; });
    var all = !activeInList.length || activeInList.length === list.length;
    return '<div class="' + CARD + ' px-4 py-2.5 mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5"><span class="text-[10.5px] font-semibold uppercase tracking-[.08em] text-[#6b7280]">Portfolios:</span>' +
      '<label class="inline-flex items-center gap-1.5 text-[12.5px] cursor-pointer"><input type="checkbox" data-act="pf:*" ' + (all ? 'checked' : '') + ' class="accent-[#1a4fa0] w-3.5 h-3.5">All</label>' +
      list.map(function (pf) { return '<label class="inline-flex items-center gap-1.5 text-[12.5px] cursor-pointer"><input type="checkbox" data-act="pf:' + esc(pf) + '" ' + (S.portfolios.indexOf(pf) !== -1 ? 'checked' : '') + ' class="accent-[#1a4fa0] w-3.5 h-3.5">' + esc(pf) + '</label>'; }).join('') +
      (note ? '<div class="basis-full text-[11.5px] text-[#6b7280]">' + note + '</div>' : '') + '</div>';
  }

  // ---------- All Projects ----------
  function renderAllProjects() {
    var list = projects().filter(inScope).filter(archiveMatch);
    var q = S.query.toLowerCase();
    var run = list.filter(function (p) { return p.status === 'Running'; });
    var cnt = function (st) { return list.filter(function (p) { return p.status === st; }).length; };
    var rc = function (c) { return run.filter(function (p) { return p.rag.overall === c; }).length; };
    var shown = allShown();
    var h = renderPortfolioBar() +
      '<div class="flex flex-wrap items-center gap-2.5 mb-3"><div class="mr-2 text-center leading-none"><div class="text-[30px] font-extrabold">' + list.length + '</div><div class="text-[9px] font-semibold tracking-[.1em] text-[#6b7280] mt-0.5">TOTAL</div></div>' +
      '<span class="inline-flex items-center gap-2 rounded-full border border-[#b9cbe9] bg-[#e8f0fc] dark:bg-blue-900/30 dark:border-blue-800 px-3 py-1.5 text-[12.5px] font-semibold text-[#1a4fa0] dark:text-blue-300">' + run.length + ' Running ' + countDot(rc('Green'), '#16a34a') + countDot(rc('Yellow'), '#d97706') + countDot(rc('Red'), '#dc2626') + '</span>' +
      ['Not Started', 'On Hold', 'Closed', 'Stopped'].map(function (st) { var on = S.stFilter === st; return '<button type="button" data-act="stfilter:' + st + '" aria-pressed="' + on + '" class="rounded-full bg-[#e4e8ee] dark:bg-slate-700 px-3 py-1.5 text-[12.5px] font-semibold ' + (st === 'Closed' || st === 'Stopped' ? 'ppm-closed' : 'text-[#4b5563] dark:text-slate-300') + '" style="' + (on ? 'outline:2px solid #1a4fa0' : '') + '">' + cnt(st) + ' ' + st + '</button>'; }).join('') + '</div>' +
      '<div class="' + CARD + ' p-3 mb-3 flex flex-wrap items-center gap-2"><label class="relative flex-1 min-w-[220px] max-w-[380px]"><span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9aa3b2] text-[12px]">🔍</span><input data-input="query" value="' + esc(S.query) + '" placeholder="Search project #, name, phase, sponsor, lead, or ERP #…" class="w-full rounded-md border border-[#d5dbe4] dark:border-slate-600 dark:bg-slate-900 pl-8 pr-2 py-1.5 text-[12.5px] outline-none focus:border-[#1a4fa0]"></label>' + archiveSelect() +
      btn('Filters ▾', 'toast:One Filters button: State, Health, Type and archived projects. Each active filter shows as a chip you can remove.', 'rounded-full') + btn('⭐ Presets ▾', 'toast:Saved filter presets per user.', 'rounded-full') + btn('Columns (2) ▾', 'toast:Choose columns - your choice is saved to your profile.', 'rounded-full') +
      '<span class="ml-auto">' + flipBtn(shown.map(function (p) { return p.number; })) + '</span><span class="inline-flex rounded-md border border-[#d5dbe4] dark:border-slate-600 overflow-hidden text-[12px] font-semibold"><button data-act="view:list" class="px-3 py-1.5 ' + (S.view === 'list' ? 'bg-[#1a4fa0] text-white' : 'bg-white dark:bg-slate-800') + '">≡ List</button><button data-act="view:card" class="px-3 py-1.5 ' + (S.view === 'card' ? 'bg-[#1a4fa0] text-white' : 'bg-white dark:bg-slate-800 text-[#4b5563]') + '">▦ Card</button></span></div>';
    if (S.view === 'card') {
      h += '<div class="grid gap-3 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">' + shown.map(function (p) {
        var ms = nextMs(p);
        return '<div data-act="open:' + p.number + '" class="' + CARD + ' p-4 cursor-pointer hover:shadow-[0_4px_16px_rgba(20,30,60,.08)] transition-shadow"><div class="flex items-center justify-between mb-1.5"><span class="font-mono text-[11px] text-[#6b7280]">' + p.number + '</span><span class="inline-flex items-center">' + statusPill(p) + healthIcon(p) + '</span></div>' +
          '<div class="font-bold text-[13.5px] leading-snug mb-1">' + esc(p.name) + archivedTag(p) + '</div><div class="text-[11.5px] text-[#6b7280] mb-3">' + esc(p.portfolio) + ' · ' + esc(p.phase) + '</div>' +
          '<div class="grid grid-cols-4 gap-1.5 mb-3">' + ['timeline', 'budget', 'resources', 'scope'].map(function (k) { return '<div class="text-center rounded px-1 py-1 ' + PILL[ragKey(p.rag[k])] + '"><div class="text-[8.5px] font-bold tracking-wider uppercase opacity-80">' + (k === 'scope' ? 'Scope' : k === 'timeline' ? 'Schedule' : k) + '</div><div class="text-[11px] font-bold">' + esc(p.rag[k]) + '</div></div>'; }).join('') + '</div>' +
          '<div class="flex items-center justify-between text-[11.5px]">' + person(p.lead) + '<span class="text-[#6b7280]">' + (ms ? 'Next: ' + esc(ms.name) + ' · ' + msDate(ms, 'forecast') + attChip(msAtt(ms, p)) : 'No open milestones') + '</span></div></div>';
      }).join('') + '</div>';
    } else {
      h += '<div class="' + CARD + ' overflow-x-auto"><table class="w-full border-collapse text-[12.5px]"><thead><tr><th class="' + TH + ' w-6"></th><th class="' + TH + '">Health</th><th class="' + TH + '">Project #</th><th class="' + TH + '">Project Name</th><th class="' + TH + '">Portfolio</th><th class="' + TH + '">State</th><th class="' + TH + '">Phase</th><th class="' + TH + '">Priority</th><th class="' + TH + '">Lead</th></tr></thead><tbody>' +
        shown.map(function (p, i) {
          var ex = S.expanded[p.number];
          return '<tr data-act="open:' + p.number + '" class="cursor-pointer ' + (i % 2 ? 'bg-[#fafbfd] dark:bg-slate-800/60' : '') + ' hover:bg-[#f2f6fc] dark:hover:bg-slate-700/60"><td class="' + TD + ' text-[#9aa3b2] text-[10px]"><button data-act="expand:' + p.number + '" class="px-1">' + (ex ? '▾' : '▸') + '</button></td><td class="' + TD + ' whitespace-nowrap">' + healthBadge(p) + healthIcon(p) + '</td><td class="' + TD + ' font-mono text-[11.5px] text-[#4b5563] dark:text-slate-400">' + p.number + '</td><td class="' + TD + ' font-bold">' + esc(p.name) + archivedTag(p) + '</td><td class="' + TD + ' text-[#4b5563] dark:text-slate-300">' + esc(p.portfolio) + '</td><td class="' + TD + ' whitespace-nowrap">' + stateChip(p) + attChip(projAtt(p)) + '</td><td class="' + TD + '">' + esc(p.phase) + '</td><td class="' + TD + '">' + esc(p.priority) + '</td><td class="' + TD + '">' + person(p.lead) + '</td></tr>' +
            (ex ? '<tr class="bg-[#f7f9fc] dark:bg-slate-800"><td></td><td colspan="8" class="px-3 py-3 border-b border-[#eef1f5] dark:border-slate-700"><div class="flex flex-wrap gap-6 text-[12px]"><div><div class="text-[10px] uppercase tracking-wider text-[#6b7280] mb-1">RAG</div><div class="flex gap-1.5">' + ['timeline', 'budget', 'resources', 'scope'].map(function (k) { return '<span class="text-[10px] text-[#6b7280] uppercase">' + (k === 'timeline' ? 'sched' : k.slice(0, 5)) + '</span>' + ragBadge(p.rag[k]); }).join('') + '</div></div><div><div class="text-[10px] uppercase tracking-wider text-[#6b7280] mb-1">Sponsor</div>' + esc(p.sponsor) + '</div><div><div class="text-[10px] uppercase tracking-wider text-[#6b7280] mb-1">Dates</div>' + fmtDate(p.start) + ' → ' + fmtDate(p.end) + '</div><div><div class="text-[10px] uppercase tracking-wider text-[#6b7280] mb-1">ERP #</div>' + esc(p.erp) + '</div></div></td></tr>' : '');
        }).join('') + '</tbody></table></div>';
    }
    return h;
  }

  // ---------- tiles (My Projects / My Portfolio) ----------
  function tiles(list) {
    var run = list.filter(function (p) { return p.status === 'Running'; });
    var rc = function (c) { return run.filter(function (p) { return p.rag.overall === c; }).length; };
    var ms = allMs(list.filter(live)).filter(function (m) { return !m.actual; });
    // v1.8.2 -- Milestones on time: Overdue (a report went out after the date) and Past due (date
    // passed since the last report, counted once the next report is in) as in the app.
    var eff = ms.filter(function (m) { return m.status !== 'Not Started' && m.status !== 'Cancelled'; }).map(function (m) { var a = msAtt(m, m.p); return a && (a.k === 'overdue' || a.k === 'pastDue') ? a.k : m.status; });
    var ov = eff.filter(function (x) { return x === 'overdue'; }).length, pd = eff.filter(function (x) { return x === 'pastDue'; }).length;
    var del = eff.filter(function (x) { return x === 'Delayed'; }).length, ar = eff.filter(function (x) { return x === 'At Risk'; }).length, ot = eff.filter(function (x) { return x === 'On Track'; }).length;
    var counted = ov + del + ar + ot, otPct = counted ? Math.round(ot / counted * 100) : 0;
    var fin = list.filter(function (p) { return live(p) && totalBudget(p.financials) && p.status !== 'Not Started'; });
    var B = fin.reduce(function (s, p) { return s + totalBudget(p.financials); }, 0), A = fin.reduce(function (s, p) { return s + p.financials.opexActual + p.financials.capexActual; }, 0);
    var burn = B ? Math.round(A / B * 100) : 0;
    // v1.9 -- estimate at completion (latest status report that carries one) vs approved budget.
    var eacP = fin.map(function (p) { var h = p.statusHistory.filter(function (x) { return x.eac; })[0]; return h ? { e: h.eac, b: totalBudget(p.financials) } : null; }).filter(Boolean);
    var EAC = eacP.reduce(function (s2, x) { return s2 + x.e; }, 0), EB = eacP.reduce(function (s2, x) { return s2 + x.b; }, 0), ePct = EB ? Math.round((EAC - EB) / EB * 100) : 0;
    var eacLine = eacP.length ? '<div class="text-[10.5px] text-[#6b7280]">Estimate at completion ' + fmtMoney(EAC) + ' vs ' + fmtMoney(EB) + ' approved (' + (ePct >= 0 ? '+' : '') + ePct + '%) · ' + eacP.length + ' of ' + fin.length + ' projects with an estimate</div>' : '';
    var blk = allRisks(list.filter(live)).filter(function (r) { return r.status !== 'Accepted' && (r.sponsorAttention || (r.type === 'Issue' && (r.rating === 'Critical' || r.rating === 'High'))); }); // v1.9.2
    var blockers = blk.length, blkIss = blk.filter(function (r) { return r.type === 'Issue' && (r.rating === 'Critical' || r.rating === 'High'); }).length, blkFlag = blk.filter(function (r) { return r.sponsorAttention; }).length, blkProj = blk.map(function (r) { return r.p.number; }).filter(function (n, i, a) { return a.indexOf(n) === i; }).length;
    var due = list.filter(function (p) { return p.status === 'Running'; }), sub = due.filter(function (p) { return p.statusHistory[0] && p.statusHistory[0].submitted; }).length;
    var t30 = new Date(DATA.today); t30.setUTCDate(t30.getUTCDate() + 30); var up = ms.filter(function (m) { return m.forecast >= DATA.today && new Date(m.forecast) <= t30; }).length;
    var tile = function (title, body) { return '<div class="' + CARD + ' px-4 py-3"><div class="text-[10.5px] font-semibold uppercase tracking-[.08em] text-[#6b7280] mb-1.5">' + title + '</div>' + body + '</div>'; };
    return '<div class="grid gap-3 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 mb-3">' +
      tile('RAG Health', '<div class="flex items-center gap-2"><span class="text-[20px] font-extrabold mr-1">' + run.length + '</span>' + countDot(rc('Green'), '#16a34a').replace('min-w-[22px] h-[22px]', 'min-w-[26px] h-[26px]') + countDot(rc('Yellow'), '#d97706').replace('min-w-[22px] h-[22px]', 'min-w-[26px] h-[26px]') + countDot(rc('Red'), '#dc2626').replace('min-w-[22px] h-[22px]', 'min-w-[26px] h-[26px]') + '</div>' + bar([[rc('Green'), '#16a34a'], [rc('Yellow'), '#d97706'], [rc('Red'), '#dc2626']])) +
      tile('Milestones on time', '<div class="text-[20px] font-extrabold ' + (otPct >= 80 ? 'text-[#16a34a]' : otPct >= 60 ? 'text-[#d97706]' : 'text-[#dc2626]') + '">' + otPct + '% on track</div><div class="text-[10.5px] text-[#6b7280]">' + ov + ' Overdue · ' + del + ' Delayed · ' + ar + ' At Risk · ' + ot + ' On Track' + (pd ? ' · ' + pd + ' past due' : '') + '</div>' + bar([[ov, '#b42318'], [del, '#c2410c'], [ar, '#d97706'], [ot, '#16a34a']])) +
      burnTile(list, fin, A, B, eacP, EAC, EB, ePct, tile) +
      tile('Active Blockers', '<div class="text-[20px] font-extrabold ' + (blockers ? 'text-[#dc2626]' : '') + '">' + blockers + '</div><div class="text-[10.5px] text-[#6b7280]">' + (blockers ? blkIss + ' high/critical issues · ' + blkFlag + ' flagged for sponsor · in ' + blkProj + ' project' + (blkProj === 1 ? '' : 's') : 'No open high/critical issues and nothing flagged for sponsor') + '</div>') +
      '</div><div class="grid gap-3 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 mb-3">' +
      tile('Reporting Compliance', '<div class="text-[16px] font-bold">' + sub + ' of ' + due.length + ' <span class="text-[12px] font-normal text-[#6b7280]">' + fullMonth(CUR).split(' ')[0] + ' reports submitted</span></div>') +
      tile('Upcoming Milestones (next 30 days)', '<div class="text-[16px] font-bold">' + up + '</div>') + tile('Schedule check', (function () {
        var hits = list.filter(function (p) { return !ended(p) && !archived(p); }).map(function (p) { return { p: p, c: schedCheck(p) }; }).filter(function (x) { return x.c.endPassed || x.c.msAfter; });
        if (!hits.length) return '<div class="text-[16px] font-bold text-[#16a34a]">All dates consistent</div>';
        return '<div class="text-[16px] font-bold text-[#d97706]">' + hits.length + ' project' + (hits.length === 1 ? '' : 's') + '</div>' + hits.map(function (x) {
          return '<a href="#" data-act="open:' + x.p.number + '" class="block text-[11.5px] mt-1 hover:underline"><b>' + x.p.number + '</b> · ' + [x.c.endPassed ? 'End date passed' : '', x.c.msAfter ? 'Milestone after end (' + fmtDate(x.c.latest) + ')' : ''].filter(Boolean).join(' · ') + '</a>';
        }).join('');
      })()) + '</div>';
  }
  // v1.9.2 -- Financial Burn leads with the year: this year's actual against the year's latest estimate (LE).
  // Title: the Finance import months (closed projects count in the figures but don't widen the range).
  // Red lines only when projects are above their year LE or the estimate at completion is above budget.
  function burnTile(list, fin, A, B, eacP, EAC, EB, ePct, tile) {
    var yr = fyLabel();
    var yl = list.filter(function (p) { var f = p.financials; return p.status !== 'Not Started' && (f.opexPlanYear || 0) + (f.capexPlanYear || 0) > 0; });
    var le = function (p) { return (p.financials.opexPlanYear || 0) + (p.financials.capexPlanYear || 0); }, ytd = function (p) { return (p.financials.opexActualYtd || 0) + (p.financials.capexActualYtd || 0); };
    var LE = yl.reduce(function (s2, p) { return s2 + le(p); }, 0), YTD = yl.reduce(function (s2, p) { return s2 + ytd(p); }, 0), pct = LE ? Math.round(YTD / LE * 100) : 0;
    var mon = yl.some(function (p) { return !ended(p); }) ? [DATA.finMonth] : [], yeOver = yl.filter(function (p) { return live(p) && p.yearEnd > le(p); }).length;
    var fm = function (ym) { return ym.slice(5, 7) + '.' + ym.slice(0, 4); }, range = '';
    if (mon.length) { var a = mon[0], z = mon[mon.length - 1]; range = a === z ? fm(a) : a.slice(0, 4) === z.slice(0, 4) ? a.slice(5, 7) + '–' + fm(z) : fm(a) + '–' + fm(z); }
    var over = yl.filter(function (p) { return ytd(p) > le(p); }).length;
    var alerts = (yeOver ? '<div class="text-[10.5px] font-semibold text-[#dc2626]">⚠ ' + X('portfolioKpiLayout.burnYearEndOver', { year: yr }, yeOver) + '</div>' : '') + (over ? '<div class="text-[10.5px] font-semibold text-[#dc2626]">⚠ ' + (S.lang === 'de' ? over + (over === 1 ? ' Projekt über seinem LE für ' : ' Projekte über ihrem LE für ') + yr : over + ' project' + (over === 1 ? ' above its ' : 's above their ') + yr + ' LE') + '</div>' : '') + (eacP.length && ePct > 0 ? '<div class="text-[10.5px] font-semibold text-[#dc2626]">⚠ Estimate at completion ' + ePct + '% over approved</div>' : '');
    var tip = fin.length + ' of ' + list.filter(live).length + ' projects have Finance data.' + (eacP.length ? ' Estimate at completion ' + fmtMoney(EAC) + ' vs ' + fmtMoney(EB) + ' approved (' + (ePct >= 0 ? '+' : '') + ePct + '%), ' + eacP.length + ' of ' + fin.length + ' projects with an estimate.' : '');
    return '<div title="' + esc(tip) + '">' + tile('Financial Burn' + (range ? ' <span class="normal-case tracking-normal">(' + range + ')</span>' : ''),
      '<div class="text-[20px] font-extrabold">' + pct + '%</div><div class="text-[10.5px] text-[#4b5563] dark:text-slate-300 font-semibold">' + yr + ': ' + fmtMoney(YTD) + ' of ' + fmtMoney(LE) + ' LE</div>' +
      (B ? '<div class="text-[10.5px] text-[#6b7280]">All years: ' + fmtMoney(A) + ' of ' + fmtMoney(B) + ' approved (' + Math.round(A / B * 100) + '%)</div>' : '') + alerts +
      bar([[Math.min(pct, 100), pct > 100 ? '#dc2626' : '#16a34a'], [Math.max(0, 100 - pct), '#6b7280']])) + '</div>';
  }
  // v1.9.2 -- simple formatting in long texts: "- " bullets, **bold**, *italic*. A first line without
  // a bullet stays next to its label.
  function rich(t) {
    var inl = function (x) { return esc(x).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>'); };
    var out = '', ul = false;
    String(t == null ? '' : t).split(/\r?\n/).forEach(function (ln, i) {
      var m = /^\s*[-•]\s+(.*)$/.exec(ln);
      if (m) { if (!ul) { out += '<ul class="ppm-ul">'; ul = true; } out += '<li>' + inl(m[1]) + '</li>'; return; }
      if (ul) { out += '</ul>'; ul = false; } else if (i > 0) out += '<br>';
      out += inl(ln);
    });
    return out + (ul ? '</ul>' : '');
  }
  function anyYellowRed(r) { return ['timeline', 'budget', 'resources', 'scope'].some(function (k) { return r[k] === 'Yellow' || r[k] === 'Red'; }); }
  // v1.9.2 -- Flip through: open the projects of the list one after the other, in the order shown.
  function flipBtn(nums) { return nums.length ? '<button type="button" data-act="flipstart" data-nums="' + esc(nums.join('|')) + '" title="Open the projects of this list one after the other, in the order shown" class="inline-flex items-center gap-1 rounded-md border border-[#1a4fa0] bg-white dark:bg-slate-800 px-2.5 py-1 text-[12px] font-semibold text-[#1a4fa0] dark:text-blue-300 hover:bg-[#f5f8fd] whitespace-nowrap">▶ Flip through (' + nums.length + ')</button>' : ''; }
  function flipBar() {
    var F = S.flip, n = F.list.length;
    return '<div role="navigation" aria-label="Flip through projects" class="ppm-flipbar mt-2 flex flex-wrap items-center gap-2 rounded-lg border border-[#b9cbe9] bg-[#e8f0fc] dark:bg-blue-900/30 dark:border-blue-800 px-3 py-1.5 text-[12.5px]">' +
      '<b class="text-[#1a4fa0] dark:text-blue-300">Flip through projects</b>' +
      '<button type="button" data-act="flip:-1" ' + (F.i === 0 ? 'disabled ' : '') + 'class="px-2 py-0.5 rounded font-semibold text-[#1a4fa0] dark:text-blue-300 hover:bg-white/70' + (F.i === 0 ? ' opacity-40' : '') + '">‹ Previous</button>' +
      '<span class="font-bold tabular-nums">' + (F.i + 1) + ' / ' + n + '</span>' +
      '<button type="button" data-act="flip:1" ' + (F.i === n - 1 ? 'disabled ' : '') + 'class="px-2 py-0.5 rounded font-semibold text-[#1a4fa0] dark:text-blue-300 hover:bg-white/70' + (F.i === n - 1 ? ' opacity-40' : '') + '">Next ›</button>' +
      '<span class="text-[11px] text-[#6b7280] dark:text-slate-400">or use the ← → keys, Esc to end</span>' +
      '<button type="button" data-act="flipend" class="ml-auto rounded-md border border-[#d5dbe4] bg-white dark:bg-slate-800 dark:border-slate-600 px-2.5 py-0.5 text-[12px] font-semibold">End flip-through</button></div>';
  }
  function flipTo(i) { var F = S.flip; if (!F) return; F.i = Math.max(0, Math.min(F.list.length - 1, i)); S.project = F.list[F.i]; S.riskCell = null; S._keepScroll = false; render(); var sc = ROOT.querySelector('.ppm-scroll'); if (sc) sc.scrollTop = 0; }
  function flipEnd() { var F = S.flip; S.flip = null; if (F) go(F.from); }
  function allShown() {
    var q = S.query.toLowerCase();
    return projects().filter(inScope).filter(function (p) { return archiveMatch(p) && (S.stFilter ? p.status === S.stFilter : archived(p) || !ended(p)) && (!q || (p.number + ' ' + p.name + ' ' + p.lead + ' ' + p.sponsor + ' ' + p.phase).toLowerCase().indexOf(q) !== -1); });
  }
  function renderMyProjects() {
    var me = DATA.currentUser.name;
    var list = projects().filter(function (p) { return isMyProject(p, me) && inScope(p) && (S.showClosedMyProjects ? true : live(p)); });
    var closedCount = projects().filter(function (p) { return isMyProject(p, me) && !live(p); }).length;
    var h = renderPortfolioBar() + pageTitle('My Projects', 'Projects where you are Sponsor, Project Leader, Deputy or on the team.') + myTabs();
    if (S.myTab === 'alloc') return h + renderMyAlloc();
    var st = aiList('steering').length; h += renderNeedsYou() + teamLine() + (st ? '<div style="display:flex;justify-content:flex-end;margin-bottom:8px">' + btn('✦ ' + X('askAi.btnSteering') + ' (' + st + ')', 'ai:steering') + '</div>' : '') + tiles(list);
    h += '<div class="' + CARD + ' overflow-x-auto p-3"><div class="flex flex-wrap justify-between items-center gap-2 mb-2"><span class="text-[12px] text-[#6b7280] font-semibold">' + list.length + ' project' + (list.length === 1 ? '' : 's') + ' assigned to ' + esc(me) + '</span><span class="inline-flex items-center gap-3"><label class="inline-flex items-center gap-1.5 text-[12px] text-[#6b7280] cursor-pointer"><input type="checkbox" data-act="toggle-closed-my" ' + (S.showClosedMyProjects ? 'checked' : '') + ' class="accent-[#1a4fa0]">Show closed and stopped projects (' + closedCount + ')</label>' + flipBtn(list.map(function (p) { return p.number; })) + '</span></div><table class="w-full border-collapse text-[12.5px]"><thead><tr>' +
      ['Status', 'Project #', 'Project Name', 'Portfolio', 'Phase', 'Sponsor', 'Lead', 'Deputy', 'Reporting'].map(function (t) { return '<th class="' + TH + '">' + t + '</th>'; }).join('') + '</tr></thead><tbody>' +
      (list.length ? list.map(function (p) {
        var last = p.statusHistory[0];
        var rep = p.status === 'Not Started' ? '<span class="text-[#9aa3b2]">-</span>' : last && last.submitted ? '<span class="text-[#15803d] text-[11.5px]">✔ Submitted ' + fmtDate(last.submitted) + '</span>' : '<button data-act="toast:Opens the Status Report wizard for this month." class="inline-flex items-center gap-1 rounded border border-[#f59e0b] bg-[#fffaf0] text-[#b45309] px-2 py-0.5 text-[11px] font-semibold">⏰ Overdue - Start Status Report</button>';
        var mine = function (n) { return n === me ? '<b class="text-[#1a4fa0] dark:text-blue-300">' + esc(n) + '</b> <span class="text-[#1a4fa0] dark:text-blue-300 text-[8px]">●</span>' : esc(n); };
        return '<tr data-act="open:' + p.number + '" class="cursor-pointer hover:bg-[#f2f6fc] dark:hover:bg-slate-700/60"><td class="' + TD + ' whitespace-nowrap">' + ragBadge(p.status === 'Running' ? p.rag.overall : p.status) + healthIcon(p) + '</td><td class="' + TD + ' font-bold">' + p.number + '</td><td class="' + TD + '">' + esc(p.name) + '</td><td class="' + TD + ' text-[#4b5563] dark:text-slate-300">' + esc(p.portfolio) + '</td><td class="' + TD + '">' + p.type + ' - ' + esc(p.phase) + '</td><td class="' + TD + '"><span class="inline-flex items-center gap-1.5">' + avatar(p.sponsor) + mine(p.sponsor) + '</span></td><td class="' + TD + '"><span class="inline-flex items-center gap-1.5">' + avatar(p.lead) + mine(p.lead) + '</span></td><td class="' + TD + '">' + (p.deputy ? '<span class="inline-flex items-center gap-1.5">' + avatar(p.deputy) + mine(p.deputy) + '</span>' : '-') + '</td><td class="' + TD + '">' + rep + '</td></tr>';
      }).join('') : '<tr><td colspan="9" class="p-6 text-center text-[#6b7280]">No projects found where you are Project Leader, Deputy, or Sponsor in the selected filter.</td></tr>') + '</tbody></table></div>';
    return h;
  }
  function renderMyPortfolio() {
    var owned = getOwnedPortfolios();
    if (!owned.length) {
      return pageTitle('My Portfolio', 'Portfolio Manager view') + '<div class="' + CARD + ' p-8 text-center text-[#6b7280]">You do not own any portfolios. My Portfolio is only available for Portfolio Managers.</div>';
    }
    var list = projects().filter(function (p) {
      if (owned.indexOf(p.portfolio) === -1) return false;
      var activeOwned = S.portfolios.filter(function (pf) { return owned.indexOf(pf) !== -1; });
      if (activeOwned.length && activeOwned.indexOf(p.portfolio) === -1) return false;
      return S.showClosedPf ? !archived(p) : live(p);
    });
    var h = pageTitle('My Portfolio', 'Your owned portfolio' + (owned.length > 1 ? 's' : '') + ' (' + owned.join(', ') + ') at a glance - click any tile or card below to see what’s behind the number.') +
      '<div style="display:flex;justify-content:flex-end;margin:-4px 0 6px"><label class="inline-flex items-center gap-1.5 text-[12px] text-[#6b7280] cursor-pointer" title="Closed and stopped projects are left out of the tiles and the list unless this is on. Archived projects are always left out."><input type="checkbox" data-act="toggle-closed-pf" ' + (S.showClosedPf ? 'checked' : '') + ' class="accent-[#1a4fa0]">Show closed and stopped projects</label></div>' +
      renderPortfolioBar('Showing only portfolios you own as Portfolio Manager.', owned) + '<div style="display:flex;justify-content:flex-end;margin-bottom:8px">' + btn('✦ ' + X('askAi.btnPortfolio'), 'ai:portfolio') + '</div>' +
      tiles(list) + recentCard(list, true);
    h += '<div class="' + CARD + ' overflow-x-auto p-3"><div class="font-bold text-[13px] mb-1">Projects in scope (' + list.length + ')</div><table class="w-full border-collapse text-[12.5px]"><thead><tr>' +
      ['Project', 'Portfolio', 'RAG', 'Phase', 'Next Milestone', 'Burn %', 'Blockers', 'PL'].map(function (t) { return '<th class="' + TH + '">' + t + '</th>'; }).join('') + '</tr></thead><tbody>' +
      (list.length ? list.map(function (p) {
        var ms = nextMs(p), B = totalBudget(p.financials), burn = B && p.status !== 'Not Started' ? Math.round((p.financials.opexActual + p.financials.capexActual) / B * 100) : null;
        var bl = openRisks(p).filter(function (r) { return r.rating === 'Critical' || r.rating === 'High'; }).length;
        return '<tr class="hover:bg-[#f2f6fc] dark:hover:bg-slate-700/60"><td class="' + TD + '"><a href="#" data-act="open:' + p.number + '" class="font-semibold text-[#1a4fa0] dark:text-blue-300 hover:underline">' + p.number + ' - ' + esc(p.name) + '</a></td><td class="' + TD + ' text-[#4b5563] dark:text-slate-300">' + esc(p.portfolio) + '</td><td class="' + TD + ' whitespace-nowrap">' + ragBadge(p.status === 'Running' ? p.rag.overall : p.status) + healthIcon(p) + '</td><td class="' + TD + '">' + esc(p.phase) + '</td><td class="' + TD + '">' + (ms ? esc(ms.name) + ' (' + msDate(ms, 'forecast') + ')' : '-') + '</td><td class="' + TD + ' ' + (burn > 85 ? 'text-[#dc2626] font-semibold' : '') + '">' + (burn == null ? '-' : burn + '%') + '</td><td class="' + TD + ' ' + (bl ? 'font-semibold' : '') + '">' + bl + '</td><td class="' + TD + '">' + esc(p.lead) + '</td></tr>';
      }).join('') : '<tr><td colspan="8" class="p-6 text-center text-[#6b7280]">No projects found in the selected portfolio filter.</td></tr>') + '</tbody></table></div>';
    return h;
  }

  // ---------- Search ----------
  function renderSearch() {
    var q = S.searchQ.toLowerCase(), list = projects().filter(archiveMatch);
    var mp = q.length < 3 ? [] : list.filter(function (p) { return (p.number + ' ' + p.name).toLowerCase().indexOf(q) !== -1; });
    var mm = q.length < 3 ? [] : allMs(list).filter(function (m) { return (m.name + ' ' + m.p.name).toLowerCase().indexOf(q) !== -1; });
    var mr = q.length < 3 ? [] : allRisks(list).filter(function (r) { return (r.description + ' ' + r.p.name).toLowerCase().indexOf(q) !== -1; });
    var x110; var sec = function (title, n, rows) { return '<div class="' + CARD + ' mb-3"><div class="px-4 py-2 border-b border-[#e1e5eb] dark:border-slate-700 font-bold text-[12.5px]">' + title + ' <span class="text-[#6b7280] font-normal">(' + n + ')</span></div>' + (rows || '<div class="px-4 py-3 text-[#9aa3b2] text-[12px]">No matches.</div>') + '</div>'; };
    var row = function (act, a, b, c) { return '<button data-act="' + act + '" class="flex w-full items-center gap-3 px-4 py-2 text-left border-b border-[#eef1f5] dark:border-slate-700 last:border-0 hover:bg-[#f2f6fc] dark:hover:bg-slate-700/60">' + a + '<span class="font-semibold">' + b + '</span><span class="ml-auto text-[11.5px] text-[#6b7280]">' + c + '</span></button>'; };
    x110 = search110(S.searchQ, sec, row);
    return pageTitle('Search', W('One search across projects, milestones, risks &amp; issues, change requests, project requests, lessons and actions.', 'Eine Suche über Projekte, Meilensteine, Risiken &amp; Probleme, Änderungsanträge, Projektanträge, Erkenntnisse und Massnahmen.')) +
      '<div class="' + CARD + ' p-3 mb-3"><input data-input="searchQ" value="' + esc(S.searchQ) + '" placeholder="Type at least 3 characters…" class="w-full rounded-md border border-[#d5dbe4] dark:border-slate-600 dark:bg-slate-900 px-3 py-2 text-[13px] outline-none focus:border-[#1a4fa0]"><div class="flex flex-wrap gap-4 mt-2 text-[12px]">' + ['Projects', 'Milestones', 'Risks &amp; Issues', 'Change Requests', X('requests.navLabel'), X('lessons.sourceLabel'), X('actions.pageTitle')].map(function (t) { return '<label class="inline-flex items-center gap-1.5"><input type="checkbox" checked class="accent-[#1a4fa0]">' + t + '</label>'; }).join('') + '<label class="inline-flex items-center gap-1.5 text-[#6b7280]"><input type="checkbox" class="accent-[#1a4fa0]">Include closed projects</label>' + archiveSelect() + '</div><div class="text-[11.5px] text-[#6b7280] mt-2">' + (mp.length + mm.length + mr.length + x110.n) + W(' results across 7 of 7 sources', ' Treffer in 7 von 7 Quellen') + '</div></div>' +
      sec('Projects', mp.length, mp.map(function (p) { return row('open:' + p.number, statusPill(p) + healthIcon(p), p.number + ' - ' + esc(p.name), esc(p.phase)); }).join('')) +
      sec('Milestones', mm.length, mm.slice(0, 8).map(function (m) { return row('open:' + m.p.number + ':milestones', '<span>' + (MS_ICON[m.type] || '🏁') + '</span>', esc(m.name), m.p.number + ' · ' + msDate(m, 'forecast') + ' · <span class="' + (MS_CLS[m.status] || '') + '">' + m.status + '</span>'); }).join('')) +
      sec('Risks &amp; Issues', mr.length, mr.slice(0, 8).map(function (r) { return row('open:' + r.p.number + ':risks', ratingBadge(r.rating), esc(r.description), r.p.number + ' · ' + r.type); }).join('')) + x110.h;
  }


  // ---------- v1.9: Needs you (My Projects) -- mirrors utils/needsYou.ts ----------
  var FULLMON = { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June', Jul: 'July', Aug: 'August', Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December' };
  function fullMonth(ym) { var l = monthLabel(ym).split(' '); return FULLMON[l[0]] + ' ' + l[1]; }
  function isOpenRisk(r) { return ['Resolved', 'Closed', 'Accepted'].indexOf(r.status) === -1; }
  function crApprover(p, c) { return c.sendTo === 'Portfolio owner' ? (DATA.portfolioManagers[p.portfolio] || '') : p.sponsor; }
  function needsYou(me) {
    var items = [];
    projects().filter(function (p) { return live(p) && !archived(p); }).forEach(function (p) {
      var leads = p.lead === me || p.deputy === me;
      if (leads && p.status === 'Running' && p.statusHistory[0] && !p.statusHistory[0].submitted) items.push({ k: 'reportOverdue', n: 1, p: p });
      if (leads) {
        var ms = p.milestones.filter(function (m) { var a = msAtt(m, p); return a && (a.k === 'overdue' || a.k === 'pastDue'); }).length;
        if (ms) items.push({ k: 'milestonesOverdue', n: ms, p: p });
        var no = p.risks.filter(function (r) { return isOpenRisk(r) && (r.rating === 'High' || r.rating === 'Critical') && !r.owner; }).length;
        if (no) items.push({ k: 'risksNoOwner', n: no, p: p });
      }
      var ap = p.changeRequests.filter(function (c) { return c.status === 'Submitted' && crApprover(p, c) === me; }).length;
      if (ap) items.push({ k: 'approvals', n: ap, p: p });
      var mine = p.risks.filter(function (r) { return isOpenRisk(r) && r.owner === me && r.target && r.target < DATA.today; }).length;
      if (mine) items.push({ k: 'myRisksOverdue', n: mine, p: p });
      if (p.sponsor === me) {
        var fl = p.risks.filter(function (r) { return r.sponsorAttention && isOpenRisk(r) && !r.seen; });
        var si = fl.filter(function (r) { return r.type === 'Issue'; }).length, sr = fl.length - si;
        if (si) items.push({ k: 'sponsorIssues', n: si, p: p });
        var rep = p.statusHistory.filter(function (x) { return x.submitted; })[0];
        if (rep && rep.sponsorNote && !rep.seen) items.push({ k: 'sponsorNote', n: 1, p: p, month: rep.month });
        if (sr) items.push({ k: 'sponsorAttention', n: sr, p: p });
      }
    });
    var oa = myOverAllocation(me); if (oa) items.push(oa); needs110(items);
    var ORD = ['reportOverdue', 'approvals', 'myRisksOverdue', 'actionsDue', 'overAllocated', 'milestonesOverdue', 'sponsorIssues', 'sponsorNote', 'sponsorAttention', 'risksNoOwner', 'lessonsToReview', 'benefitToMeasure'];
    return items.sort(function (a, b) { return (ORD.indexOf(a.k) - ORD.indexOf(b.k)) || (b.n - a.n) || ((a.p ? a.p.number : '') < (b.p ? b.p.number : '') ? -1 : 1); });
  }
  function nyText(it) {
    var n = it.n, pl = n !== 1;
    if (it.k === 'overAllocated') return X('needsYou.overAllocated', { pct: it.pct + '%', month: tr(fullMonth(it.month)), available: it.avail + '%' });
    if (it.k === 'benefitToMeasure') return X('needsYou.benefitToMeasure') + ': ' + esc(it.title);
    if (it.k === 'actionsDue' || it.k === 'lessonsToReview') return X('needsYou.' + it.k, {}, n);
    return { reportOverdue: 'status report overdue', approvals: n + (pl ? ' change requests wait' : ' change request waits') + ' for your decision', myRisksOverdue: n + (pl ? ' of your risks or issues are past their target date' : ' of your risks or issues is past its target date'),
      milestonesOverdue: n + (pl ? ' milestones' : ' milestone') + ' overdue or past due', sponsorAttention: n + (pl ? ' risks' : ' risk') + ' flagged for your attention as sponsor', sponsorIssues: n + (pl ? ' issues' : ' issue') + ' flagged for your attention as sponsor', sponsorNote: 'note for you as sponsor in the ' + (it.month ? fullMonth(it.month) : '') + ' report', overAllocated: 'You are planned at ' + it.pct + '% in ' + (it.month ? fullMonth(it.month) : '') + ', more than your available ' + it.avail + '%', risksNoOwner: n + (pl ? ' High/Critical risks or issues' : ' High/Critical risk or issue') + ' without an owner' }[it.k];
  }
  var NY_BTN = { overAllocated: ['Open My allocations', 'mytab:alloc'], sponsorIssues: ['Open overview', 'overview'], sponsorNote: ['Open overview', 'overview'], reportOverdue: ['Start report', 'toast:Opens the Status Report wizard for this month.'], approvals: ['Open approvals', 'crs'], myRisksOverdue: ['Open risks', 'risks'], milestonesOverdue: ['Open milestones', 'milestones'], sponsorAttention: ['Open risks', 'risks'], risksNoOwner: ['Open risks', 'risks'] };
  function renderNeedsYou() {
    var items = needsYou(DATA.currentUser.name), box = 'border:1px solid #c7d3e8;background:#f5f8fd;color:#1f2430;border-radius:8px;padding:10px 14px;margin-bottom:12px';
    if (!items.length) return '<div style="' + box + '" class="text-[12.5px]"><b class="text-[#1a4fa0]">Needs you</b><div class="text-[#6b7280] mt-1">You\'re up to date: no report due, nothing waiting for your decision, no overdue milestones.</div></div>';
    var shown = S.needsAll ? items : items.slice(0, 5);
    return '<div style="' + box + '"><div class="font-bold text-[13px] text-[#1a4fa0] mb-1">Needs you</div>' + shown.map(function (it) {
      var b = { actionsDue: [X('needsYou.openActions'), 'notes:' + (it.p && it.p.number) + ':actions'], lessonsToReview: [X('needsYou.openLessons'), 'notes:' + (it.p && it.p.number) + ':lessons'], benefitToMeasure: [X('needsYou.openBenefit'), 'snode:' + it.node], approvals: [X('needsYou.openApprovals'), 'go:approvals'] }[it.k] || NY_BTN[it.k], act = /^(notes|snode|go):/.test(b[1]) ? b[1] : b[1].indexOf('toast:') === 0 || b[1].indexOf('mytab:') === 0 ? b[1] : 'open:' + it.p.number + ':' + b[1];
      return '<div style="display:flex;align-items:center;gap:10px;padding:5px 0;border-top:1px solid #e3e9f3" class="text-[12.5px]"><span style="flex:1;min-width:0">' + (it.p ? '<a href="#" data-act="open:' + it.p.number + '" style="color:#b42318;font-weight:700">' + it.p.number + '</a> ' + nyText(it) + ' <span class="text-[#6b7280]">· ' + esc(it.p.name) + '</span>' : nyText(it)) + '</span><button type="button" data-act="' + act + '" style="border:1px solid #1a4fa0;color:#1a4fa0;background:#fff;border-radius:6px;padding:2px 10px;font-size:11.5px;font-weight:600;white-space:nowrap">' + b[0] + '</button></div>';
    }).join('') + (items.length > 5 ? '<a href="#" data-act="needsall" class="inline-block mt-1 text-[12px] font-semibold text-[#1a4fa0]">' + (S.needsAll ? 'Show fewer' : 'Show all (' + items.length + ')') + '</a>' : '') + '</div>';
  }

  // ---------- v1.9: sortable tables (milestones, risks): a third click goes back to the stored order ----------
  function sortTh(tbl, key, label) { var st = S.sort[tbl] || {}, on = st.k === key; return '<th class="' + TH + ' cursor-pointer" data-act="sort:' + tbl + ':' + key + '" title="Sort">' + label + (on ? (st.d > 0 ? ' ▲' : ' ▼') : '') + '</th>'; }
  function sortRows(tbl, rows, get) { var st = S.sort[tbl]; if (!st || !st.k) return rows; return rows.slice().sort(function (a, b) { var x = get(a, st.k), y = get(b, st.k); x = x == null ? '' : x; y = y == null ? '' : y; return (x < y ? -1 : x > y ? 1 : 0) * st.d; }); }

  // ---------- v1.9: Present -- full-screen slides (→ next, ← back, Esc). The app shows its export pages. ----------
  var SLIDE_W = 1280, SLIDE_H = 720;
  var RAGC = { Green: '#16a34a', Yellow: '#d97706', Red: '#dc2626' };
  function slideFrame(title, sub, body, p) {
    return '<div style="width:' + SLIDE_W + 'px;height:' + SLIDE_H + 'px;display:flex;flex-direction:column;background:#fff;color:#1f2430">' +
      '<div style="background:#1a4fa0;color:#fff;padding:18px 36px;display:flex;align-items:baseline;gap:14px"><span style="font-size:22px;font-weight:800">' + esc(title) + '</span><span style="font-size:14px;opacity:.85">' + esc(sub || '') + '</span></div>' +
      '<div style="flex:1;padding:22px 36px;overflow:hidden;font-size:14px">' + body + '</div>' +
      '<div style="padding:10px 36px;border-top:1px solid #e1e5eb;font-size:11.5px;color:#6b7280;display:flex;justify-content:space-between"><span>' + esc(p ? p.number + ' · ' + p.name : DATA.tenant) + '</span><span><img src="' + LOGO + '" alt="" width="14" height="14" style="display:inline-block;vertical-align:-2px"> Made with PPM Compass · ' + fmtDate(DATA.today) + '</span></div></div>';
  }
  function slideTitle(kicker, big, small, chips) {
    return '<div style="width:' + SLIDE_W + 'px;height:' + SLIDE_H + 'px;background:#1a4fa0;color:#fff;display:flex;flex-direction:column;justify-content:center;padding:0 90px">' +
      '<div style="font-size:15px;letter-spacing:.14em;font-weight:700;opacity:.8;text-transform:uppercase">' + esc(kicker) + '</div><div style="font-size:54px;font-weight:800;line-height:1.1;margin-top:14px">' + big + '</div><div style="font-size:24px;margin-top:10px;opacity:.92">' + small + '</div>' + (chips || '') + '</div>';
  }
  function ragChip(label, v, shown) { return '<span style="display:inline-block;min-width:150px;padding:10px 14px;border-radius:8px;background:' + (RAGC[v] || '#6b7280') + ';color:#fff;margin-right:12px"><span style="display:block;font-size:11px;letter-spacing:.1em;font-weight:700;opacity:.85;text-transform:uppercase">' + label + '</span><span style="font-size:20px;font-weight:800">' + esc(shown != null ? shown : (v || '-')) + '</span></span>'; }
  function projectSlides(p) {
    var last = p.statusHistory.filter(function (h) { return h.submitted; })[0], mon = last ? fullMonth(last.month) : '';
    var chips = '<div style="margin-top:34px">' + ragChip('Schedule', p.rag.timeline) + ragChip('Budget', p.rag.budget) + ragChip('Resources', p.rag.resources) + ragChip('Scope/Qual.', p.rag.scope) + '</div><div style="margin-top:26px;font-size:15px;opacity:.85">Project lead: ' + esc(p.lead) + ' · Sponsor: ' + esc(p.sponsor) + ' · ' + esc(p.status) + '</div>';
    var col = function (t, b) { return '<div style="flex:1;border:1px solid #e1e5eb;border-radius:8px;padding:14px 16px"><div style="font-weight:800;font-size:15px;margin-bottom:6px">' + t + '</div><div style="line-height:1.5">' + b + '</div></div>'; };
    var status = '<div style="display:flex;gap:16px;margin-bottom:16px;align-items:flex-start">' + ragChip('Overall', p.status === 'Running' ? p.rag.overall : p.status) + '<div style="flex:1;font-size:13.5px;color:#4b5563;line-height:1.6"><b>Phase:</b> ' + esc(p.phase) + ' · <b>Priority:</b> ' + esc(p.priority) + ' · <b>Dates:</b> ' + fmtDate(p.start) + ' → ' + fmtDate(p.end) + '<br><b>Goal:</b> ' + esc(p.goal) + '</div></div>' +
      '<div style="display:flex;gap:16px">' + col('Achievements' + (mon ? ' - ' + mon : ''), esc(p.achievements)) + col('Plan for next period', esc(p.nextSteps)) + '</div>' + (p.ragReason ? '<div style="margin-top:16px;border-left:4px solid #d97706;padding-left:12px"><b>Status yellow/red:</b> ' + esc(p.ragReason) + '</div>' : '');
    var up = p.milestones.filter(function (m) { return !m.actual && m.status !== 'Cancelled'; }).sort(function (a, b) { return a.forecast < b.forecast ? -1 : 1; }).slice(0, 5);
    var msBody = '<div style="margin:-6px -10px 6px">' + timeline(p) + '</div><table style="width:100%;border-collapse:collapse;font-size:13px"><tr style="text-align:left;color:#6b7280;font-size:11px;text-transform:uppercase;letter-spacing:.06em"><th style="padding:4px 6px">Next milestones</th><th>Baseline</th><th>Forecast</th><th>Status</th></tr>' +
      up.map(function (m) { var sl = slip(m); return '<tr style="border-top:1px solid #eef1f5"><td style="padding:5px 6px">' + (MS_ICON[m.type] || '🏁') + ' ' + esc(m.name) + '</td><td>' + msDate(m, 'baseline') + '</td><td>' + msDate(m, 'forecast') + (sl > 0 ? ' <b style="color:#dc2626">+' + sl + 'd</b>' : '') + '</td><td style="color:' + (MS_COLOR[m.status] || '#6b7280') + ';font-weight:700">' + m.status + '</td></tr>'; }).join('') + '</table>';
    var rk = openRisks(p).sort(function (a, b) { return RATING_ORDER.indexOf(a.rating) - RATING_ORDER.indexOf(b.rating); });
    var riskBody = '<div style="display:flex;gap:28px;align-items:flex-start"><div>' + riskMatrix(rk, null) + '</div><div style="flex:1">' + (rk.slice(0, 5).map(function (r) { return '<div style="padding:7px 0;border-top:1px solid #eef1f5">' + ratingBadge(r.rating) + ' <b>' + r.type + '</b> ' + esc(r.description) + '<div style="font-size:12px;color:#6b7280">Owner: ' + esc(r.owner || '-') + (r.target ? ' · Target ' + fmtDate(r.target) : '') + '</div></div>'; }).join('') || '<div style="color:#6b7280">No open risks or issues.</div>') + '</div></div>';
    return [
      slideTitle('Project status report · ' + mon, esc(p.number), esc(p.name), chips),
      slideFrame('Status summary', mon, status, p),
      slideFrame('Milestones', 'Next ' + up.length + ' open', msBody, p),
      slideFrame('Risks & issues', rk.length + ' open', riskBody, p),
      slideFrame('Financials', 'Last updated ' + fmtDate(p.lastFinanceUpdate), '<div style="margin-top:-16px">' + tabFinancials(p) + '</div>', p)
    ];
  }
  function startPresent(p) { S.present = { title: p.number + ' · ' + p.name, slides: projectSlides(p), i: 0 }; renderPresent(); }
  function startPresentPortfolio() {
    var list = projects().filter(function (p) { return inScope(p) && p.status === 'Running'; });
    var g = function (c) { return list.filter(function (p) { return p.rag.overall === c; }).length; };
    var rows = list.map(function (p) { var ms = nextMs(p); return '<tr style="border-top:1px solid #eef1f5"><td style="padding:6px"><b>' + p.number + '</b> ' + esc(p.name) + '</td><td><span style="display:inline-block;padding:1px 8px;border-radius:4px;color:#fff;font-weight:700;font-size:12px;background:' + (RAGC[p.rag.overall] || '#6b7280') + '">' + esc(p.rag.overall) + '</span></td><td>' + esc(p.phase) + '</td><td>' + (ms ? esc(ms.name) + ' (' + msDate(ms, 'forecast') + ')' : '-') + '</td><td>' + esc(p.lead) + '</td></tr>'; });
    var pages = []; for (var i = 0; i < rows.length; i += 9) pages.push(rows.slice(i, i + 9));
    var title = S.portfolios.length ? S.portfolios.join(', ') : 'All portfolios';
    var slides = [slideTitle('Portfolio review · ' + fullMonth(CUR), esc(title), list.length + ' running projects', '<div style="margin-top:34px">' + ragChip('Green', 'Green', g('Green')) + ragChip('Yellow', 'Yellow', g('Yellow')) + ragChip('Red', 'Red', g('Red')) + '</div>')];
    pages.forEach(function (pg, k) { slides.push(slideFrame('Portfolio overview', 'Page ' + (k + 1) + ' of ' + pages.length, '<table style="width:100%;border-collapse:collapse;font-size:13.5px"><tr style="text-align:left;color:#6b7280;font-size:11px;text-transform:uppercase;letter-spacing:.06em"><th style="padding:4px 6px">Project</th><th>RAG</th><th>Phase</th><th>Next milestone</th><th>Lead</th></tr>' + pg.join('') + '</table>', null)); });
    list.filter(function (p) { return p.rag.overall === 'Red' || p.rag.overall === 'Yellow'; }).forEach(function (p) { slides.push(projectSlides(p)[1]); });
    S.present = { title: title, slides: slides, i: 0 }; renderPresent();
  }
  function renderPresent() {
    var host = document.getElementById('ppm-present');
    if (!S.present) { if (host) host.remove(); document.documentElement.style.overflow = ''; return; }
    if (!host) { host = document.createElement('div'); host.id = 'ppm-present'; document.body.appendChild(host); host.addEventListener('click', function (e) { var b = e.target.closest('[data-pact]'); if (b) presentGo(b.getAttribute('data-pact')); }); }
    var P = S.present, n = P.slides.length, sc = Math.min((window.innerWidth - 48) / SLIDE_W, (window.innerHeight - 96) / SLIDE_H);
    var pb = function (l, a, off) { return '<button type="button" data-pact="' + a + '" ' + (off ? 'disabled ' : '') + 'style="border:1px solid #475569;background:#1e293b;color:#e2e8f0;border-radius:6px;padding:5px 12px;font:600 13px system-ui,sans-serif;cursor:pointer;opacity:' + (off ? 0.4 : 1) + '">' + l + '</button>'; };
    host.innerHTML = '<div role="dialog" aria-label="Presentation" style="position:fixed;inset:0;z-index:2147483000;background:#0b1220;display:flex;flex-direction:column;align-items:center;justify-content:center">' +
      '<div class="text-[#1f2430]" style="width:' + Math.round(SLIDE_W * sc) + 'px;height:' + Math.round(SLIDE_H * sc) + 'px;overflow:hidden;border-radius:6px;box-shadow:0 20px 60px rgba(0,0,0,.5);background:#fff;font-family:Inter,system-ui,sans-serif"><div style="transform:scale(' + sc + ');transform-origin:0 0;width:' + SLIDE_W + 'px;height:' + SLIDE_H + 'px">' + P.slides[P.i] + '</div></div>' +
      '<div style="display:flex;align-items:center;gap:12px;margin-top:14px;color:#cbd5e1;font:13px system-ui,sans-serif">' + pb('← Back', 'prev', P.i === 0) + '<span>' + (P.i + 1) + ' / ' + n + ' · ' + esc(P.title) + '</span>' + pb('Next →', 'next', P.i === n - 1) + pb('✕ Exit (Esc)', 'close') + '</div></div>';
    document.documentElement.style.overflow = 'hidden';
    translateTree(host);
  }
  function presentGo(a) {
    var P = S.present; if (!P) return;
    if (a === 'close') S.present = null; else if (a === 'next') P.i = Math.min(P.slides.length - 1, P.i + 1); else if (a === 'prev') P.i = Math.max(0, P.i - 1);
    renderPresent();
  }
  document.addEventListener('keydown', function (e) {
    if (!S.present) return;
    if (e.key === 'Escape') presentGo('close');
    else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); presentGo('next'); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); presentGo('prev'); }
  });
  window.addEventListener('resize', function () { if (S.present) renderPresent(); });

  // ---------- Project detail ----------
  var TABS = [['overview', 'Overview'], ['history', 'Status History'], ['milestones', 'Milestones'], ['crs', 'Change Requests'], ['decisions', 'Decisions'], ['risks', 'Risks &amp; Issues'], ['financials', 'Financials'], ['team', 'Team']];
  function ragBox(label, v) { return '<div class="rounded-md px-2.5 py-1 text-center min-w-[74px] ' + PILL[ragKey(v)] + '"><div class="text-[8.5px] font-bold tracking-[.08em] uppercase opacity-80">' + label + '</div><div class="text-[12.5px] font-bold">' + esc(v) + '</div></div>'; }
  function chip(t) { return '<span class="rounded bg-[#eceef1] dark:bg-slate-700 text-[#4b5563] dark:text-slate-300 px-1.5 py-[1px] text-[10.5px] font-medium">' + t + '</span>'; }
  function renderProject() {
    var p = byNum(S.project) || projects()[0];
    var last = p.statusHistory.filter(function (h) { return h.submitted; })[0];
    var sorted = p.milestones.slice().sort(function (a, b) { return a.baseline < b.baseline ? -1 : 1; });
    // v1.9 -- no "Back to Portfolio" row (the browser's Back button works); actions sit next to the tabs.
    var h = S.flip ? flipBar() : '<div class="mt-2"></div>';
    h += projectHeader(p);
    if (archived(p)) h += '<div class="mt-3 rounded-md border border-[#d5dbe4] bg-[#eceef1] dark:bg-slate-700 dark:border-slate-600 px-3 py-2 text-[12px]">🗄️ This project is archived: everything is read-only. The PPM team or the portfolio owner can make it active again under Edit project.</div>';
    else if (ended(p)) h += '<div class="mt-3 rounded-md border border-[#d5dbe4] bg-[#eceef1] px-3 py-2 text-[12px]">🔒 This project is ' + p.status + '. Milestones, Risks &amp; Issues, Change Requests, Status Reports, Team and Quick Links are locked for everyone.</div>';
    if (p.status === 'On Hold') h += '<div class="mt-3 rounded-md border border-[#f59e0b] bg-[#fffaf0] px-3 py-2 text-[12px] text-[#92400e]">⏸️ This project is On Hold. Nothing is locked - this is a reminder that RAG status and milestone dates may not reflect active progress right now.</div>';
    h += '<div data-tabs class="flex items-center border-b border-[#dfe4ec] dark:border-slate-700 mt-4 overflow-x-auto">' + TABS.map(function (t) { var on = S.tab === t[0]; return '<button data-act="tab:' + t[0] + '" class="px-3 py-2.5 text-[12.5px] whitespace-nowrap border-b-2 ' + (on ? 'border-[#1a4fa0] text-[#1a4fa0] font-semibold dark:text-blue-300 dark:border-blue-300' : 'border-transparent text-[#4b5563] dark:text-slate-300 hover:text-[#1a4fa0]') + '">' + t[1] + tabBadge(p, t[0]) + '</button>'; }).join('') + '</div>';
    h += gateReview(p); h += ({ overview: tabOverview, history: tabHistory, milestones: tabMilestones, crs: tabCrs, decisions: tabDecisions, risks: tabRisks, financials: tabFinancials, team: tabTeam }[S.tab] || tabOverview)(p);
    return h;
  }
  function meta(l, v) { return '<div><div class="text-[10px] font-semibold uppercase tracking-[.08em] text-[#6b7280] mb-0.5">' + l + '</div><div class="font-bold text-[12.5px]">' + v + '</div></div>'; }
  function projectImage(p) {
    var hues = { 'IT & Infrastructure': ['#1a4fa0', '#4f86d9'], 'Operations & Supply Chain': ['#0d9488', '#5cc8bc'], 'Product Engineering': ['#7c3aed', '#b39af2'], 'Customer & Digital': ['#d97706', '#f5b453'], 'Finance & Corporate': ['#15803d', '#6fcf8e'] }[p.portfolio] || setup('colours', {})[p.portfolio] || ['#1a4fa0', '#4f86d9'];
    return '<svg viewBox="0 0 320 170" class="w-full h-full rounded-md" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g' + p.id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + hues[0] + '"/><stop offset="1" stop-color="' + hues[1] + '"/></linearGradient></defs><rect width="320" height="170" fill="url(#g' + p.id + ')"/>' +
      '<g fill="#fff" fill-opacity=".14"><circle cx="270" cy="30" r="70"/><circle cx="40" cy="160" r="60"/></g><g stroke="#fff" stroke-opacity=".55" stroke-width="2" fill="none"><path d="M150 120 L190 96 L220 104 L250 70 L275 78 L300 52"/></g><g fill="#fff">' + [[150, 120], [190, 96], [220, 104], [250, 70], [275, 78], [300, 52]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4"/>'; }).join('') + '</g><text x="22" y="112" fill="#fff" font-size="16" font-weight="700" font-family="inherit">' + esc(p.number) + '</text><text x="22" y="130" fill="#fff" fill-opacity=".9" font-size="11" font-family="inherit">' + esc(p.portfolio) + '</text></svg>';
  }
  function strategyLine(p) {
    if (!DATA.strategy) return '';
    var ls = DATA.strategy.links.filter(function (l) { return l.projectId === p.id; }).sort(function (a, b) { return (b.isPrimary ? 1 : 0) - (a.isPrimary ? 1 : 0); });
    return '<p class="pt-2 border-t border-[#eef1f5] dark:border-slate-700"><b>Strategy:</b> ' + (ls.length ? ls.map(function (l) {
      var n = stNode(l.nodeId), par = stNode(n.parentId);
      var ctx = n.nodeType === 'Initiative' ? 'Initiative · ' + par.title : 'Objective · ' + par.title;
      return '<button data-act="snode:' + n.id + '" class="font-semibold text-[#1a4fa0] dark:text-blue-300 hover:underline" title="' + esc(stPath(n.id).concat(n.title).join(' › ') + (l.rationale ? ' - ' + l.rationale : '')) + '">' + esc(n.title) + '</button> <span class="text-[#6b7280]">(' + esc(ctx) + ')</span>' + (l.isPrimary && ls.length > 1 ? ' <span class="rounded bg-[#e6eefb] text-[#1a4fa0] px-1.5 py-[1px] text-[10px] font-bold">primary</span>' : '');
    }).join(' <span class="text-[#9aa3b2]">·</span> ') : '<span class="text-[#6b7280]">no link</span>') + '</p>';
  }
  function tabOverview(p) {
    var last = p.statusHistory.filter(function (x) { return x.submitted; })[0];
    var monthName = last ? monthLabel(last.month).replace(/(\w+) (\d+)/, function (_, m, y) { return { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June', Jul: 'July', Aug: 'August', Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December' }[m] + ' ' + y; }) : '';
    var attn = openRisks(p).sort(function (a, b) { return RATING_ORDER.indexOf(a.rating) - RATING_ORDER.indexOf(b.rating); }).slice(0, 3);
    var up = p.milestones.filter(function (m) { return !m.actual && m.status !== 'Cancelled'; }).sort(function (a, b) { return a.forecast < b.forecast ? -1 : 1; }).slice(0, 4);
    var h = '<div class="' + EYEBROW + '">🖼️ Project &amp; Goals</div><div class="grid gap-3 md:grid-cols-[1fr_2fr]"><div class="' + CARD + ' p-2 h-[190px]">' + projectImage(p) + '</div><div class="' + CARD + ' p-4 text-[12.5px] space-y-2"><div class="ppm-gss"><div><b>Goal:</b> ' + rich(p.goal) + '</div><div><b>Scope:</b> ' + rich(p.scope) + '</div><div><b>Success:</b> ' + rich(p.success) + '</div></div>' + strategyLine(p) + '</div></div>';
    h += notesLine(p); if (ended(p) && p.lessonsLearned) h += '<div class="' + CARD + ' p-4 mt-3 text-[12.5px]"><b>Lessons learned:</b> ' + esc(p.lessonsLearned) + '</div>';
    h += '<div class="' + EYEBROW + '">🗓️ Latest Update · Next Steps</div><div class="grid gap-3 md:grid-cols-2"><div class="' + CARD + ' p-4"><div class="font-bold text-[13px] mb-1.5">Achievements - ' + monthName + '</div><div class="text-[12.5px]">' + rich(p.achievements) + '</div></div><div class="' + CARD + ' p-4"><div class="font-bold text-[13px] mb-1.5">Plan for Next Period</div><div class="text-[12.5px]">' + rich(p.nextSteps) + '</div></div></div>';
    if (p.ragReason && anyYellowRed(p.rag)) h += '<div class="mt-3 border-l-4 border-[#d97706] pl-3 py-1 text-[12.5px]">⚠️ <b>Status yellow/red:</b> ' + rich(p.ragReason) + '</div>';
    h += '<div class="' + EYEBROW + '">⚠️ Risks &amp; Change Control</div><div class="grid gap-3 md:grid-cols-[1.15fr_1fr]"><div class="' + CARD + ' p-4"><div class="font-bold text-[13px] mb-2">Issues &amp; Risks for Sponsor’s Attention</div>' +
      sponsorCard(p) +
      '</div><div class="' + CARD + ' p-4"><div class="font-bold text-[13px] mb-2">Change History</div>' + p.changeRequests.map(function (c) { return '<div class="pb-2 mb-2 border-b border-dashed border-[#e1e5eb] dark:border-slate-700 last:border-0"><div class="flex items-center justify-between"><span><b>' + c.number + '</b> <span class="text-[11px] text-[#6b7280]">' + fmtDate(c.date) + '</span></span>' + crPill(c.status) + '</div><div class="text-[12px] text-[#4b5563] dark:text-slate-300">' + esc(c.title) + '</div><div class="text-[11px] text-[#6b7280]">Category: ' + c.category + ' · ' + esc(c.impact) + '</div></div>'; }).join('') + '</div></div>';
    h += '<div class="' + EYEBROW + '">🏁 Upcoming Milestones</div><div class="' + CARD + ' overflow-x-auto"><table class="w-full border-collapse text-[12.5px]"><tbody>' + up.map(function (m) { var s = slip(m); return '<tr><td class="' + TD + ' w-8">' + (MS_ICON[m.type] || '🏁') + '</td><td class="' + TD + ' font-semibold">' + esc(m.name) + '</td><td class="' + TD + '">' + msDate(m, 'forecast') + (s > 0 ? ' <span class="rounded bg-[#fbe9e9] text-[#dc2626] text-[10px] font-bold px-1">+' + s + 'd</span>' : '') + '</td><td class="' + TD + ' ' + (MS_CLS[m.status] || '') + ' font-semibold">' + m.status + '</td></tr>'; }).join('') + '</tbody></table></div>';
    h += recentCard([p], false);
    return h;
  }

  // ---------- v1.5 demo: Team / Heatmap / Status History as in the product ----------
  var WIN = ['2026-08', '2026-09', '2026-10', '2026-11', '2026-12', '2027-01', '2027-02', '2027-03', '2027-04', '2027-05', '2027-06', '2027-07'];
  var CUR = '2027-01';
  var FUNC = { 'Project Leader': 'PMO', 'Deputy': 'PMO', 'Business Analyst': 'Business', 'Data Analyst': 'Business', 'Architect': 'IT', 'Solution Architect': 'IT', 'Developer': 'IT', 'Integration Specialist': 'IT', 'UX Designer': 'IT', 'Test Analyst': 'Quality', 'QA Lead': 'Quality', 'Trainer': 'Change', 'Change Manager': 'Change' };
  var CAP = { 'Devon Clark': 80, 'Hannah Novak': 60, 'Felix Braun': 90, 'Lucia Moreno': 80 };
  function setup(k, d) { return DATA && DATA.setup && DATA.setup[k] != null ? DATA.setup[k] : d; }
  function fnOf(role) { return setup('functionOf', FUNC)[role] || setup('defaultFunction', 'PMO'); }
  // Allocation of one team row per window month (% FTE): data plan for Oct–Mar, Sep = first plan month, Apr–Aug = actuals.
  function allocRow(p, t) {
    return WIN.map(function (ym, j) {
      if (t.edit && t.edit[ym] != null) return t.edit[ym];
      if (ym < (p.start || '').slice(0, 7) || ym > (p.closedOn || p.end || '9999').slice(0, 7)) return 0;
      if (j >= 6) return t.fte[j - 6];
      if (j === 5) return t.fte[0];
      return t.fte[(j + 2) % 6];
    });
  }
  function bandCls(ratio, v) { return !v ? 'empty' : ratio > 1 ? 'over' : ratio >= 0.8 ? 'high' : ratio >= 0.4 ? 'med' : 'low'; }
  var BAND = { empty: 'background:#fff;color:#9aa3b2', low: 'background:#eaf3ea;color:#1e6b3a', med: 'background:#cdeccd;color:#14532d', high: 'background:#fde68a;color:#92400e', over: 'background:#fecaca;color:#991b1b' };
  function legend(first) {
    var sw = function (k, l) { return '<span class="inline-flex items-center gap-1"><i class="inline-block w-3 h-3 rounded-sm border border-[#e1e5eb]" style="' + BAND[k] + '"></i>' + l + '</span>'; };
    return '<div class="flex flex-wrap gap-3 text-[11px] text-[#6b7280] my-2">' + sw('low', first) + sw('med', '40–80%') + sw('high', '80–100%') + sw('over', first.indexOf('capacity') !== -1 ? 'Over capacity' : 'Over 100%') + '</div>';
  }
  function monHead(ym, withKind) {
    var plan = ym >= CUR;
    return '<th class="' + TH + ' text-center' + (ym === CUR ? ' border-l-2 border-l-[#1a4fa0]' : '') + '">' + monthLabel(ym).toUpperCase() + (withKind ? '<div class="text-[8.5px] font-bold tracking-[.08em] opacity-70">' + (plan ? 'PLAN' : 'ACTUAL') + '</div>' : '') + '</th>';
  }
  function navBtns(extra) { return '<div class="flex items-center gap-1.5">' + btn('◀', 'toast:Back 3 months') + btn('Today', 'toast:Jump to today') + btn('▶', 'toast:Forward 3 months') + (extra || '') + '</div>'; }
  function tabHistory(p) {
    var sub = p.statusHistory.filter(function (r) { return r.submitted; });
    var view = S.histView || 'feed';
    var seg = '<div class="inline-flex rounded-md overflow-hidden border border-[#d5dbe4]">' + [['feed', 'Feed'], ['compare', 'Compare']].map(function (x) { var on = view === x[0]; return '<button type="button" data-act="hview:' + x[0] + '" class="px-3 py-1 text-[12px] font-semibold ' + (on ? 'bg-[#1a4fa0] text-white' : 'bg-white text-[#6b7280] dark:bg-slate-800') + '">' + x[1] + '</button>'; }).join('') + '</div>';
    var h = '<div class="flex items-center justify-between mt-4 mb-3">' + btn('+ New Status Report', 'toast:Opens the two-step status report wizard.', 'border-[#1a4fa0] text-[#1a4fa0]') + seg + '</div>';
    var box = function (l, v) { return ragBox(l, v || 'N/A'); };
    var smiley = ['', '😟', '🙁', '😐', '🙂', '😀'];
    var names = function (r, i) { return i === 0 ? r : null; };
    if (view === 'compare') {
      if (sub.length < 2) return h + '<div class="' + CARD + ' p-4 text-[12.5px] text-[#6b7280]">Needs at least 2 submitted reports to compare</div>';
      var a = sub[1], b = sub[0];
      var rows = [['Overall', 'overall'], ['Schedule', 'timeline'], ['Budget', 'budget'], ['Resources', 'resources'], ['Scope/Qual.', 'scope'], ['Output', 'outputPct'], ['Team health', 'engagement']].concat(b.achievements ? [['Achievements', 'achievements'], ['Plan for Next Period', 'nextSteps'], [W('Reason (Yellow/Red)', 'Begründung (Gelb/Rot)'), 'reason']] : []);
      return h + '<div class="' + CARD + ' p-3 overflow-x-auto"><table class="w-full border-collapse text-[12.5px]"><thead><tr><th class="' + TH + '"></th><th class="' + TH + '">' + monthLabel(a.month) + '</th><th class="' + TH + '">' + monthLabel(b.month) + '</th></tr></thead><tbody>' +
        rows.map(function (r) { var va = a[r[1]], vb = b[r[1]], diff = va !== vb, fmt = function (v) { return r[1] === 'outputPct' ? v + '%' : r[1] === 'engagement' ? smiley[v] || '-' : /^(achievements|nextSteps|reason)$/.test(r[1]) ? rich(v || '-') : ragBadge(v); };
          return '<tr' + (diff ? ' style="background:#fff8e6"' : '') + '><td class="' + TD + ' font-semibold">' + r[0] + '</td><td class="' + TD + '">' + fmt(va) + '</td><td class="' + TD + '">' + fmt(vb) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    }
    return h + sub.map(function (r, i) {
      var latest = i === 0;
      var txt = function (l, v) { return v ? '<div class="mt-1.5"><b>' + l + '</b> ' + rich(v) + '</div>' : ''; };
      var reason = anyYellowRed(r) ? (r.reason != null ? r.reason : latest ? p.ragReason : '') : ''; // v1.9.2: no Reason box when all four ratings are green
      return '<div class="' + CARD + ' px-4 py-3 mb-3"><div class="flex flex-wrap justify-between gap-2"><div class="font-bold text-[13px]">' + monthLabel(r.month).replace(/^(\w+)/, function (m) { return { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June', Jul: 'July', Aug: 'August', Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December' }[m]; }) + '</div>' +
        '<div class="text-[11px] text-[#6b7280]">Submitted by ' + esc(p.lead) + ' on ' + fmtDate(r.submitted) + ' · <a href="#" data-act="toast:Opens the submitted report; unlocking follows the report rules." class="text-[#1a4fa0] font-semibold">View / Unlock</a></div></div>' +
        '<div class="flex flex-wrap gap-2 mt-2 items-stretch">' + box('Schedule', r.timeline) + box('Budget', r.budget) + box('Resources', r.resources) + box('Scope/Qual.', r.scope) +
        '<div class="rounded-md border border-[#e1e5eb] px-2.5 py-1 flex items-center gap-2 text-[9px] font-bold tracking-[.08em] text-[#6b7280]">OUTPUT <span class="inline-block w-14 h-[5px] rounded-full bg-[#eceef1] overflow-hidden"><span class="block h-full bg-[#1a4fa0]" style="width:' + (r.outputPct || 0) + '%"></span></span><span class="text-[12px] text-[#1f2430] dark:text-slate-200">' + (r.outputPct || 0) + '%</span></div>' +
        '<div class="rounded-md border border-[#e1e5eb] px-2.5 py-1 flex items-center gap-2 text-[9px] font-bold tracking-[.08em] text-[#6b7280]">TEAM <span class="text-[16px]">' + (smiley[r.engagement] || '-') + '</span></div></div>' +
        (latest || r.achievements ? '<div class="text-[12.5px] mt-2">' + txt('Achievements:', r.achievements || p.achievements) + txt('Plan for next period:', r.nextSteps || p.nextSteps) + (reason ? txt('Reason (Yellow/Red):', reason) : '') + '</div>' : '') +
        '<div class="text-[10.5px] text-[#9aa3b2] mt-2">PL at the time: ' + esc(p.lead) + ' · Sponsor at the time: ' + esc(p.sponsor) + ' · Phase at the time: ' + esc(r.phase || p.phase) + ' · Status at the time: ' + esc(r.state || 'Running') + ' · Priority at the time: ' + esc(p.priority) + '</div></div>';
    }).join('');
  }
  function timeline(p) {
    var ms = p.milestones.filter(function (m) { return m.show; }).sort(function (a, b) { return a.forecast < b.forecast ? -1 : 1; });
    var W = 1000, H = 230, x0 = 40, x1 = W - 40, axisY = 112;
    var t0 = new Date(p.start) - 0, t1 = new Date(p.end) - 0, X = function (d) { return x0 + (new Date(d) - t0) / (t1 - t0) * (x1 - x0); };
    var o = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="w-full h-auto" font-family="inherit"><line x1="' + x0 + '" y1="' + axisY + '" x2="' + x1 + '" y2="' + axisY + '" stroke="#c9d1dd" stroke-width="2"/>';
    var today = X(DATA.today); o += '<line x1="' + today + '" y1="22" x2="' + today + '" y2="' + (H - 20) + '" stroke="#1a4fa0" stroke-dasharray="3 3" stroke-opacity=".6"/><text x="' + today + '" y="16" text-anchor="middle" font-size="10" fill="#1a4fa0" font-weight="700">Today</text>';
    var d = new Date(p.start); d.setUTCDate(1);
    while (d - 0 <= t1) { var xx = X(d.toISOString().slice(0, 10)); if (xx >= x0) o += '<line x1="' + xx + '" y1="' + (axisY - 3) + '" x2="' + xx + '" y2="' + (axisY + 3) + '" stroke="#c9d1dd"/><text x="' + xx + '" y="' + (H - 6) + '" text-anchor="middle" font-size="9.5" fill="#9aa3b2">' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getUTCMonth()] + (d.getUTCMonth() === 0 ? ' ' + d.getUTCFullYear() : '') + '</text>'; d.setUTCMonth(d.getUTCMonth() + 1); }
    ms.forEach(function (m, i) {
      var x = X(m.forecast), up = i % 2 === 0, ly = up ? axisY - 44 : axisY + 56, col = MS_COLOR[m.status] || '#6b7280';
      o += '<line x1="' + x + '" y1="' + axisY + '" x2="' + x + '" y2="' + (up ? axisY - 22 : axisY + 12) + '" stroke="#d6dbe3"/>';
      o += '<circle cx="' + x + '" cy="' + axisY + '" r="5" fill="' + col + '" stroke="#fff" stroke-width="2"/><text x="' + x + '" y="' + (up ? axisY - 12 : axisY + 26) + '" text-anchor="middle" font-size="15">' + (MS_ICON[m.type] || '🏁') + '</text>';
      o += '<text x="' + x + '" y="' + (ly) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">' + esc(m.name.length > 22 ? m.name.slice(0, 21) + '…' : m.name) + '</text><text x="' + x + '" y="' + (ly + 12) + '" text-anchor="middle" font-size="10" font-weight="600" fill="' + col + '">' + msDate(m, 'forecast') + '</text>';
    });
    return o + '</svg>';
  }
  function tabMilestones(p) {
    var cur = p.phases.indexOf(p.phase);
    var strip = '<div class="flex flex-wrap items-center gap-1.5">' + p.phases.map(function (ph, i) { return '<span class="rounded-md px-2 py-0.5 text-[11px] font-semibold border ' + (i === cur ? 'border-[#1a4fa0] text-[#1a4fa0] bg-white dark:bg-slate-800 ring-2 ring-[#1a4fa0]/15' : i < cur ? 'border-[#bfe3cb] bg-[#e7f6ec] text-[#15803d]' : 'border-dashed border-[#c9d1dd] text-[#6b7280]') + '">' + (i < cur ? '✔ ' : i === cur ? '▸ ' : '') + esc(ph) + '</span>' + (i < p.phases.length - 1 ? '<span class="text-[#9aa3b2] text-[10px]">→</span>' : ''); }).join('') + '</div>';
    var rows = p.milestones.slice().sort(function (a, b) { return a.baseline < b.baseline ? -1 : 1; });
    return '<div class="' + CARD + ' p-4 mt-4"><div class="flex flex-wrap items-center justify-between gap-2 mb-1"><div class="font-bold text-[13px]">Timeline</div>' + strip + '</div>' + timeline(p) +
      '<div class="flex flex-wrap items-center gap-3 border-t border-[#eef1f5] dark:border-slate-700 pt-2 text-[11px] text-[#6b7280]"><b class="uppercase tracking-wider text-[10px]">Colour = status (milestone date)</b>' + ['Completed', 'On Track', 'At Risk', 'Delayed', 'Not Started'].map(function (s) { return '<span class="inline-flex items-center gap-1"><i class="inline-block w-2.5 h-2.5 rounded-full" style="background:' + MS_COLOR[s] + '"></i>' + s + '</span>'; }).join('') + '</div></div>' +
      '<div class="' + CARD + ' overflow-x-auto mt-3 p-3"><div class="font-bold text-[13px] mb-1">All Milestones</div><table class="w-full border-collapse text-[12.5px]"><thead><tr>' + [['ID', 'id'], ['Name', 'name'], ['Type', 'type'], ['Baseline', 'baseline'], ['Forecast', 'forecast'], ['Actual', 'actual'], ['Status', 'status']].map(function (t) { return sortTh('ms', t[1], t[0]); }).join('') + '<th class="' + TH + '">Show</th></tr></thead><tbody>' +
      sortRows('ms', rows, function (m, k) { return m[k]; }).map(function (m) { var s = slip(m); return '<tr><td class="' + TD + ' font-mono text-[11px] text-[#6b7280]">' + m.id + '</td><td class="' + TD + '">' + (MS_ICON[m.type] || '') + ' ' + esc(m.name) + '</td><td class="' + TD + '">' + m.type + '</td><td class="' + TD + '">' + msDate(m, 'baseline') + '</td><td class="' + TD + '">' + msDate(m, 'forecast') + (s > 0 ? ' <span class="rounded bg-[#fbe9e9] text-[#dc2626] text-[10px] font-bold px-1">+' + s + 'd</span>' : s < 0 ? ' <span class="rounded bg-[#e7f6ec] text-[#15803d] text-[10px] font-bold px-1">' + s + 'd</span>' : '') + '</td><td class="' + TD + '">' + (m.actual ? fmtDate(m.actual) : '-') + '</td><td class="' + TD + ' font-semibold ' + (MS_CLS[m.status] || '') + '">' + m.status + attChip(msAtt(m, p)) + '</td><td class="' + TD + '"><input type="checkbox" ' + (m.show ? 'checked' : '') + ' class="accent-[#1a4fa0]"></td></tr>'; }).join('') + '</tbody></table></div>';
  }
  function tabCrs(p) {
    return '<div class="flex justify-end mt-4 mb-2">' + pbtn('+ New Change Request', 'toast:New Change Request - approval runs through Power Automate.') + '</div><div class="' + CARD + ' overflow-x-auto"><table class="w-full border-collapse text-[12.5px]"><thead><tr>' + ['CR #', 'Date', 'Title', 'Category', 'Impact', 'Requested by', 'Send to', 'Status'].map(function (t) { return '<th class="' + TH + '">' + t + '</th>'; }).join('') + '</tr></thead><tbody>' +
      p.changeRequests.map(function (c) { return '<tr><td class="' + TD + ' font-bold">' + c.number + '</td><td class="' + TD + '">' + fmtDate(c.date) + '</td><td class="' + TD + '">' + esc(c.title) + '</td><td class="' + TD + '">' + c.category + '</td><td class="' + TD + '">' + esc(c.impact) + '</td><td class="' + TD + '">' + person(c.requestedBy) + '</td><td class="' + TD + '"><div class="text-[10.5px] text-[#6b7280]">' + (c.sendTo || 'Sponsor') + '</div>' + person(crApprover(p, c)) + '</td><td class="' + TD + '">' + crPill(c.status) + '</td></tr>'; }).join('') + '</tbody></table></div>';
  }
  function tabDecisions(p) {
    return '<div class="flex flex-wrap justify-between items-center gap-2 mt-4 mb-2"><div class="text-[12.5px] text-[#6b7280]">What was decided, when, by whom and why. Drafts can be edited; recorded decisions are locked.</div>' + pbtn('+ New Decision', 'toast:New decision - save as draft, or record it (then it is locked).') + '</div>' +
      (p.decisions.length ? '<div class="' + CARD + ' overflow-x-auto"><table class="w-full border-collapse text-[12.5px]"><thead><tr>' + ['#', 'Date', 'Decision', 'Decided by', 'Rationale', 'Status'].map(function (t) { return '<th class="' + TH + '">' + t + '</th>'; }).join('') + '</tr></thead><tbody>' +
        p.decisions.slice().reverse().map(function (d) { return '<tr><td class="' + TD + ' font-bold whitespace-nowrap">' + d.number + '</td><td class="' + TD + '">' + fmtDate(d.date) + '</td><td class="' + TD + ' font-semibold">' + esc(d.title) + '</td><td class="' + TD + '">' + esc(d.decidedBy) + '</td><td class="' + TD + ' text-[#4b5563] dark:text-slate-300">' + esc(d.rationale) + '</td><td class="' + TD + ' whitespace-nowrap">' + (d.status === 'Rejected' ? '<span class="text-[#b91c1c] font-semibold">🔒 ' + W('Rejected', 'Abgelehnt') + '</span>' : d.status === 'Recorded' ? '<span class="text-[#15803d] font-semibold">🔒 Recorded</span>' : '<span class="text-[#b45309] font-semibold">Draft</span>') + '</td></tr>'; }).join('') + '</tbody></table></div>'
        : '<div class="' + CARD + ' p-8 text-center text-[#6b7280]">No decisions logged yet.</div>');
  }
  function riskMatrix(risks, sel) {
    var L = ['High', 'Medium', 'Low'], I = ['Low', 'Medium', 'High'], sc = { Low: 1, Medium: 2, High: 3 };
    var cellCol = function (l, i) { var v = sc[l] * sc[i]; return v >= 6 ? '#dc2626' : v >= 3 ? '#d97706' : '#16a34a'; };
    var o = '<div class="flex items-stretch gap-2"><div class="flex items-center"><span class="[writing-mode:vertical-rl] rotate-180 text-[10px] text-[#6b7280] font-semibold">Likelihood ↑</span></div><div><div class="text-center text-[10px] text-[#6b7280] font-semibold mb-1 pl-14">Impact →</div><div class="grid grid-cols-[52px_repeat(3,64px)] gap-1.5 items-center"><span></span>' + I.map(function (i) { return '<span class="text-center text-[11px] font-semibold">' + i + '</span>'; }).join('');
    L.forEach(function (l) {
      o += '<span class="text-right pr-1 text-[11px] font-semibold">' + l + '</span>';
      I.forEach(function (i) { var n = risks.filter(function (r) { return r.likelihood === l && r.impact === i; }).length; var on = sel && sel[0] === l && sel[1] === i; o += '<button data-act="cell:' + l + ':' + i + '" class="h-[40px] rounded text-white text-center leading-tight ' + (on ? 'ring-2 ring-offset-1 ring-[#1f2430]' : '') + '" style="background:' + cellCol(l, i) + ';opacity:' + (n ? 1 : .35) + '"><div class="text-[15px] font-extrabold">' + (n || '-') + '</div><div class="text-[8.5px] opacity-90">' + l + '×' + i + '</div></button>'; });
    });
    return o + '</div></div></div>';
  }
  function sevCards(risks) {
    var sc = { Low: 1, Medium: 2, High: 3 }, b = { HIGH: 0, MEDIUM: 0, LOW: 0 };
    risks.forEach(function (r) { var v = sc[r.likelihood] * sc[r.impact]; b[v >= 6 ? 'HIGH' : v >= 3 ? 'MEDIUM' : 'LOW']++; });
    var one = function (n, l, c) { return '<div class="rounded-lg border" style="min-width:104px;padding:8px 14px;text-align:center;' + (n ? '' : 'opacity:.5;') + c + '"><div style="font-size:21px;font-weight:800;line-height:1.1">' + n + '</div><div style="font-size:10.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase">' + l + '</div></div>'; };
    return '<div style="align-self:flex-start"><div class="text-[11px] font-semibold text-[#4b5563] dark:text-slate-300 mb-1.5">' + W('Open risks and converted issues by matrix zone', 'Offene Risiken und umgewandelte Issues nach Zone') + '</div><div style="display:flex;flex-wrap:wrap;gap:10px">' + one(b.HIGH, X('risksTab.zoneHigh'), 'background:#fbe9e9;border-color:#f0c8c8;color:#b42318') + one(b.MEDIUM, X('risksTab.zoneMedium'), 'background:#fdf3e3;border-color:#f3dcb3;color:#9a4f06') + one(b.LOW, X('risksTab.zoneLow'), 'background:#e7f6ec;border-color:#bfe3cb;color:#15803d') + one(risks.filter(function (r) { return r.type === 'Issue'; }).length, W('Open issues', 'Offene Issues'), 'background:#f3f5f8;border-color:#d5dbe4;color:#3a4252') + '</div></div>';
  }
  function riskTable(rows, withProject, proj) {
    return '<table class="w-full border-collapse text-[12.5px]"><thead><tr>' + (withProject ? [['Project', 'project']] : []).concat([['No.', 'no'], ['Type', 'type'], ['Title', 'title'], ['Category', 'category'], ['Rating', 'rating'], ['Status', 'status'], ['Target', 'target'], ['Owner', 'owner'], ['Est. cost', 'exposure']]).map(function (t) { return sortTh('risk', t[1], t[0]); }).join('') + '</tr></thead><tbody>' +
      sortRows('risk', rows, function (r, k) { return k === 'rating' ? RATING_ORDER.indexOf(r.rating) : k === 'project' ? (r.p && r.p.number) : k === 'exposure' ? (r.exposure || 0) : r[k]; }).map(function (r) { return '<tr>' + (withProject ? '<td class="' + TD + '"><a href="#" data-act="open:' + r.p.number + ':risks" class="font-semibold text-[#1a4fa0]">' + r.p.number + '</a></td>' : '') + '<td class="' + TD + ' font-semibold text-[#4b5563]">' + (r.no || '') + '</td><td class="' + TD + '">' + r.type + '</td><td class="' + TD + ' max-w-[380px]" title="' + esc(r.description) + '">' + esc(r.title || r.description) + (r.sponsorAttention && isOpenRisk(r) ? ' <span title="Flagged for the sponsor" class="text-[#1a4fa0]">⚑</span>' : '') + '</td><td class="' + TD + '">' + r.category + '</td><td class="' + TD + '">' + ratingBadge(r.rating) + '</td><td class="' + TD + '">' + r.status + '</td><td class="' + TD + ' whitespace-nowrap">' + (r.target ? fmtDate(r.target) : '-') + attChip(riskAtt(r, r.p || proj)) + '</td><td class="' + TD + '">' + (r.owner ? person(r.owner) : '-') + '</td><td class="' + TD + ' whitespace-nowrap">' + (r.exposure ? fmtMoney(r.exposure) + ' <span class="text-[10px] text-[#6b7280]">× ' + (r.type === 'Issue' ? '100' : Math.round(PROB[r.likelihood] * 100)) + '%</span>' : '-') + '</td></tr>'; }).join('') + '</tbody></table>';
  }
  function tabRisks(p) {
    var risks = openRisks(p);
    var sel = S.riskCell, shown = sel ? risks.filter(function (r) { return r.likelihood === sel[0] && r.impact === sel[1]; }) : p.risks;
    // v1.8.3 -- Needs attention filter: only the marked items, most urgent first.
    var attN = p.risks.filter(function (r) { return riskAtt(r, p); }).length;
    if (S.riskAttention && !sel) shown = p.risks.filter(function (r) { return riskAtt(r, p); }).sort(function (a, b) { return attRank(riskAtt(a, p)) - attRank(riskAtt(b, p)); });
    return '<div class="' + CARD + ' p-4 mt-4"><div class="flex items-center justify-between mb-2"><div class="font-bold text-[13px]">Risk Matrix <span class="text-[#9aa3b2] text-[11px]">ⓘ</span></div><span class="text-[11.5px] text-[#6b7280]">▾ Hide</span></div><label class="inline-flex items-center gap-1.5 text-[11.5px] text-[#6b7280] mb-3"><input type="checkbox" checked class="accent-[#1a4fa0]">Include converted Issues</label><div class="flex flex-wrap gap-5 items-center">' + riskMatrix(risks, sel) + sevCards(risks) + '</div></div>' +
      '<div class="flex justify-between items-center mt-3 mb-2"><div class="text-[12px] text-[#6b7280]">' + (sel ? 'Showing ' + sel[0] + ' likelihood × ' + sel[1] + ' impact · <a href="#" data-act="cell:clear" class="text-[#1a4fa0]">clear</a>' : 'All risks &amp; issues (' + p.risks.length + ')') + (attN ? ' <button data-act="riskatt" style="margin-left:8px;padding:1px 9px;border-radius:999px;font-weight:600;' + (S.riskAttention ? 'background:#1a4fa0;color:#fff;border:1px solid #1a4fa0' : 'background:#eceef1;color:#4b5563;border:1px solid #d5dbe4') + '">⚑ Needs attention (' + attN + ')</button>' : '') + '</div>' + pbtn('+ New Risk / Issue', 'toast:New Risk or Issue - including the estimated cost if it happens.') + '</div><div class="' + CARD + ' overflow-x-auto">' + riskTable(shown, false, p) + '</div>';
  }
  function tabFinancials(p) {
    var f = p.financials, rows = [['OPEX', f.opexBudget, f.opexActual, f.opexPlanYear, f.opexActualYtd], ['CAPEX', f.capexBudget, f.capexActual, f.capexPlanYear, f.capexActualYtd]];
    var cols = ['#2b4c9c', '#4caf50', '#d4782f', '#7c3aed'], names = ['Approved Budget', 'Actual to Date', 'Plan (Current Year)', 'Actual YTD'];
    var max = Math.max.apply(null, rows.map(function (r) { return Math.max(r[1], r[2], r[3], r[4]); })) * 1.12 || 1;
    var W = 620, H = 250, base = 210, o = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="w-full max-w-[640px] h-auto" font-family="inherit">';
    for (var g = 0; g <= 4; g++) { var y = base - g * (base - 20) / 4; o += '<line x1="50" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="#eef1f5"/><text x="44" y="' + (y + 3) + '" text-anchor="end" font-size="9.5" fill="#9aa3b2">' + fmtNum(max * g / 4) + '</text>'; }
    rows.forEach(function (r, gi) { for (var k = 0; k < 4; k++) { var v = r[k + 1], hh = v / max * (base - 20), x = 80 + gi * 280 + k * 58; o += '<rect x="' + x + '" y="' + (base - hh) + '" width="46" height="' + Math.max(1, hh) + '" rx="2" fill="' + cols[k] + '"/><text x="' + (x + 23) + '" y="' + (base - hh - 5) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">' + fmtNum(v) + '</text>'; } o += '<text x="' + (80 + gi * 280 + 110) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">' + r[0] + '</text>'; });
    o += '</svg>';
    var eh = p.statusHistory.filter(function (x) { return x.eac; })[0], EB = totalBudget(f);
    if (eh && EB) { var dv = eh.eac - EB, sg = dv >= 0 ? '+' : '−'; o += '<div class="text-[12.5px] mt-2"><b>Estimate at completion:</b> ' + fmtNum(eh.eac) + ' <span class="text-[#6b7280]">(from the ' + fullMonth(eh.month) + ' status report)</span> <b style="color:' + (dv > 0 ? '#b42318' : '#15803d') + '">' + sg + fmtNum(Math.abs(dv)) + ' (' + sg + Math.abs(dv / EB * 100).toFixed(1) + '%) against the approved budget</b></div>'; }
    if (p.yearEnd && live(p)) { var yle = f.opexPlanYear + f.capexPlanYear, yd = p.yearEnd - yle; o += '<div class="text-[12.5px] mt-1"><b>' + X('monthlyStatusForm.yearEnd', { year: fyLabel() }) + ':</b> ' + fmtNum(p.yearEnd) + ' <b style="color:' + (yd > 0 ? '#b42318' : '#15803d') + '">' + (yd >= 0 ? '+' : '−') + fmtNum(Math.abs(yd)) + (S.lang === 'de' ? ' gegenüber dem LE von ' : ' against the LE of ') + fmtNum(yle) + '</b></div>'; }
    return '<div class="' + CARD + ' p-4 mt-4"><div class="flex justify-between"><div><div class="font-bold text-[13px]">Financials <span class="text-[#9aa3b2] text-[11px]">ⓘ</span></div><div class="text-[10.5px] text-[#6b7280]">ERP #: ' + esc(p.erp) + '</div></div><div class="text-[11px] text-[#6b7280]">Last updated: ' + fmtDate(p.lastFinanceUpdate) + '</div></div><div class="flex flex-wrap gap-3 my-2 text-[11.5px]">' + names.map(function (n, k) { return '<span class="inline-flex items-center gap-1"><i class="inline-block w-2.5 h-2.5 rounded-sm" style="background:' + cols[k] + '"></i>' + n + '</span>'; }).join('') + '</div>' + o +
      '<table class="w-full border-collapse text-[12.5px] mt-2"><thead><tr><th class="' + TH + '"></th>' + names.map(function (n) { return '<th class="' + TH + '">' + n + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr><td class="' + TD + ' font-bold">' + r[0] + '</td>' + [1, 2, 3, 4].map(function (k) { return '<td class="' + TD + '">' + fmtNum(r[k]) + '</td>'; }).join('') + '</tr>'; }).join('') + '<tr><td class="' + TD + ' font-bold">Total</td>' + [1, 2, 3, 4].map(function (k) { return '<td class="' + TD + ' font-bold">' + fmtNum(rows[0][k] + rows[1][k]) + '</td>'; }).join('') + '</tr></tbody></table></div>';
  }

  // ---------- All Milestones ----------
  function subTabs() { return '<div class="flex items-center border-b border-[#dfe4ec] dark:border-slate-700 mb-3">' + [['overview', 'Overview'], ['deep', 'Deep Dive']].map(function (t) { var on = S.overviewTab === t[0]; return '<button data-act="otab:' + t[0] + '" class="px-3 py-2 text-[12.5px] border-b-2 ' + (on ? 'border-[#1a4fa0] text-[#1a4fa0] font-semibold' : 'border-transparent text-[#4b5563] dark:text-slate-300') + '">' + t[1] + '</button>'; }).join('') + '<label class="ml-auto inline-flex items-center gap-1.5 text-[12px] text-[#6b7280]"><input type="checkbox" class="accent-[#1a4fa0]">Include closed projects</label></div>'; }
  function statBox(n, l, cls) { return '<div class="rounded-md bg-[#f3f5f8] dark:bg-slate-700/60 text-center py-2.5 ' + (cls || '') + '"><div class="text-[20px] font-extrabold leading-none">' + n + '</div><div class="text-[9px] font-bold tracking-[.1em] uppercase mt-1 opacity-80">' + l + '</div></div>'; }
  function renderMilestones() {
    var list = projects().filter(function (p) { return inScope(p) && live(p); }), ms = allMs(list), open = ms.filter(function (m) { return !m.actual; });
    var t30 = new Date(DATA.today); t30.setUTCDate(t30.getUTCDate() + 30);
    var due = open.filter(function (m) { return m.forecast >= DATA.today && new Date(m.forecast) <= t30; }).sort(function (a, b) { return a.forecast < b.forecast ? -1 : 1; });
    var slipping = open.filter(function (m) { return slip(m) > 0; }).sort(function (a, b) { return slip(b) - slip(a); }).slice(0, 8);
    var h = renderPortfolioBar() + pageTitle('All Milestones') + subTabs();
    if (S.overviewTab === 'deep') return h + '<div class="' + CARD + ' overflow-x-auto"><table class="w-full border-collapse text-[12.5px]"><thead><tr>' + ['Project', 'Milestone', 'Type', 'Baseline', 'Forecast', 'Status'].map(function (t) { return '<th class="' + TH + ' sticky top-0 bg-white dark:bg-slate-800">' + t + '</th>'; }).join('') + '</tr></thead><tbody>' + open.sort(function (a, b) { return a.forecast < b.forecast ? -1 : 1; }).slice(0, 40).map(function (m, i) { var s = slip(m); return '<tr class="' + (i % 2 ? 'bg-[#fafbfd] dark:bg-slate-800/60' : '') + '"><td class="' + TD + '"><a href="#" data-act="open:' + m.p.number + ':milestones" class="font-semibold text-[#1a4fa0]">' + m.p.number + '</a> <span class="text-[#6b7280]">' + esc(m.p.name.length > 34 ? m.p.name.slice(0, 33) + '…' : m.p.name) + '</span></td><td class="' + TD + '">' + (MS_ICON[m.type] || '') + ' ' + esc(m.name) + '</td><td class="' + TD + '">' + m.type + '</td><td class="' + TD + '">' + msDate(m, 'baseline') + '</td><td class="' + TD + '">' + msDate(m, 'forecast') + (s > 0 ? ' <span class="rounded bg-[#fbe9e9] text-[#dc2626] text-[10px] font-bold px-1">+' + s + 'd</span>' : '') + '</td><td class="' + TD + ' font-semibold ' + (MS_CLS[m.status] || '') + '">' + m.status + '</td></tr>'; }).join('') + '</tbody></table></div>';
    var byStatus = ['Delayed', 'At Risk', 'On Track', 'Not Started'].map(function (s) { return [s, open.filter(function (m) { return m.status === s; }).length]; });
    var maxS = Math.max.apply(null, byStatus.map(function (x) { return x[1]; })) || 1;
    h += '<div class="text-[11.5px] text-[#6b7280] mb-2">Updated just now · <a href="#" class="text-[#1a4fa0] font-semibold">Refresh</a></div><div class="grid gap-3 lg:grid-cols-3">' +
      '<div class="space-y-3"><div class="' + CARD + ' p-4"><div class="font-bold text-[13px] mb-2">At a Glance</div><div class="grid grid-cols-2 gap-2">' + statBox(open.length, 'Open') + statBox(byStatus[0][1], 'Delayed', 'text-[#dc2626]') + statBox(byStatus[1][1], 'At Risk', 'text-[#b45309]') + statBox(due.length, 'Due in 30 days', 'text-[#1a4fa0]') + '</div></div>' +
      '<div class="' + CARD + ' p-4"><div class="font-bold text-[13px] mb-2">By Status</div>' + byStatus.map(function (x) { return '<div class="flex items-center gap-2 mb-1.5 text-[12px]"><span class="w-20">' + x[0] + '</span><div class="flex-1 h-3 rounded bg-[#eef1f5] dark:bg-slate-700 overflow-hidden"><div class="h-full rounded" style="width:' + (x[1] / maxS * 100) + '%;background:' + MS_COLOR[x[0]] + '"></div></div><b class="w-6 text-right">' + x[1] + '</b></div>'; }).join('') + '</div></div>' +
      '<div class="' + CARD + ' p-4"><div class="flex justify-between font-bold text-[13px] mb-2">Slipping Most<span class="text-[11px] font-normal text-[#6b7280]">vs. baseline</span></div>' + slipping.map(function (m) { return '<div class="flex items-center justify-between py-1.5 border-b border-[#eef1f5] dark:border-slate-700 last:border-0"><div class="min-w-0"><div class="font-semibold text-[12.5px] truncate">' + esc(m.name) + '</div><div class="text-[11px] text-[#6b7280] truncate">' + esc(m.p.name) + '</div></div><span class="ml-2 rounded bg-[#fbe9e9] text-[#dc2626] text-[10.5px] font-bold px-1.5 whitespace-nowrap">+' + slip(m) + 'd</span></div>'; }).join('') + '</div>' +
      '<div class="' + CARD + ' p-4"><div class="font-bold text-[13px] mb-2">Due in the Next 30 Days</div>' + due.slice(0, 8).map(function (m) { return '<div class="flex items-center gap-2 py-1.5 border-b border-[#eef1f5] dark:border-slate-700 last:border-0"><span>' + (MS_ICON[m.type] || '🏁') + '</span><div class="min-w-0 flex-1"><div class="font-semibold text-[12.5px] truncate">' + esc(m.name) + '</div><div class="text-[11px] text-[#6b7280] truncate">' + m.p.number + ' · ' + esc(m.p.name) + '</div></div><span class="text-[11.5px] font-semibold ' + (MS_CLS[m.status] || '') + '">' + msDate(m, 'forecast') + '</span></div>'; }).join('') + '</div></div>';
    return h;
  }

  // ---------- All Risks ----------
  function renderRisks() {
    var list = projects().filter(function (p) { return inScope(p) && live(p); }), risks = allRisks(list);
    var h = renderPortfolioBar() + pageTitle('All Risks &amp; Issues') + subTabs();
    if (S.overviewTab === 'deep') return h + '<div class="' + CARD + ' overflow-x-auto">' + riskTable(risks.sort(function (a, b) { return RATING_ORDER.indexOf(a.rating) - RATING_ORDER.indexOf(b.rating); }), true) + '</div>';
    var cnt = function (r) { return risks.filter(function (x) { return x.rating === r; }).length; };
    var cats = ['Schedule', 'Resource', 'Technical', 'Financial', 'Supply Chain', 'Other'];
    var weekAgo = new Date(DATA.today); weekAgo.setUTCDate(weekAgo.getUTCDate() - 7); var monthAgo = new Date(DATA.today); monthAgo.setUTCDate(monthAgo.getUTCDate() - 30);
    var aging = risks.filter(function (r) { return r.rating === 'Critical' || r.rating === 'High'; }).sort(function (a, b) { return a.raised < b.raised ? -1 : 1; }).slice(0, 7);
    var exposure = list.reduce(function (s, p) { return s + (p.riskExposure || 0); }, 0);
    h += '<div class="text-[11.5px] text-[#6b7280] mb-2">Updated just now · <a href="#" class="text-[#1a4fa0] font-semibold">Refresh</a></div><div class="grid gap-3 lg:grid-cols-3"><div class="space-y-3">' +
      '<div class="' + CARD + ' p-4"><div class="font-bold text-[13px] mb-2">At a Glance</div><div class="grid grid-cols-2 gap-2">' + statBox(cnt('Critical') + cnt('High'), 'Active Blockers') + statBox(risks.filter(function (r) { return r.rating === 'Critical'; }).length, 'Needs Sponsor') + statBox(risks.filter(function (r) { return new Date(r.raised) >= weekAgo; }).length, 'New this week') + statBox(risks.filter(function (r) { return new Date(r.raised) >= monthAgo; }).length, 'New this month') + '</div><div class="text-[11px] text-[#6b7280] mt-2">Expected cost of open risks: <b class="text-[#1f2430] dark:text-slate-100">' + fmtMoney(exposure) + '</b> (value × likelihood)</div></div>' +
      '<div class="' + CARD + ' p-4"><div class="font-bold text-[13px] mb-2">By Rating</div><div class="grid grid-cols-4 gap-2">' + statBox(cnt('Critical'), 'Critical', 'bg-[#fbe9e9] text-[#b91c1c]') + statBox(cnt('High'), 'High', 'bg-[#fdecec] text-[#dc2626]') + statBox(cnt('Medium'), 'Medium', 'bg-[#fdf3e3] text-[#b45309]') + statBox(cnt('Low'), 'Low', 'bg-[#e7f6ec] text-[#15803d]') + '</div></div></div>' +
      '<div class="' + CARD + ' p-4"><div class="flex justify-between font-bold text-[13px] mb-2">Aging<span class="text-[11px] font-normal text-[#6b7280]">oldest open High/Critical</span></div>' + aging.map(function (r) { return '<div class="flex items-start justify-between gap-2 py-1.5 border-b border-[#eef1f5] dark:border-slate-700 last:border-0"><div class="min-w-0"><div class="font-semibold text-[12.5px] truncate">' + esc(r.description) + '</div><div class="text-[11px] text-[#6b7280] truncate">' + esc(r.p.name) + ' · ' + r.rating + '</div></div><span class="text-[11px] text-[#6b7280] whitespace-nowrap">' + fmtDate(r.raised) + '</span></div>'; }).join('') + '</div>' +
      '<div class="' + CARD + ' p-4"><div class="font-bold text-[13px] mb-2">Rating × Category</div><table class="w-full text-[12px]"><thead><tr><th></th>' + RATING_ORDER.concat(['Total']).map(function (r) { return '<th class="text-[9.5px] font-bold tracking-wider uppercase text-[#6b7280] pb-1">' + r + '</th>'; }).join('') + '</tr></thead><tbody>' + cats.map(function (c) { var rs = risks.filter(function (r) { return r.category === c; }); return '<tr><td class="font-semibold py-1.5 pr-2">' + c + '</td>' + RATING_ORDER.map(function (r) { var n = rs.filter(function (x) { return x.rating === r; }).length; return '<td class="text-center font-bold ' + (n && (r === 'Critical' || r === 'High') ? 'text-[#dc2626]' : '') + '">' + n + '</td>'; }).join('') + '<td class="text-center font-extrabold">' + rs.length + '</td></tr>'; }).join('') + '</tbody></table></div></div>' +
      '<div class="' + CARD + ' p-4 mt-3"><div class="font-bold text-[13px] mb-3">Risk Matrix - portfolio</div><div class="flex flex-wrap gap-5 items-center">' + riskMatrix(risks, null) + sevCards(risks) + '</div></div>';
    return h;
  }

  // ---------- Analytics ----------
  function renderAnalytics() {
    var list = projects().filter(inScope);
    var sel = S.analyticsProject ? byNum(S.analyticsProject) : null;
    var livep = list.filter(function (p) { return !ended(p) && p.status !== 'Not Started'; });
    var scores = sel ? scoresFor(sel) : median(livep.map(function (p) { return scoresFor(p); }));
    var h = renderPortfolioBar() + pageTitle('Analytics &amp; Reporting', 'Portfolio-wide trends - health, status history and milestone slippage, built from the Status Reports already captured. Pick a project to see its own.') +
      '<div class="mb-3"><label class="inline-flex items-center gap-2 text-[12.5px] font-semibold">Project <select data-input="analyticsProject" class="rounded-md border border-[#d5dbe4] dark:border-slate-600 dark:bg-slate-800 px-2 py-1 font-normal"><option value="">Whole portfolio</option>' + list.filter(function (p) { return p.status !== 'Not Started'; }).map(function (p) { return '<option value="' + p.number + '" ' + (S.analyticsProject === p.number ? 'selected' : '') + '>' + p.number + ' - ' + esc(p.name) + '</option>'; }).join('') + '</select></label></div>';
    h += '<div class="' + CARD + ' p-4 mb-3"><div class="font-bold text-[13px]">Project Health</div><div class="text-[11.5px] text-[#6b7280] mb-2">' + (sel ? 'The selected project’s health scores.' : 'Median health score per axis across the ' + livep.length + ' live projects in the selected portfolio(s).') + ' Further out is healthier.</div><div class="flex flex-wrap items-center gap-6">' + radar(scores, 280) +
      '<table class="text-[12.5px]"><tbody>' + AXES.map(function (a, i) { var b = bandLabel(scores[i], i); return '<tr><td class="py-1.5 pr-6 border-b border-[#eef1f5] dark:border-slate-700">' + a + '</td><td class="py-1.5 border-b border-[#eef1f5] dark:border-slate-700 ' + BAND_CLS[b.cls] + '">' + (i === OUTPUT_AXIS || scores[i] == null ? '' : Math.round(scores[i]) + ' ') + b.text + '</td>' + (sel ? '' : '<td class="py-1.5 border-b border-[#eef1f5] dark:border-slate-700 text-[12px]" style="padding-left:26px">' + spreadLine(livep, i) + '</td>') + '</tr>'; }).join('') + '</tbody></table></div></div>';
    // RAG over time
    var months = [], seen = {}; list.forEach(function (p) { if (sel && p !== sel) return; p.statusHistory.forEach(function (r) { if (r.submitted || true) { seen[r.month] = seen[r.month] || { Green: 0, Yellow: 0, Red: 0 }; if (seen[r.month][r.overall] != null) seen[r.month][r.overall]++; } }); });
    months = Object.keys(seen).sort();
    var maxT = Math.max.apply(null, months.map(function (m) { var s = seen[m]; return s.Green + s.Yellow + s.Red; })) || 1;
    h += '<div class="grid gap-3 lg:grid-cols-2"><div class="' + CARD + ' p-4"><div class="font-bold text-[13px]">RAG Status Over Time</div><div class="text-[11.5px] text-[#6b7280] mb-3">Submitted Status Reports per month by overall RAG.</div><div class="flex items-end gap-3 h-[170px] px-2">' + months.map(function (m) { var s = seen[m]; return '<div class="flex-1 flex flex-col items-center gap-1"><div class="w-full max-w-[38px] flex flex-col-reverse rounded overflow-hidden" style="height:' + ((s.Green + s.Yellow + s.Red) / maxT * 140) + 'px"><div style="flex:' + s.Green + ';background:#16a34a"></div><div style="flex:' + s.Yellow + ';background:#d97706"></div><div style="flex:' + s.Red + ';background:#dc2626"></div></div><div class="text-[10px] text-[#6b7280]">' + monthLabel(m).split(' ')[0] + '</div></div>'; }).join('') + '</div></div>';
    // slippage line
    var pts = months.map(function (m, i) { var v = 2 + i * 1.6 + (i % 3 === 0 ? 1.5 : 0) - (i > 5 ? (i - 5) * 2.5 : 0); if (sel) v = v * (sel.rag.timeline === 'Red' ? 2.2 : sel.rag.timeline === 'Yellow' ? 1.4 : .6); return v; });
    var mx = Math.max.apply(null, pts.concat([1])) * 1.2, W = 460, Hh = 170;
    var path = pts.map(function (v, i) { return (i ? 'L' : 'M') + (30 + i * (W - 50) / Math.max(1, pts.length - 1)).toFixed(1) + ' ' + (Hh - 20 - v / mx * (Hh - 40)).toFixed(1); }).join(' ');
    h += '<div class="' + CARD + ' p-4"><div class="font-bold text-[13px]">Milestone Slippage Over Time</div><div class="text-[11.5px] text-[#6b7280] mb-3">Average days a milestone’s forecast has moved vs. its baseline.</div><svg viewBox="0 0 ' + W + ' ' + Hh + '" class="w-full h-auto" font-family="inherit"><line x1="30" x2="' + W + '" y1="' + (Hh - 20) + '" y2="' + (Hh - 20) + '" stroke="#e1e5eb"/><path d="' + path + '" fill="none" stroke="#1a4fa0" stroke-width="2.5"/>' + pts.map(function (v, i) { var x = 30 + i * (W - 50) / Math.max(1, pts.length - 1), y = Hh - 20 - v / mx * (Hh - 40); return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.5" fill="#1a4fa0"/><text x="' + x.toFixed(1) + '" y="' + (y - 8).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">' + v.toFixed(1) + 'd</text><text x="' + x.toFixed(1) + '" y="' + (Hh - 5) + '" text-anchor="middle" font-size="9.5" fill="#9aa3b2">' + monthLabel(months[i]).split(' ')[0] + '</text>'; }).join('') + '</svg></div></div>';
    return h;
  }

  // ---------- Heatmap ----------

  // ---------- modal + popover ----------
  function renderModal() {
    if (S.modal === 'newproj') return renderNewProject();
    if (MODAL110[S.modal]) return MODAL110[S.modal]();
    if (S.modal === 'about') return aboutModal();
    if (S.modal === 'guide') return guideModal();
    var p = byNum(S.project); if (!p) return '';
    var raw = rawInputs(p), now = scoresFor(p), prevRep = p.statusHistory.filter(function (h) { return h.submitted; })[1];
    var prev = prevRep ? scoresFor(p, new Date(prevRep.submitted), prevRep.outputPct, prevRep.engagement) : null;
    var pc = function (v) { return v == null ? 'no data' : Math.round(v) + '%'; };
    var based = ['Output ' + pc(raw.output) + ' vs time elapsed ' + pc(raw.time), 'Output ' + pc(raw.output) + ' vs budget used ' + pc(raw.budget), 'Latest submitted Status Report', 'Latest Status Report (' + (p.engagement ? FACES[p.engagement - 1] : '-') + ')', 'Expected risk cost ' + pc(raw.exposure) + ' of budget'];
    return '<div class="absolute inset-0 z-40 bg-[#1f2430]/40 flex items-start justify-center p-6 overflow-auto" data-act="overlay"><div class="' + CARD + ' w-full max-w-[880px] shadow-xl" data-stop><div class="flex items-center justify-between px-4 py-2.5 border-b border-[#e1e5eb] dark:border-slate-700"><b>Project Health - ' + p.number + '</b><button data-act="closemodal" class="text-[18px] leading-none text-[#6b7280]">×</button></div><div class="p-4 flex flex-wrap gap-5 items-start">' + radar(now, 300, { previous: prev }) +
      '<table class="flex-1 min-w-[280px] text-[12.5px] border-collapse"><thead><tr><th class="' + TH + '">Axis</th><th class="' + TH + '">Score</th><th class="' + TH + '">Based on</th></tr></thead><tbody>' + AXES.map(function (a, i) { var b = bandLabel(now[i], i); return '<tr><td class="' + TD + '">' + a + '</td><td class="' + TD + ' ' + BAND_CLS[b.cls] + '">' + b.text + '</td><td class="' + TD + ' text-[#4b5563] dark:text-slate-300">' + based[i] + '</td></tr>'; }).join('') + '</tbody></table><div class="basis-full text-[11.5px] text-[#6b7280]">Further out is healthier. ' + (prev ? 'Dashed grey: the report of ' + fmtDate(prevRep.submitted) + '.' : '') + '</div></div></div></div>';
  }
  function renderPopoverHost() { return '<div data-pop class="hidden absolute z-50 w-[360px] ' + CARD + ' p-3 shadow-[0_10px_28px_rgba(20,30,60,.18)] pointer-events-none"></div>'; }
  function popContent(p) {
    var sc = scoresFor(p);
    return '<div class="font-bold text-[12.5px] mb-1">' + p.number + ' - ' + esc(p.name) + '</div><div class="flex justify-center text-[#1f2430] dark:text-slate-100">' + radar(sc, 220) + '</div><div class="grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5 text-[11.5px] mt-1">' + AXES.map(function (a, i) { var b = bandLabel(sc[i], i); return '<span>' + a + '</span><span class="' + BAND_CLS[b.cls] + '">' + (sc[i] == null || i === OUTPUT_AXIS ? b.text : Math.round(sc[i]) + ' ' + b.text) + '</span>'; }).join('') + '</div>';
  }

  // ---------- v1.9.1: risk numbers and titles, project focus, sponsor "seen", My allocations, New Project (mockup edits) ----------
  var FOCI = ['Time › Cost › Quality', 'Quality › Time › Cost', 'Cost › Time › Quality', 'Time › Quality › Cost', 'Quality › Cost › Time', 'Cost › Quality › Time'];
  function shortTitle(d) { d = String(d || ''); var c = d.split(/[,;:(]| - | – /)[0].trim(); if (c.length > 52) { c = c.slice(0, 52); c = c.slice(0, c.lastIndexOf(' ')).replace(/\s+(to|and|or|of|for|the|a|an|by|with|in|on|at|from|may|could|have|has|is|are)$/i, '').replace(/\s+(to|and|or|of|for|the|a|an|by|with|in|on|at|from)$/i, '') + '…'; } return c; }
  function prep191() {
    if (DATA._v191) return; DATA._v191 = true;
    DATA.projects.forEach(function (p, i) {
      if (!p.focus && p.status !== 'Not Started') p.focus = FOCI[i % FOCI.length];
      p.risks.slice().sort(function (a, b) { return (a.raised || '') < (b.raised || '') ? -1 : (a.raised || '') > (b.raised || '') ? 1 : 0; }).forEach(function (r, j) { r.no = j + 1; if (!r.title) r.title = shortTitle(r.description); });
      var fl = p.risks.filter(function (r) { return r.sponsorAttention && isOpenRisk(r); });
      var rep = p.statusHistory.filter(function (h) { return h.submitted; })[0];
      if (rep && fl.length && !rep.sponsorNote) rep.sponsorNote = 'Please decide on the proposed mitigation before the next steering meeting.\n' + fl.map(function (r) { return r.type + ' #' + r.no + ' (' + r.rating + '): ' + r.title; }).join('\n');
    });
  }
  function seenCtl(seen, act, canSee) {
    if (seen) return '<span class="text-[11px] text-[#15803d] whitespace-nowrap">✓ Seen by ' + esc(seen.by) + ' on ' + fmtDate(seen.on) + '</span>';
    return canSee ? '<button type="button" data-act="' + act + '" class="text-[11.5px] font-semibold text-[#1a4fa0] hover:underline whitespace-nowrap">Mark as seen</button>' : '<span class="text-[11px] text-[#6b7280] whitespace-nowrap">Not seen yet</span>';
  }
  function sponsorCard(p) {
    var me = DATA.currentUser.name, canSee = p.sponsor === me;
    var rep = p.statusHistory.filter(function (h) { return h.submitted; })[0];
    var fl = openRisks(p).filter(function (r) { return r.sponsorAttention; }).sort(function (a, b) { return (a.type === b.type ? 0 : a.type === 'Issue' ? -1 : 1) || RATING_ORDER.indexOf(a.rating) - RATING_ORDER.indexOf(b.rating); });
    var o = '';
    if (rep && rep.sponsorNote) o += '<div class="pb-2.5 mb-1"><div class="flex items-start justify-between gap-2"><b class="text-[12.5px]">Note for the sponsor in the ' + fullMonth(rep.month) + ' report</b>' + seenCtl(rep.seen, 'seen:' + p.number + ':note', canSee) + '</div><div class="text-[12px] mt-1 whitespace-pre-line">' + esc(rep.sponsorNote) + '</div></div>';
    if (!fl.length) return o + '<div class="text-[#6b7280] text-[12px]">Nothing flagged for the sponsor.</div>';
    o += fl.map(function (r) { return '<div class="py-2 border-t border-[#eef1f5] dark:border-slate-700"><div class="flex flex-wrap items-center gap-x-2 gap-y-1"><span class="inline-block rounded px-1.5 py-[1px] text-[10px] font-bold ' + (RATING_CLS[r.rating] || '') + '">' + r.type + ' · ' + r.rating + '</span><span class="text-[11px] text-[#4b5563] dark:text-slate-300">Owner: ' + esc(r.owner || '-') + (r.exposure ? ' · Est. cost ' + fmtMoney(r.exposure) : '') + '</span><span class="ml-auto">' + seenCtl(r.seen, 'seen:' + p.number + ':' + r.id, canSee) + '</span></div><div class="text-[12.5px] mt-0.5" title="' + esc(r.description) + '">#' + r.no + ' ' + esc(r.title) + '</div></div>'; }).join('');
    if (!canSee) o += '<div class="text-[10.5px] text-[#6b7280] mt-1">The sponsor (' + esc(p.sponsor) + ') marks these as seen.</div>';
    return o;
  }
  function markSeen(num, what) {
    var p = byNum(num); if (!p) return;
    var mark = { by: DATA.currentUser.name, on: DATA.today };
    if (what === 'note') { var rep = p.statusHistory.filter(function (h) { return h.submitted; })[0]; if (rep) rep.seen = mark; }
    else p.risks.forEach(function (r) { if (r.id === what) r.seen = mark; });
    toast('Marked as seen. The project leader now sees who saw it and when.');
  }
  function myTabs() {
    var t = S.myTab || 'projects';
    return '<div role="tablist" aria-label="My Projects" class="flex items-center border-b border-[#dfe4ec] dark:border-slate-700 mb-3">' + [['projects', 'My projects'], ['alloc', 'My allocations']].map(function (x) { var on = t === x[0]; return '<button type="button" role="tab" aria-selected="' + on + '" data-act="mytab:' + x[0] + '" class="px-3 py-2 text-[12.5px] border-b-2 ' + (on ? 'border-[#1a4fa0] text-[#1a4fa0] font-semibold dark:text-blue-300' : 'border-transparent text-[#4b5563] dark:text-slate-300 hover:text-[#1a4fa0]') + '">' + x[1] + '</button>'; }).join('') + '</div>';
  }
  var FUNCS = ['PMO', 'IT', 'Business', 'Quality', 'Change'];
  function myCap(me) { S.myCap = S.myCap || {}; return S.myCap[me] != null ? S.myCap[me] : (setup('capacity', CAP)[me] || 100); }
  function myRows(me) {
    var o = [];
    projects().filter(function (p) { return !archived(p); }).forEach(function (p) { p.team.forEach(function (t, ti) { if (t.person === me) o.push({ p: p, t: t, ti: ti }); }); });
    return o.sort(function (a, b) { return a.p.number < b.p.number ? -1 : 1; });
  }
  function myTotals(me) {
    var rows = myRows(me), tot = WIN.map(function () { return 0; });
    rows.forEach(function (r) { allocRow(r.p, r.t).forEach(function (v, j) { tot[j] += v || 0; }); });
    return tot;
  }
  function myOverAllocation(me) {
    var tot = myTotals(me), cap = myCap(me), c = WIN.indexOf(CUR);
    for (var j = c; j < c + 3 && j < WIN.length; j++) if (tot[j] > netCap(me, WIN[j]) + .5) return { k: 'overAllocated', n: 1, p: null, month: WIN[j], pct: Math.round(tot[j]), avail: netCap(me, WIN[j]) };
    return null;
  }
  function onAlloc(el) {
    var me = DATA.currentUser.name, a = el.getAttribute('data-alloc').split('|'), v = el.value;
    if (a[0] === 'cap') { S.myCap = S.myCap || {}; S.myCap[me] = +v; }
    else if (a[0] === 'func') { S.myFunc = S.myFunc || {}; S.myFunc[me] = v; }
    else { var p = byNum(a[1]), t = p && p.team[+a[2]]; if (!t) return; if (a[0] === 'role') t.role = v; else { t.edit = t.edit || {}; t.edit[a[3]] = +v; } }
    S._keepScroll = true; render();
  }
  function fieldErr(f) { var m = S.npErr && S.npErr[f]; return m ? '<div id="np-' + f + '-err" class="text-[11.5px] text-[#b91c1c] mt-0.5"><span aria-hidden="true">⚠ </span>' + m + '</div>' : ''; }
  function fieldAttr(f) { return S.npErr && S.npErr[f] ? ' aria-invalid="true" aria-describedby="np-' + f + '-err" style="border-color:#b91c1c;box-shadow:0 0 0 1px #b91c1c"' : ''; }
  function renderNewProject() {
    var v = S.npVal || {}, inp = 'w-full rounded-md border border-[#d5dbe4] dark:border-slate-600 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-[12.5px]';
    var types = projects().map(function (p) { return p.type; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
    var f = function (id, label, ctl, req) { return '<div><label for="np-' + id + '" class="block text-[11.5px] font-semibold text-[#4b5563] dark:text-slate-300 mb-0.5">' + label + (req ? ' <span class="text-[#b91c1c]">*</span>' : '') + '</label>' + ctl + fieldErr(id) + '</div>'; };
    var opt = function (list, val) { return list.map(function (x) { return '<option' + (x === val ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join(''); };
    var errs = S.npErr ? Object.keys(S.npErr) : [];
    return '<div class="absolute inset-0 z-40 bg-[#1f2430]/40 flex justify-end" data-act="overlay"><div role="dialog" aria-modal="true" aria-label="New Project" class="' + CARD + ' w-full max-w-[520px] h-full overflow-auto rounded-none shadow-2xl" data-stop>' +
      '<div class="flex items-center justify-between px-4 py-3 border-b border-[#e1e5eb] dark:border-slate-700"><b class="text-[14px]">New Project</b><button type="button" data-act="closemodal" aria-label="Close" class="text-[18px] leading-none text-[#6b7280]">×</button></div>' +
      '<div class="p-4 space-y-3 text-[12.5px]"><div class="rounded-md bg-[#fff8e6] border border-[#f3dcb3] text-[#7a4a06] px-3 py-2 text-[11.5px]">Mockup: the project is created in this browser tab only and is gone after a reload.</div>' +
      (errs.length ? '<div role="alert" tabindex="-1" data-errsum class="rounded-md bg-[#fbe9e9] border border-[#f0c8c8] text-[#b91c1c] px-3 py-2 text-[12px]">' + errs.map(function (k) { return '<div><a href="#np-' + k + '" data-act="npfocus:' + k + '" class="underline">' + S.npErr[k] + '</a></div>'; }).join('') + '</div>' : '') +
      f('name', 'Project Name', '<input id="np-name" class="' + inp + '" value="' + esc(v.name || '') + '" placeholder="' + esc(setup('example', 'e.g. Customer Portal Relaunch')) + '"' + fieldAttr('name') + '>', true) +
      '<div class="grid grid-cols-2 gap-3">' + f('type', 'Project Type', '<select id="np-type" class="' + inp + '">' + opt(types, v.type || types[0]) + '</select>', true) + f('portfolio', 'Portfolio', '<select id="np-portfolio" class="' + inp + '">' + opt(DATA.portfolios, v.portfolio || DATA.portfolios[0]) + '</select>', true) + '</div>' +
      f('focus', 'Project focus <span class="font-normal text-[#6b7280]">(what must hold first)</span>', '<select id="np-focus" class="' + inp + '">' + opt(['Not set'].concat(FOCI), v.focus || 'Not set') + '</select>') +
      '<div class="grid grid-cols-2 gap-3">' + f('lead', 'Project Leader', '<input id="np-lead" class="' + inp + '" value="' + esc(v.lead != null ? v.lead : DATA.currentUser.name) + '"' + fieldAttr('lead') + '>', true) + f('sponsor', 'Sponsor', '<input id="np-sponsor" class="' + inp + '" value="' + esc(v.sponsor || '') + '"' + fieldAttr('sponsor') + '>', true) + '</div>' +
      '<div class="grid grid-cols-2 gap-3">' + f('start', 'Start Date', '<input id="np-start" type="date" class="' + inp + '" value="' + esc(v.start || DATA.today) + '"' + fieldAttr('start') + '>', true) + f('end', 'Target End Date', '<input id="np-end" type="date" class="' + inp + '" value="' + esc(v.end || '') + '"' + fieldAttr('end') + '>', true) + '</div>' +
      f('goal', 'Goal', '<textarea id="np-goal" rows="2" class="' + inp + '">' + esc(v.goal || '') + '</textarea>') +
      '</div><div class="flex justify-end gap-2 px-4 py-3 border-t border-[#e1e5eb] dark:border-slate-700">' + btn('Cancel', 'closemodal') + pbtn('Save Project', 'npsave') + '</div></div></div>';
  }
  function saveNewProject() {
    var g = function (id) { var el = ROOT.querySelector('#np-' + id); return el ? el.value.trim() : ''; };
    var v = { name: g('name'), type: g('type'), portfolio: g('portfolio'), focus: g('focus'), lead: g('lead'), sponsor: g('sponsor'), start: g('start'), end: g('end'), goal: g('goal') };
    var e = {};
    if (!v.name) e.name = 'Project Name is required.';
    if (!v.lead) e.lead = 'Project Leader is required.';
    if (!v.sponsor) e.sponsor = 'Sponsor is required.';
    if (!v.start) e.start = 'Start Date is required.';
    if (!v.end) e.end = 'Target End Date is required.'; else if (v.start && v.end < v.start) e.end = 'The Target End Date can\'t be before the Start Date.';
    S.npVal = v;
    if (Object.keys(e).length) { S.npErr = e; S._keepScroll = true; render(); var sum = ROOT.querySelector('[data-errsum]'); if (sum) sum.focus(); return; }
    var tpl = projects().filter(function (p) { return p.type === v.type; })[0] || projects()[0];
    var n = 1; while (byNum('NEW-' + (100 + n))) n++;
    var num = 'NEW-' + (100 + n);
    projects().push({ id: 9000 + n, number: num, name: v.name, type: v.type, portfolio: v.portfolio, status: 'Not Started', phase: tpl.phases[0], phases: tpl.phases.slice(), priority: 'Medium', lead: v.lead, sponsor: v.sponsor, sponsorTitle: '', deputy: '', start: v.start, end: v.end, erp: '-',
      rag: { overall: 'N/A', timeline: 'N/A', budget: 'N/A', resources: 'N/A', scope: 'N/A' }, ragReason: '', goal: v.goal || 'Not described yet.', scope: 'Not described yet.', success: 'Not described yet.', achievements: 'No status report yet.', nextSteps: '-', outputPct: 0, engagement: null, riskExposure: 0,
      financials: { opexBudget: 0, opexActual: 0, opexPlanYear: 0, opexActualYtd: 0, capexBudget: 0, capexActual: 0, capexPlanYear: 0, capexActualYtd: 0 }, lastFinanceUpdate: null,
      focus: v.focus && v.focus !== 'Not set' ? v.focus : '', requestNo: S.npReq || '', milestones: [{ id: 'G0', name: 'Kick-off', type: 'Gate', baseline: v.start, forecast: v.start, actual: null, status: 'Not Started', show: true }, { id: 'G4', name: 'Project closed', type: 'Gate', baseline: v.end, forecast: v.end, actual: null, status: 'Not Started', show: true }],
      risks: [], changeRequests: [], decisions: [], statusHistory: [], team: [{ person: v.lead, role: 'Project Leader', fte: [0, 0, 0, 0, 0, 0] }] });
    S.modal = null; S.npErr = null; S.npVal = null;
    if (S.npReq) { var rr = rqBy(S.npReq); if (rr) { rr.state = 'Converted'; rr.project = num; } S.npReq = null; }
    go('project', num, 'overview');
    toast(num + ' created in this browser tab (mockup: gone after a reload).');
  }
  // An edited field loses its error at once (no re-render, so the focus stays in the field).
  function npClear(t) {
    if (!t || !t.id || t.id.indexOf('np-') !== 0) return false;
    var f = t.id.slice(3);
    if (S.npErr && S.npErr[f]) { delete S.npErr[f]; t.removeAttribute('aria-invalid'); t.removeAttribute('aria-describedby'); t.style.borderColor = ''; t.style.boxShadow = ''; var m = ROOT.querySelector('#np-' + f + '-err'); if (m) m.remove(); }
    return true;
  }
  function toggleFullScreen() {
    if (document.fullscreenElement) { if (document.exitFullscreen) document.exitFullscreen(); return; }
    if (ROOT.requestFullscreen) ROOT.requestFullscreen().catch(function () { toast('Your browser did not allow full screen here.'); });
  }
  function onKey(e) {
    if (!ROOT || !document.body.contains(ROOT)) return;
    if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyF') { var t = e.target; if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return; e.preventDefault(); toggleFullScreen(); return; }
    if (e.key === 'Escape' && S.modal) { S.modal = null; S.npErr = null; S._keepScroll = true; render(); return; }
    if (S.flip && S.page === 'project' && !S.modal && !S.present) {
      var tg = e.target; if (tg && /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); flipTo(S.flip.i + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); flipTo(S.flip.i - 1); }
      else if (e.key === 'Escape' && !document.fullscreenElement) { e.preventDefault(); flipEnd(); }
    }
  }

  // ---------- Strategy (v1.3.0+, optional module; mirrors PpmStrategy.tsx: Map · Coverage · Maintain, detail) ----------
  var ST_BADGE = { Strategy: 'background:#e6eefb;color:#1a4fa0', Objective: 'background:#efe9fa;color:#5a3d9a', Initiative: 'background:#eceef2;color:#3a4252' };
  var ST_PILL = { g: 'background:#e3f4e8;color:#1e7a3c', a: 'background:#fdf0e0;color:#9a4f06', r: 'background:#fde4e4;color:#c93b3b', gy: 'background:#eceef2;color:#4b5363' };
  var ST_DOT = { g: '#2e8b57', a: '#d98a1c', r: '#c93b3b', gy: '#8a93a3' };
  var ST_ASSESS = { 'On track': 'g', 'At risk': 'a', 'Off track': 'r' };
  var ST_MIX = [['completed', 'Completed', '#1a4fa0'], ['onTrack', 'On track', '#2e8b57'], ['atRisk', 'At risk', '#d98a1c'], ['delayed', 'Delayed', '#c93b3b'], ['notStarted', 'Not started', '#b8bfcc']];
  function stData() { return DATA.strategy || { mode: 'primary', nodes: [], links: [] }; }
  function stNode(id) { return stData().nodes.filter(function (n) { return n.id === id; })[0]; }
  function stKids(id) { return stData().nodes.filter(function (n) { return n.parentId === id; }); }
  function stDesc(id) { var o = []; stKids(id).forEach(function (k) { o.push(k.id); o = o.concat(stDesc(k.id)); }); return o; }
  function stPath(id) { var o = [], n = stNode(id); while (n && n.parentId) { n = stNode(n.parentId); if (n) o.unshift(n.title); } return o; }
  function stProj(id) { return projects().filter(function (p) { return p.id === id; })[0]; }
  function stActive(p) { return !!p && !ended(p); }
  function stUniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function stCls(p) { var d = displayStatus(p); return d.key === 'Green' ? 'g' : d.key === 'Yellow' ? 'a' : d.key === 'Red' ? 'r' : 'gy'; }
  function stMixOf(p) {
    var m = { completed: 0, onTrack: 0, atRisk: 0, delayed: 0, notStarted: 0 };
    p.milestones.forEach(function (x) {
      if (x.status === 'Cancelled') return;
      if (x.status === 'Completed' || x.actual) m.completed++;
      else if (x.status === 'On Track') m.onTrack++;
      else if (x.status === 'At Risk') m.atRisk++;
      else if (x.status === 'Delayed') m.delayed++;
      else m.notStarted++;
    });
    return m;
  }
  function stSupporters(scope) { var sup = []; stData().nodes.filter(function (n) { return n.supportsId != null && scope.indexOf(n.supportsId) !== -1; }).forEach(function (n) { sup.push(n.id); sup = sup.concat(stDesc(n.id)); }); return sup; }
  function stRoll(id) {
    var d = stData(), scope = [id].concat(stDesc(id)), sup = stSupporters(scope), LK = stLinks();
    var direct = LK.filter(function (l) { return scope.indexOf(l.nodeId) !== -1 && stActive(stProj(l.projectId)); });
    var dIds = stUniq(direct.map(function (l) { return l.projectId; }));
    var iIds = stUniq(LK.filter(function (l) { return sup.indexOf(l.nodeId) !== -1 && stActive(stProj(l.projectId)); }).map(function (l) { return l.projectId; })).filter(function (x) { return dIds.indexOf(x) === -1; });
    var bIds = d.mode === 'primary' ? stUniq(direct.filter(function (l) { return l.isPrimary; }).map(function (l) { return l.projectId; })) : dIds;
    var plan = 0, used = 0;
    bIds.forEach(function (pid) { var f = stProj(pid).financials; plan += totalBudget(f) || 0; used += (f.opexActual || 0) + (f.capexActual || 0); });
    var mix = { completed: 0, onTrack: 0, atRisk: 0, delayed: 0, notStarted: 0 };
    dIds.forEach(function (pid) { var m = stMixOf(stProj(pid)); ST_MIX.forEach(function (k) { mix[k[0]] += m[k[0]]; }); });
    return { direct: dIds, indirect: iIds, plan: plan, used: used, mix: mix };
  }
  function stAmt(n) { if (S.lang === 'de' && DE_COMPACT) return DE_COMPACT.format(n); if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'M'; if (n >= 1e3) return Math.round(n / 1e3) + 'k'; return String(Math.round(n)); }
  function stBudget(r) { return r.plan > 0 ? stAmt(r.used) + ' of ' + stAmt(r.plan) : '-'; }
  function stBadge(n) { var lbl = n.nodeType === 'Strategy' ? (n.strategyType || 'Corporate') : n.nodeType; return '<span class="shrink-0 rounded-full px-2 py-[2px] text-[11px] font-bold" style="' + ST_BADGE[n.nodeType] + '">' + lbl + '</span>'; }
  function stPill(label, cls) { return '<span class="inline-block rounded-full px-2 py-[2px] text-[11px] font-bold whitespace-nowrap" style="' + ST_PILL[cls] + '">' + esc(label) + '</span>'; }
  function stAssess(a, id) { var tr = id != null ? stTrend(id) : ''; return a ? stPill(a + (tr ? ' ' + tr : ''), ST_ASSESS[a] || 'gy') : '<span class="text-[#6b7280]">Not assessed</span>'; }
  function stPeriod(n) { return n.periodStart ? n.periodStart.slice(0, 4) + '–' + n.periodEnd.slice(0, 4) : ''; }
  function stMixTotal(m) { return ST_MIX.reduce(function (s, k) { return s + m[k[0]]; }, 0); }
  function stMixBar(m, act) {
    var tot = stMixTotal(m);
    if (!tot) return '<span class="text-[#6b7280]">-</span>';
    var tip = ST_MIX.map(function (k) { return k[1] + ': ' + m[k[0]]; }).join('&#10;');
    return '<span ' + (act ? 'data-act="' + act + '" ' : '') + 'class="inline-flex items-center gap-2 ' + (act ? 'cursor-pointer' : '') + '" title="' + tip + '"><span class="flex overflow-hidden rounded-full" style="width:96px;height:8px;background:#eceef1">' +
      ST_MIX.map(function (k) { return m[k[0]] ? '<span style="width:' + (m[k[0]] / tot * 100) + '%;background:' + k[2] + '"></span>' : ''; }).join('') + '</span><b class="text-[12px]">' + tot + '</b></span>';
  }
  function stSeg() {
    var v = S.stView === 'detail' ? 'map' : S.stView;
    function b(key, label) { return '<button data-act="sview:' + key + '" class="px-3 py-1.5 ' + (v === key ? 'bg-[#1a4fa0] text-white' : 'bg-white dark:bg-slate-800 text-[#4b5563]') + '">' + label + '</button>'; }
    return '<span class="ml-auto inline-flex rounded-md border border-[#d5dbe4] dark:border-slate-600 overflow-hidden text-[12px] font-semibold">' + b('map', 'Map') + b('flow', 'Flow') + b('story', 'Executive story') + b('coverage', 'Coverage') + b('manage', 'Maintain') + '</span>';
  }
  function stNote() { return stData().mode === 'primary' ? 'A project\'s budget counts only under its primary link, so totals never overlap.' : 'A project\'s budget counts under every link; totals marked * overlap and must not be added up.'; }
  function stChip(act, label, on) { return '<button data-act="' + act + '" class="rounded-full px-3 py-1 text-[12px] font-semibold border ' + (on ? 'bg-[#1a4fa0] text-white border-[#1a4fa0]' : 'bg-white dark:bg-slate-800 border-[#d5dbe4] dark:border-slate-600') + '">' + label + '</button>'; }
  var ST_GRID = 'display:grid;grid-template-columns:minmax(260px,2.4fr) minmax(110px,1fr) minmax(90px,.8fr) minmax(90px,.8fr) minmax(90px,.9fr) minmax(100px,1fr) minmax(130px,1.1fr);gap:10px;align-items:center;min-width:960px';
  var ST_EYE = 'text-[10.5px] font-semibold uppercase tracking-[.06em] text-[#6b7280]';

  // ---------- v1.5 demo: shared filter bar, Flow (Sankey) and Executive story (mirror PpmStrategyFlow/Story.tsx) ----------
  var ST_ROOTCOL = ['#1a4fa0', '#0f8a7e', '#7c3aed', '#b45309', '#be185d', '#0369a1', '#4d7c0f'];
  var ST_COMMENTS = []; // from the data file
  function stTrend(id) { var c = ST_COMMENTS.filter(function (x) { return x.nodeId === id; })[0]; if (!c) return ''; var R = { 'Off track': 0, 'At risk': 1, 'On track': 2 }; var d = R[c.assessment] - R[c.prev]; return d > 0 ? '↑' : d < 0 ? '↓' : ''; }
  function stFilterActive() { return S.stType !== 'all' || !!S.stStrategy || !!S.stPortfolio || !!S.stAssess || S.stMine; }
  function stLinks() { var d = stData(); return S.stPortfolio ? d.links.filter(function (l) { var p = stProj(l.projectId); return p && p.portfolio === S.stPortfolio; }) : d.links; }
  function stAnc(n) { var o = []; while (n && n.parentId) { n = stNode(n.parentId); if (n) o.push(n); } return o; }
  function stVisible() {
    var d = stData(), links = stLinks(), me = DATA.currentUser.name, out = {};
    var linked = links.map(function (l) { return l.nodeId; });
    var served = function (n) { return [n.id].concat(stDesc(n.id)).some(function (id) { return linked.indexOf(id) !== -1; }); };
    var owns = function (n) { return n.ownerName === me || n.deputyName === me; };
    var match = function (n) {
      if (S.stMine && ![n].concat(stAnc(n)).some(owns)) return false;
      if (S.stAssess) {
        if (n.nodeType === 'Strategy') return false;
        var a = n.ownerAssessment || '';
        if (S.stAssess === 'none' && a) return false;
        if (S.stAssess === 'attention' && !(a === 'At risk' || a === 'Off track' || !served(n))) return false;
        if (S.stAssess !== 'none' && S.stAssess !== 'attention' && a !== S.stAssess) return false;
      }
      if (S.stPortfolio && n.nodeType !== 'Strategy' && !served(n)) return false;
      return true;
    };
    var walk = function (n) {
      var any = false; stKids(n.id).forEach(function (k) { if (walk(k)) any = true; });
      var self = n.nodeType === 'Strategy' ? (!S.stAssess && !S.stPortfolio && (!S.stMine || match(n))) : match(n);
      if (self || any) { out[n.id] = true; return true; } return false;
    };
    d.nodes.filter(function (n) { return !n.parentId; })
      .filter(function (s) { return S.stType === 'all' || (s.strategyType || 'Corporate') === S.stType; })
      .filter(function (s) { return !S.stStrategy || String(s.id) === S.stStrategy; })
      .filter(function (s) { return !S.stPortfolio || s.strategyType !== 'Functional' || s.portfolio === S.stPortfolio; })
      .forEach(walk);
    return out;
  }
  function stSel(key, label, opts) { return '<select data-input="' + key + '" aria-label="' + label + '" class="rounded-md border border-[#d5dbe4] dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-1 text-[12px]">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(S[key]) === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>'; }
  function stFilterBar(extra) {
    var roots = stData().nodes.filter(function (n) { return !n.parentId && (S.stType === 'all' || (n.strategyType || 'Corporate') === S.stType); });
    var pfs = stUniq(projects().filter(stActive).map(function (p) { return p.portfolio; })).sort();
    return '<div class="' + CARD + ' px-4 py-2.5 mb-3 flex flex-wrap items-center gap-2"><span class="' + ST_EYE + ' mr-1">Type</span>' +
      stChip('stype:all', 'All', S.stType === 'all') + stChip('stype:Corporate', 'Corporate', S.stType === 'Corporate') + stChip('stype:Functional', 'Functional', S.stType === 'Functional') +
      stSel('stStrategy', 'Strategy filter', [['', 'All strategies']].concat(roots.map(function (s) { return [String(s.id), s.title]; }))) +
      stSel('stPortfolio', 'Portfolio filter', [['', 'All portfolios']].concat(pfs.map(function (p) { return [p, p]; }))) +
      stSel('stAssess', 'Assessment', [['', 'All assessments'], ['attention', 'Needs attention'], ['On track', 'On track'], ['At risk', 'At risk'], ['Off track', 'Off track'], ['none', 'Not assessed']]) +
      '<label class="inline-flex items-center gap-1.5 text-[12px] cursor-pointer"><input type="checkbox" data-act="smine" ' + (S.stMine ? 'checked' : '') + ' class="accent-[#1a4fa0]">Only items I own</label>' +
      (stFilterActive() ? stChip('sreset:all', 'Reset filters', false) : '') + (extra || '') + '</div>';
  }

  // Flow: Strategy → Objective → Initiative → Project; band = primary-link budget (or 1 per project).
  function stChain(id) { var o = [], n = stNode(id); while (n) { o.unshift(n); n = n.parentId ? stNode(n.parentId) : null; } return o; }
  function stFlowLayout(vis) {
    var col = { Strategy: 0, Objective: 1, Initiative: 2 }, X = [0, 235, 470, 705], NW = 14, coll = S.flowCollapsed;
    var budget = function (pid) { var p = stProj(pid); return p ? (totalBudget(p.financials) || 0) : 0; };
    var links = stLinks().filter(function (l) { return stActive(stProj(l.projectId)) && vis[l.nodeId] && (l.isPrimary || S.flowSec); });
    var nodes = {}, raw = [];
    var add = function (k, c, extra) { if (!nodes[k]) nodes[k] = Object.assign({ key: k, col: c, value: 0, budget: 0, gap: false }, extra); return nodes[k]; };
    var hidden = function (n) { return stChain(n.id).slice(0, -1).some(function (a) { return coll.indexOf(a.id) !== -1; }); };
    stData().nodes.filter(function (n) { return vis[n.id] && !hidden(n); }).forEach(function (n) { add('n' + n.id, col[n.nodeType], { nodeId: n.id, rootId: stChain(n.id)[0].id }); });
    links.forEach(function (l) {
      var ch = stChain(l.nodeId), root = ch[0].id, v = l.isPrimary ? (S.flowBy === 'budget' ? budget(l.projectId) : 1) : 0;
      var ci = -1; ch.forEach(function (x, i) { if (ci < 0 && coll.indexOf(x.id) !== -1) ci = i; });
      var vs = ci >= 0 ? ch.slice(0, ci + 1) : ch;
      if (vs.some(function (x) { return !nodes['n' + x.id]; })) return;
      for (var i = 0; i < vs.length - 1; i++) raw.push({ from: 'n' + vs[i].id, to: 'n' + vs[i + 1].id, v: v, sec: !l.isPrimary, lid: l.projectId + ':' + l.nodeId, pid: l.projectId, root: root });
      var last = vs[vs.length - 1], to;
      if (ci >= 0) { to = 'g' + last.id; var g = add(to, 3, { nodeId: last.id, rootId: root, group: [] }); if (g.group.indexOf(l.projectId) < 0) g.group.push(l.projectId); }
      else { to = 'p' + l.projectId; add(to, 3, { projectId: l.projectId, rootId: root }); }
      raw.push({ from: 'n' + last.id, to: to, v: v, sec: !l.isPrimary, lid: l.projectId + ':' + l.nodeId, pid: l.projectId, root: root });
      if (l.isPrimary) { vs.forEach(function (x) { nodes['n' + x.id].budget += budget(l.projectId); }); nodes[to].budget += budget(l.projectId); }
    });
    var inV = {}, outV = {}, touched = {};
    raw.forEach(function (r) { outV[r.from] = (outV[r.from] || 0) + r.v; inV[r.to] = (inV[r.to] || 0) + r.v; touched[r.from] = touched[r.to] = true; });
    Object.keys(nodes).forEach(function (k) { var n = nodes[k], sn = n.nodeId != null ? stNode(n.nodeId) : null; n.value = Math.max(inV[k] || 0, outV[k] || 0); n.gap = k[0] === 'n' && sn && sn.nodeType !== 'Strategy' && !touched[k] && coll.indexOf(sn.id) === -1; });
    var seq = [], cols = [[], [], [], []];
    var walk = function (n) { if (!nodes['n' + n.id]) return; seq.push('n' + n.id); if (coll.indexOf(n.id) !== -1) return; stKids(n.id).forEach(walk); };
    stData().nodes.filter(function (n) { return !n.parentId; }).forEach(walk);
    seq.forEach(function (k) { cols[nodes[k].col].push(nodes[k]); });
    seq.forEach(function (k) { raw.filter(function (r) { return r.from === k && (r.to[0] === 'p' || r.to[0] === 'g'); }).forEach(function (r) { if (cols[3].indexOf(nodes[r.to]) < 0) cols[3].push(nodes[r.to]); }); });
    var rows = Math.max.apply(null, cols.map(function (c) { return c.length; }).concat([1])), H = Math.max(360, rows * 38), PAD = 8, SLOT = 30, GAP = 10;
    var sc = cols.map(function (c) { var tot = c.reduce(function (s, n) { return s + n.value; }, 0), z = c.filter(function (n) { return !n.value; }).length; return tot ? (H - PAD * Math.max(0, c.length - 1) - z * GAP) / tot : Infinity; }).filter(function (x) { return isFinite(x) && x > 0; });
    var scale = sc.length ? Math.min.apply(null, sc) : 1, height = 0, oy = {}, iy = {};
    cols.forEach(function (c, ci) { var y = 6; c.forEach(function (n) { n.x = X[ci]; n.y = y; n.h = n.value ? Math.max(2, n.value * scale) : GAP; oy[n.key] = iy[n.key] = y; y += Math.max(n.h, SLOT) + PAD; }); height = Math.max(height, y); });
    var pos = function (k) { return cols[nodes[k].col].indexOf(nodes[k]); };
    var lks = raw.slice().sort(function (a, b) { return pos(a.from) - pos(b.from) || pos(a.to) - pos(b.to); }).map(function (r) {
      var a = nodes[r.from], b = nodes[r.to], th = r.sec ? 2 : Math.max(1, r.v * scale);
      var y0 = r.sec ? a.y + a.h / 2 : oy[r.from] + th / 2, y1 = r.sec ? b.y + b.h / 2 : iy[r.to] + th / 2;
      if (!r.sec) { oy[r.from] += th; iy[r.to] += th; }
      return Object.assign({}, r, { th: th, x0: a.x + NW, x1: b.x, y0: y0, y1: y1 });
    });
    return { nodes: cols.reduce(function (a, c) { return a.concat(c); }, []), links: lks, height: height + 10, NW: NW };
  }
  function stRootCol(id) { var roots = stData().nodes.filter(function (n) { return !n.parentId; }); var i = roots.map(function (r) { return r.id; }).indexOf(id); return ST_ROOTCOL[Math.max(0, i) % ST_ROOTCOL.length]; }
  function stCut(s, m) { return s.length > m ? s.slice(0, m - 1) + '…' : s; }
  function renderStrategyFlow() {
    var vis = stVisible(), L = stFlowLayout(vis), RAGC = { g: '#2e8540', a: '#e8a33d', r: '#c93b3b', gy: '#9aa3b2' };
    var amt = function (v) { return S.flowBy === 'budget' ? stAmt(v) : Math.round(v) + ' proj.'; };
    var lab = function (n) {
      if (n.projectId != null) { var p = stProj(n.projectId); return { t: p.number + ' ' + p.name, s: stAmt(n.budget) + ' · ' + displayStatus(p).label, c: RAGC[stCls(p)] }; }
      if (n.group) return { t: n.group.length + ' projects (collapsed)', s: stAmt(n.budget), c: '#b8bfcc', i: 1 };
      var sn = stNode(n.nodeId); return { t: sn.title, s: n.gap ? 'no project' : (n.value ? amt(n.value) : 'secondary links only') + (sn.ownerAssessment ? ' · ' + sn.ownerAssessment : ''), c: n.col === 0 ? stRootCol(sn.id) : '#5b6b86' };
    };
    var hot = null, hotN = {};
    if (S.flowFocus) { hot = {}; L.links.forEach(function (l) { if (l.from === S.flowFocus || l.to === S.flowFocus) hot[l.lid] = 1; }); L.links.forEach(function (l) { if (hot[l.lid]) { hotN[l.from] = hotN[l.to] = 1; } }); }
    var svg = '<svg viewBox="0 0 960 ' + L.height + '" style="width:100%;height:auto;display:block" font-family="inherit">';
    L.links.forEach(function (l) { var m = (l.x0 + l.x1) / 2, op = hot ? (hot[l.lid] ? .65 : .07) : .35; svg += '<path d="M' + l.x0 + ',' + l.y0 + 'C' + m + ',' + l.y0 + ' ' + m + ',' + l.y1 + ' ' + l.x1 + ',' + l.y1 + '" fill="none" stroke="' + stRootCol(l.root) + '" stroke-opacity="' + op + '" stroke-width="' + l.th + '"' + (l.sec ? ' stroke-dasharray="4 3"' : '') + '><title>' + esc(lab(L.nodes.filter(function (n) { return n.key === l.from; })[0]).t + ' → ' + lab(L.nodes.filter(function (n) { return n.key === l.to; })[0]).t) + '&#10;' + (l.sec ? 'Secondary link (not counted)' : amt(l.v)) + '</title></path>'; });
    L.nodes.forEach(function (n) {
      var b = lab(n), sn = n.nodeId != null ? stNode(n.nodeId) : null, tg = sn && !n.group && n.col < 2 && (stKids(sn.id).length || stData().links.some(function (x) { return x.nodeId === sn.id; }));
      var closed = sn && S.flowCollapsed.indexOf(sn.id) !== -1, lx = n.x + L.NW + (tg ? 24 : 6), op = hot && !hotN[n.key] ? .3 : 1;
      svg += '<g data-act="ffocus:' + n.key + '" style="cursor:pointer;opacity:' + op + '"><title>' + esc(b.t) + '</title>' + (n.gap ? '<rect x="' + n.x + '" y="' + n.y + '" width="' + L.NW + '" height="' + n.h + '" rx="2" fill="#fff" stroke="#c93b3b" stroke-dasharray="3 2"/>' : '<rect x="' + n.x + '" y="' + n.y + '" width="' + L.NW + '" height="' + n.h + '" rx="2" fill="' + b.c + '"/>') +
        '<text x="' + lx + '" y="' + (n.y + 13) + '" font-size="12" fill="currentColor" font-weight="' + (n.col === 0 ? 700 : 500) + '"' + (b.i ? ' font-style="italic"' : '') + '>' + esc(stCut(b.t, n.col === 3 ? 36 : tg ? 26 : 30)) + '</text><text x="' + lx + '" y="' + (n.y + 26) + '" font-size="10.5" fill="' + (n.gap ? '#c93b3b' : '#6b7280') + '">' + esc(stCut(b.s, 44)) + '</text></g>' +
        (tg ? '<g data-act="fcoll:' + sn.id + '" style="cursor:pointer"><title>' + (closed ? 'Expand' : 'Collapse') + '</title><circle cx="' + (n.x + L.NW + 11) + '" cy="' + (n.y + 9) + '" r="7" fill="#fff" stroke="#8a93a3"/><text x="' + (n.x + L.NW + 11) + '" y="' + (n.y + 13) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#4b5563">' + (closed ? '+' : '−') + '</text></g>' : '');
    });
    svg += '</svg>';
    var foc = S.flowFocus ? L.nodes.filter(function (n) { return n.key === S.flowFocus; })[0] : null, focBar = '';
    if (foc) { var fb = lab(foc); focBar = '<div class="flex items-center gap-3 rounded-md px-3 py-1.5 mb-2 text-[12.5px]" style="background:#f2f6fc;border:1px solid #d7e1f0"><b>' + esc(fb.t) + '</b>' + (foc.projectId != null ? '<a href="#" data-act="open:' + stProj(foc.projectId).number + '" class="text-[#1a4fa0] font-semibold">Open project →</a>' : foc.group ? '' : '<a href="#" data-act="snode:' + foc.nodeId + '" class="text-[#1a4fa0] font-semibold">Open details →</a>') + '<a href="#" data-act="ffocus:" class="ml-auto text-[#1a4fa0] font-semibold">Show all</a></div>'; }
    var chip = function (v, l) { return stChip('fby:' + v, l, S.flowBy === v); };
    var COLH = 'display:grid;grid-template-columns:repeat(4,1fr)';
    return stFilterBar() + '<div class="' + CARD + ' p-4"><div class="flex flex-wrap items-center gap-2 mb-2"><span class="' + ST_EYE + '">Width by</span>' + chip('budget', 'Budget') + chip('projects', 'Projects') +
      '<label class="inline-flex items-center gap-1.5 text-[12px] cursor-pointer"><input type="checkbox" data-act="fsec" ' + (S.flowSec ? 'checked' : '') + ' class="accent-[#1a4fa0]">Show secondary links</label><span class="ml-auto"></span>' + stChip('fexpand:all', 'Expand all', false) + '</div>' + focBar +
      '<div class="' + ST_EYE + '" style="' + COLH + ';margin-bottom:4px"><span>Strategy</span><span>Objective</span><span>Initiative</span><span>Project</span></div>' + (L.nodes.length ? svg : '<div class="text-[#6b7280] py-4">Nothing matches the filters.</div>') +
      '<div class="flex flex-wrap gap-4 mt-2 text-[11.5px] text-[#6b7280]"><span>Band colour = strategy</span><span>Project = latest RAG</span><span>Dashed red = no project yet</span><span>⊖ / ⊕ folds a branch · click a node to trace its flows</span></div></div>' +
      '<p class="text-[11.5px] text-[#6b7280] mt-2">Budget counts once, under each project\'s primary link. Closed and archived projects are left out.</p>';
  }

  // Executive story
  function renderStrategyStory() {
    var vis = stVisible(), d = stData(), act = projects().filter(function (p) { return stActive(p) && (!S.stPortfolio || p.portfolio === S.stPortfolio); }), actIds = act.map(function (p) { return p.id; });
    var links = stLinks().filter(function (l) { return actIds.indexOf(l.projectId) !== -1; });
    var shown = d.nodes.filter(function (n) { return vis[n.id]; }), objs = shown.filter(function (n) { return n.nodeType === 'Objective'; });
    var cnt = function (a) { return objs.filter(function (o) { return (o.ownerAssessment || '') === a; }).length; };
    var projOf = function (id) { var sc = [id].concat(stDesc(id)); return stUniq(links.filter(function (l) { return sc.indexOf(l.nodeId) !== -1; }).map(function (l) { return l.projectId; })); };
    var rank = function (n) { return n.ownerAssessment === 'Off track' ? 0 : 1; };
    var bad = function (n) { return n.ownerAssessment === 'At risk' || n.ownerAssessment === 'Off track'; };
    var attn = shown.filter(function (n) { return n.nodeType !== 'Strategy' && bad(n) && !(n.nodeType === 'Initiative' && shown.some(function (p) { return p.id === n.parentId && bad(p) && rank(p) <= rank(n); })); }).sort(function (a, b) { return rank(a) - rank(b) || (a.title < b.title ? -1 : 1); });
    var gaps = shown.filter(function (n) { return n.nodeType !== 'Strategy' && !projOf(n.id).length && !(n.nodeType === 'Initiative' && shown.some(function (p) { return p.id === n.parentId; }) && !projOf(n.parentId).length); });
    var bud = function (pid) { return totalBudget(stProj(pid).financials) || 0; };
    var aligned = stUniq(links.filter(function (l) { return l.isPrimary && vis[l.nodeId]; }).map(function (l) { return l.projectId; })).reduce(function (s, p) { return s + bud(p); }, 0);
    var total = act.reduce(function (s, p) { return s + (totalBudget(p.financials) || 0); }, 0), pct = total ? Math.round(aligned / total * 100) : 0;
    var orphans = act.filter(function (p) { return !links.some(function (l) { return l.projectId === p.id; }); });
    var roots = shown.filter(function (n) { return n.nodeType === 'Strategy'; });
    var lead = cnt('On track') + ' of ' + objs.length + ' objectives are on track. ' + (attn.length ? attn.length + ' need attention, led by ' + attn[0].title + ' (' + attn[0].ownerAssessment.toLowerCase() + '). ' : '') + pct + '% of the active project budget (' + stAmt(aligned) + ' of ' + stAmt(total) + ') is linked to a strategic objective. ' + (gaps.length ? 'Objectives and initiatives without a project: ' + gaps.length + ' (' + gaps.map(function (g) { return g.title; }).join(', ') + ').' : 'Every objective has at least one project.');
    var end = new Date(Date.parse(DATA.today + 'T00:00:00Z') + 30 * 864e5).toISOString().slice(0, 10);
    var up = [];
    act.forEach(function (p) { var l = links.filter(function (x) { return x.projectId === p.id && vis[x.nodeId]; }).sort(function (a, b) { return b.isPrimary - a.isPrimary; })[0]; if (!l) return; p.milestones.forEach(function (m) { if (!m.actual && m.status !== 'Completed' && m.status !== 'Cancelled' && m.forecast >= DATA.today && m.forecast <= end) up.push({ p: p, m: m, n: stNode(l.nodeId) }); }); });
    up.sort(function (a, b) { return a.m.forecast < b.m.forecast ? -1 : 1; });
    var MSC = { 'On Track': 'g', 'At Risk': 'a', 'Delayed': 'r' };
    var blk = function (k, title, body) { var c = S.storyClosed.indexOf(k) !== -1; return '<section style="border-top:1px solid #e3e7ee;margin-top:12px;padding-top:10px"><div class="flex items-center gap-2"><h3 class="font-bold text-[14px] flex-1">' + title + '</h3><button data-act="sblk:' + k + '" aria-label="' + (c ? 'Expand' : 'Collapse') + ': ' + title + '" title="' + (c ? 'Expand' : 'Collapse') + '" class="rounded-md border border-[#d5dbe4] bg-white dark:bg-slate-800 text-[12px]" style="width:26px;height:24px">' + (c ? '▸' : '▾') + '</button></div>' + (c ? '' : '<div class="mt-2">' + body + '</div>') + '</section>'; };
    var kpi = function (l, v, s, col) { return '<div style="border:1px solid #e3e7ee;border-radius:8px;padding:10px 12px"><div class="' + ST_EYE + '">' + l + '</div><div style="font-size:24px;font-weight:700;margin:2px 0;' + (col ? 'color:' + col : '') + '">' + v + '</div><div class="text-[12px] text-[#6b7280]">' + s + '</div></div>'; };
    var kpis = '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px">' + kpi('Objectives on track', cnt('On track') + '<span class="text-[14px] text-[#6b7280]"> / ' + objs.length + '</span>', cnt('At risk') + ' at risk · ' + cnt('Off track') + ' off track · ' + cnt('') + ' not assessed', '#1e7a3c') + kpi('Budget aligned to strategy', pct + '%', stAmt(aligned) + ' of ' + stAmt(total) + ' active budget') + kpi('Without a project', gaps.length, 'objectives and initiatives no project serves', gaps.length ? '#c93b3b' : '#1e7a3c') + kpi('Projects without a strategy', orphans.length, orphans.map(function (p) { return p.number; }).join(', ') || 'none') + '</div>';
    var row = 'display:grid;grid-template-columns:auto 1fr auto;gap:2px 10px;padding:8px 0;border-bottom:1px solid #eef1f5;align-items:baseline';
    var com = function (id) { return ST_COMMENTS.filter(function (c) { return c.nodeId === id; })[0]; };
    var att = attn.map(function (n) { var c = com(n.id), tr = stTrend(n.id); return '<div style="' + row + '">' + stPill(n.ownerAssessment + (tr ? ' ' + tr : ''), ST_ASSESS[n.ownerAssessment]) + '<button data-act="snode:' + n.id + '" class="text-left font-bold hover:underline">' + esc(n.title) + '</button><span class="text-[12px] text-[#6b7280]">' + esc(n.ownerName || '') + '</span><div class="text-[12.5px] flex flex-wrap gap-1.5 items-center" style="grid-column:2/4">' + (c ? '<i>“' + esc(c.comment) + '”</i>' : '') + projOf(n.id).map(function (pid) { var p = stProj(pid); return ragBadge(displayStatus(p).label) + ' ' + p.number; }).join(' ') + '</div></div>'; }).join('') +
      gaps.map(function (n) { return '<div style="' + row + '">' + stPill('Gap', 'r') + '<button data-act="snode:' + n.id + '" class="text-left font-bold hover:underline">' + esc(n.title) + '</button><span class="text-[12px] text-[#6b7280]">' + esc(n.ownerName || '') + '</span><div class="text-[12.5px]" style="grid-column:2/4">No project serves this yet. Start a project or retire it.</div></div>'; }).join('');
    var per = roots.map(function (r) { var rl = stRoll(r.id); return { r: r, plan: rl.plan, used: rl.used }; }), max = Math.max.apply(null, [1].concat(per.map(function (x) { return x.plan; })));
    var money = per.map(function (x) { var c = stRootCol(x.r.id), u = Math.min(x.used, x.plan); return '<div style="display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) auto;gap:10px;align-items:center;padding:6px 0;font-size:13px"><span>' + esc(x.r.title) + '</span><span style="height:10px;background:#eef1f5;border-radius:5px;overflow:hidden;display:flex"><span style="width:' + (u / max * 100) + '%;background:' + c + '"></span><span style="width:' + ((x.plan - u) / max * 100) + '%;background:' + c + ';opacity:.35"></span></span><span>' + stAmt(x.used) + ' of ' + stAmt(x.plan) + '</span></div>'; }).join('') + '<p class="text-[11.5px] text-[#6b7280] mt-1">Dark = spent, light = remaining plan. Primary links only, so totals do not overlap.</p>';
    var coming = up.length ? up.map(function (x) { return '<div style="display:grid;grid-template-columns:86px 1fr auto;gap:10px;padding:7px 0;border-bottom:1px solid #eef1f5;font-size:13px;align-items:baseline"><span>' + fmtDate(x.m.forecast) + '</span><span><b>' + x.p.number + '</b> ' + esc(x.m.name) + ' <span class="text-[#6b7280]">· ' + esc(x.n.title) + '</span></span>' + stPill(x.m.status, MSC[x.m.status] || 'gy') + '</div>'; }).join('') : '<div class="text-[#6b7280]">No open milestones of linked projects in the next 30 days.</div>';
    var comments = ST_COMMENTS.filter(function (c) { return vis[c.nodeId]; }).map(function (c) { var n = stNode(c.nodeId); return '<div style="' + row + '">' + stPill(c.assessment, ST_ASSESS[c.assessment]) + '<button data-act="snode:' + n.id + '" class="text-left font-bold hover:underline">' + esc(n.title) + '</button><span class="text-[12px] text-[#6b7280]">' + esc(c.by) + ' · ' + fmtDate(c.date) + '</span><div class="text-[12.5px]" style="grid-column:2/4"><i>“' + esc(c.comment) + '”</i></div></div>'; }).join('') || '<div class="text-[#6b7280]">No comments yet.</div>';
    return stFilterBar() + '<div class="' + CARD + ' p-5"><div class="flex flex-wrap items-start gap-2"><div class="flex-1"><div class="text-[19px] font-extrabold">Strategy at a glance</div><div class="text-[12px] text-[#6b7280]">As of ' + fmtDate(DATA.today) + ' · ' + roots.length + ' strategies · ' + objs.length + ' objectives · ' + (S.stPortfolio || 'All portfolios') + '</div></div>' +
      btn('▤ Export as PowerPoint', 'toast:Creates two slides: the summary with key figures, and the coming milestones with owner comments.') + btn('⎙ Print / PDF', 'toast:Opens a print-ready page; choose Save as PDF to keep a copy.') + '</div>' +
      '<p class="text-[15px] leading-relaxed mt-3">' + esc(lead) + '</p>' + blk('kpis', 'Key figures', kpis) +
      '<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 28px"><div>' + blk('attention', 'Needs attention', att || '<div class="text-[#6b7280]">Nothing at risk or off track, and no gaps.</div>') + '</div><div>' + blk('money', 'Where the money goes', money) + blk('value', W('Value', 'Nutzen'), benefitStory(roots)) + blk('coming', 'Coming up (next 30 days)', coming) + '</div></div>' +
      blk('comments', 'Owner comments', comments) + '</div>';
  }
  function renderStrategy() {
    if (S.stView === 'detail') return renderStrategyDetail();
    var h = '<div class="flex flex-wrap items-end gap-3 mb-3"><div>' + pageTitle('Strategy', 'Why projects exist: strategies, objectives and initiatives with the projects that serve them.') + '</div>' + stSeg() + '</div>';
    if (S.stView === 'coverage') return h + stFilterBar() + renderStrategyCoverage();
    if (S.stView === 'flow') return h + renderStrategyFlow();
    if (S.stView === 'story') return h + renderStrategyStory();
    if (S.stView === 'manage') return h + '<div class="' + CARD + ' p-4 text-[12.5px]"><p class="mb-2">Add and edit the objectives and initiatives of the strategies you own, and assign their owners. Objective owners maintain their own initiatives.</p><p class="text-[#6b7280]">Read-only in this demo. In the app everyone can open Maintain; buttons for items you do not own are greyed out with a hint.</p></div>';
    var rows = [], VIS = stVisible();
    (function walk(list, depth) {
      list.forEach(function (n) {
        if (!VIS[n.id]) return;
        rows.push({ n: n, depth: depth });
        if (n.nodeType !== 'Initiative' && S.stCollapsed.indexOf(n.id) === -1) walk(stKids(n.id), depth + 1);
      });
    })(stData().nodes.filter(function (n) { return !n.parentId; }), 0);
    h += stFilterBar('<span class="ml-auto"></span>' + stChip('sexpand:all', 'Expand all', false) + stChip('scollapse:all', 'Collapse all', false));
    h += '<div class="' + CARD + ' overflow-x-auto"><div class="' + TH + '" style="' + ST_GRID + ';white-space:normal"><span>Name</span><span>Owner</span><span>Assessment</span><span>Projects</span><span>RAG mix</span><span>Budget used / planned</span><span>Milestones</span></div>' +
      rows.map(function (x) {
        var n = x.n, r = stRoll(n.id), isS = n.nodeType === 'Strategy', gap = !isS && !r.direct.length && !S.stPortfolio;
        var hasKids = n.nodeType !== 'Initiative' && stKids(n.id).length, closed = S.stCollapsed.indexOf(n.id) !== -1;
        var dots = ['g', 'a', 'r', 'gy'].map(function (c) {
          var ps = r.direct.map(stProj).filter(function (p) { return stCls(p) === c; });
          return ps.length ? '<span class="inline-flex items-center justify-center rounded-full text-[11px] font-bold text-white" style="min-width:22px;height:22px;padding:0 5px;background:' + ST_DOT[c] + '" title="' + esc(ps.map(function (p) { return p.number + ' · ' + displayStatus(p).label; }).join('\n')) + '">' + ps.length + '</span>' : '';
        }).join('');
        return '<div class="' + TD + ' text-[12.5px]" style="' + ST_GRID + (isS ? ';background:#f5f7fa' : '') + '">' +
          '<div class="flex items-center gap-1.5 min-w-0" style="padding-left:' + (x.depth * 24) + 'px">' +
            (hasKids ? '<button data-act="stoggle:' + n.id + '" class="text-[13px] shrink-0" style="width:20px" title="' + (closed ? 'Expand' : 'Collapse') + '">' + (closed ? '▸' : '▾') + '</button>' : '<span class="shrink-0" style="width:20px"></span>') +
            stBadge(n) + '<button data-act="snode:' + n.id + '" class="text-left truncate ' + (isS ? 'font-extrabold' : 'font-semibold text-[#1a4fa0] dark:text-blue-300 hover:underline') + '" title="' + esc(n.description || n.title) + '">' + esc(n.title) + '</button>' +
            (gap ? stPill('Gap', 'r') : '') + '</div>' +
          '<span>' + esc(n.ownerName || '-') + '</span>' +
          '<span>' + (isS ? '<span class="text-[#6b7280]">' + (n.strategyType === 'Functional' && n.portfolio ? 'Portfolio ' + esc(n.portfolio) : stPeriod(n)) + '</span>' : stAssess(n.ownerAssessment, n.id)) + '</span>' +
          '<span class="font-bold">' + r.direct.length + (r.indirect.length ? ' <span class="font-normal text-[#6b7280]">+' + r.indirect.length + ' indirect</span>' : '') + '</span>' +
          '<span class="inline-flex gap-1">' + dots + '</span>' +
          '<span>' + stBudget(r) + '</span>' +
          stMixBar(r.mix, 'snode:' + n.id) + '</div>';
      }).join('') + '</div>' +
      '<p class="text-[11.5px] text-[#6b7280] mt-2">' + stNote() + ' Functional objectives show which corporate objective they support; their projects count there as indirect.</p>';
    return h;
  }
  function renderStrategyDetail() {
    var d = stData(), n = stNode(S.stNode);
    if (!n) { S.stView = 'map'; return renderStrategy(); }
    var r = stRoll(n.id), scope = [n.id].concat(stDesc(n.id)), sup = stSupporters(scope);
    var lines = d.links.filter(function (l) { return scope.indexOf(l.nodeId) !== -1 && r.direct.indexOf(l.projectId) !== -1; }).map(function (l) { return { l: l, rel: 'direct' }; })
      .concat(d.links.filter(function (l) { return sup.indexOf(l.nodeId) !== -1 && r.indirect.indexOf(l.projectId) !== -1; }).map(function (l) { return { l: l, rel: 'indirect' }; }));
    var supported = n.supportsId != null ? stNode(n.supportsId) : null, path = stPath(n.id), root = n;
    while (root.parentId) root = stNode(root.parentId);
    var fact = function (k, v) { return '<div><div class="' + ST_EYE + '">' + k + '</div><div class="font-bold text-[12.5px]">' + v + '</div></div>'; };
    var kpi = function (k, v, sub) { return '<div class="' + CARD + ' p-3"><div class="' + ST_EYE + '">' + k + '</div><div class="text-[20px] font-extrabold mt-1">' + v + '</div>' + (sub || '') + '</div>'; };
    var chipS = 'rounded-full px-2 py-[2px] text-[11px] font-semibold bg-[#eef1f5] text-[#4b5563]';
    var h = '<div class="flex flex-wrap items-center gap-3 mb-3 mt-2"><button data-act="sview:map" class="font-semibold text-[#1a4fa0] dark:text-blue-300 hover:underline text-[12.5px]">← Back to the strategy map</button>' + (path.length ? '<span class="text-[12px] text-[#6b7280]">' + esc(path.join(' › ')) + '</span>' : '') + '</div>';
    h += '<div class="' + CARD + ' p-4 mb-3"><div class="flex flex-wrap items-start gap-4"><div class="flex-1 min-w-0"><h2 class="text-[17px] font-extrabold">' + esc(n.title) + '</h2><div class="flex flex-wrap gap-1.5 mt-1.5">' + stBadge(n) +
      (stPeriod(root) ? '<span class="' + chipS + '">Period ' + stPeriod(root) + '</span>' : '') + (n.code ? '<span class="' + chipS + '">' + esc(n.code) + '</span>' : '') + '</div></div>' +
      (n.nodeType !== 'Strategy' ? '<div><div class="' + ST_EYE + ' mb-1">Owner\'s assessment</div>' + stAssess(n.ownerAssessment) + '</div>' : '') + '</div>' +
      '<div class="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">' + fact('Owner', esc(n.ownerName || '-')) + fact('Deputy', esc(n.deputyName || '-')) + fact('Success measure', esc(n.successMeasure || '-')) + fact('Target', esc(n.target || '-')) +
      fact('Supports', supported ? '<button data-act="snode:' + supported.id + '" class="text-[#1a4fa0] dark:text-blue-300 hover:underline text-left">' + esc(supported.title) + '</button>' : '-') + '</div>' +
      (n.description ? '<p class="text-[12.5px] text-[#4b5563] dark:text-slate-300 mt-3">' + esc(n.description) + '</p>' : '') + '</div>';
    h += '<div class="grid grid-cols-2 xl:grid-cols-4 gap-3 mb-3">' + kpi('Projects direct', r.direct.length) + kpi('Projects indirect', r.indirect.length) +
      kpi('Budget used / planned', stBudget(r), '<div class="text-[11px] text-[#6b7280]">' + (d.mode === 'primary' ? 'primary links only' : 'every link · overlapping') + '</div>') +
      kpi('Milestones', stMixTotal(r.mix), '<div class="mt-1">' + stMixBar(r.mix) + '</div>') + '</div>';
    var mixRows = ST_MIX.map(function (k) {
      var ps = r.direct.map(stProj).map(function (p) { return { p: p, c: stMixOf(p)[k[0]] }; }).filter(function (x) { return x.c; });
      return { k: k, count: ps.reduce(function (s, x) { return s + x.c; }, 0), ps: ps };
    });
    if (mixRows.some(function (x) { return x.count; })) {
      h += '<div class="' + CARD + ' p-4 mb-3"><div class="font-bold text-[13px] mb-2">Milestones</div>' + mixRows.map(function (x) {
        return x.count ? '<div class="flex items-center gap-3 py-1 text-[12.5px]"><span class="shrink-0 rounded-sm" style="width:12px;height:12px;background:' + x.k[2] + '"></span><b style="min-width:110px">' + x.k[1] + '</b><b style="min-width:30px">' + x.count + '</b><span class="text-[#6b7280]">' + x.ps.map(function (y) { return y.p.number + ' (' + y.c + ')'; }).join(', ') + '</span></div>' : '';
      }).join('') + '</div>';
    }
    h += benefitsCard(n);
    var kids = stKids(n.id);
    if (kids.length) {
      h += '<div class="flex flex-wrap items-center gap-2 mb-3"><span class="' + ST_EYE + '">' + (n.nodeType === 'Strategy' ? 'Objectives:' : 'Initiatives:') + '</span>' + kids.map(function (k) {
        var kr = stRoll(k.id);
        return '<button data-act="snode:' + k.id + '" class="rounded-full px-3 py-1 text-[12.5px] font-semibold bg-white dark:bg-slate-800 border" style="' + (kr.direct.length ? 'color:#1a4fa0;border-color:#cfd5df' : 'color:#c93b3b;border-color:#e8a3a3') + '">' + esc(k.title) + ' · ' + kr.direct.length + '</button>';
      }).join('') + '</div>';
    }
    h += '<div class="' + CARD + ' overflow-x-auto"><table class="w-full border-collapse text-[12.5px]"><thead><tr><th class="' + TH + '">Project</th><th class="' + TH + '">Via</th><th class="' + TH + '">Link</th><th class="' + TH + '">Primary</th><th class="' + TH + '">Status</th><th class="' + TH + '">Budget</th><th class="' + TH + '">Reason</th></tr></thead><tbody>' +
      (lines.length ? lines.map(function (x) {
        var p = stProj(x.l.projectId), via = x.l.nodeId === n.id ? '-' : (stNode(x.l.nodeId) || {}).title;
        var counted = x.rel === 'direct' && (x.l.isPrimary || d.mode === 'every');
        return '<tr class="hover:bg-[#f2f6fc] dark:hover:bg-slate-700/60"><td class="' + TD + '"><a href="#" data-act="open:' + p.number + '" class="font-semibold text-[#1a4fa0] dark:text-blue-300 hover:underline">' + p.number + ' ' + esc(p.name) + '</a></td><td class="' + TD + '">' + esc(via) + '</td><td class="' + TD + (x.rel === 'direct' ? ' font-bold' : ' text-[#6b7280]') + '">' + (x.rel === 'direct' ? 'Direct' : 'Indirect') + '</td><td class="' + TD + '">' + (x.l.isPrimary ? 'Yes' : 'No') + '</td><td class="' + TD + '">' + stPill(displayStatus(p).label, stCls(p)) + '</td><td class="' + TD + '">' + (counted ? stAmt(totalBudget(p.financials) || 0) : '(not counted)') + '</td><td class="' + TD + ' text-[#6b7280]">' + esc(x.l.rationale || '') + '</td></tr>';
      }).join('') : '<tr><td colspan="7" class="' + TD + ' text-[#c93b3b]">No project serves this yet - it shows under Coverage as a gap.</td></tr>') + '</tbody></table></div>' +
      '<p class="text-[11.5px] text-[#6b7280] mt-2">' + stNote() + '</p>';
    return h;
  }
  function renderStrategyCoverage() {
    var d = stData(), act = projects().filter(stActive);
    var liveLinks = d.links.filter(function (l) { return stActive(stProj(l.projectId)); });
    var gaps = d.nodes.filter(function (n) { if (n.nodeType === 'Strategy') return false; var sc = [n.id].concat(stDesc(n.id)); return !liveLinks.some(function (l) { return sc.indexOf(l.nodeId) !== -1; }); });
    var orphans = act.filter(function (p) { return !d.links.some(function (l) { return l.projectId === p.id; }); });
    var objs = d.nodes.filter(function (n) { return n.nodeType === 'Objective'; }).map(function (n) { return { n: n, r: stRoll(n.id) }; });
    var max = Math.max.apply(null, [1].concat(objs.map(function (o) { return o.r.plan; })));
    var head = function (t, s) { return '<div class="mb-2"><div class="font-bold text-[13px]">' + t + '</div><div class="text-[11.5px] text-[#6b7280]">' + s + '</div></div>'; };
    var row = 'flex items-center gap-3 py-2 border-b border-[#eef1f5] dark:border-slate-700 last:border-0';
    return '<div class="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3">' +
      '<div class="' + CARD + ' p-4">' + head('Gaps · ' + gaps.length, 'Active objectives and initiatives that no project serves yet.') + (gaps.length ? gaps.map(function (n) {
        return '<div class="' + row + '">' + stBadge(n) + '<div class="flex-1 min-w-0"><button data-act="snode:' + n.id + '" class="font-semibold text-[#1a4fa0] dark:text-blue-300 hover:underline text-left">' + esc(n.title) + '</button><div class="text-[11px] text-[#6b7280]">' + esc(stPath(n.id).join(' › ')) + '</div></div><span class="text-[12px]">' + esc(n.ownerName || '-') + '</span></div>';
      }).join('') : '<div class="text-[#6b7280]">No gaps.</div>') + '</div>' +
      '<div class="' + CARD + ' p-4">' + head('Projects without a strategy link · ' + orphans.length, 'Active projects not yet linked to an objective or initiative.') + (orphans.length ? orphans.map(function (p) {
        return '<div class="' + row + '"><div class="flex-1 min-w-0"><a href="#" data-act="open:' + p.number + '" class="font-semibold text-[#1a4fa0] dark:text-blue-300 hover:underline">' + p.number + ' ' + esc(p.name) + '</a><div class="text-[11px] text-[#6b7280]">' + esc(p.portfolio + ' · ' + p.lead) + '</div></div>' + stPill(displayStatus(p).label, stCls(p)) + '</div>';
      }).join('') : '<div class="text-[#6b7280]">No projects without a link.</div>') + '</div></div>' +
      '<div class="' + CARD + ' p-4">' + head('Budget per objective (planned)', stNote()) + objs.map(function (o) {
        return '<div class="grid items-center gap-3 py-1.5 text-[12.5px]" style="grid-template-columns:minmax(180px,1.2fr) 3fr 70px"><button data-act="snode:' + o.n.id + '" class="text-left font-semibold text-[#1a4fa0] dark:text-blue-300 hover:underline truncate">' + esc(o.n.title) + '</button><div class="rounded-full" style="height:12px;background:#eceef1"><div class="rounded-full" style="height:12px;background:#1a4fa0;width:' + Math.round(o.r.plan / max * 100) + '%"></div></div><span class="text-right">' + (o.r.plan ? stAmt(o.r.plan) : '-') + '</span></div>';
      }).join('') + '</div>' + benefitCoverage();
  }

  var MONTH_DE_FULL = { January: 'Januar', February: 'Februar', March: 'März', April: 'April', May: 'Mai', June: 'Juni', July: 'Juli', August: 'August', September: 'September', October: 'Oktober', November: 'November', December: 'Dezember' };
  var I18N_DE = {
"Stopped": "Gestoppt",
"Made with PPM Compass": "Erstellt mit PPM Compass",
"Closed and stopped projects are left out of the tiles and the list unless this is on. Archived projects are always left out.": "Geschlossene und gestoppte Projekte fehlen in den Kacheln und der Liste, solange dies aus ist. Archivierte Projekte fehlen immer.",
"🔒 This project is Stopped. Milestones, Risks & Issues, Change Requests, Status Reports, Team and Quick Links are locked for everyone.": "🔒 Dieses Projekt ist gestoppt. Meilensteine, Risiken & Probleme, Änderungsanträge, Statusberichte, Team und Schnelllinks sind für alle gesperrt.", "🔒 This project is Closed. Milestones, Risks & Issues, Change Requests, Status Reports, Team and Quick Links are locked for everyone.": "🔒 Dieses Projekt ist geschlossen. Meilensteine, Risiken & Probleme, Änderungsanträge, Statusberichte, Team und Schnelllinks sind für alle gesperrt.",
"Finance import opens your Excel file, finds the sheet and the header row, and shows old and new values before you save.": "Der Finanz-Import öffnet Ihre Excel-Datei, findet Blatt und Kopfzeile und zeigt alte und neue Werte, bevor Sie speichern.",
"Edit Project opens on the right, over the page. One lifecycle: Not started → Running ⇄ On hold → Closed or Stopped → Archived.": "Projekt bearbeiten öffnet sich rechts über der Seite. Ein Lebenszyklus: Nicht gestartet → Laufend ⇄ Pausiert → Geschlossen oder Gestoppt → Archiviert.",
"Opens an e-mail to the contact your PPM team has entered.": "Öffnet eine E-Mail an den Kontakt, den Ihr PPM-Team eingetragen hat.",
"Opens the License page in Site Owner Tools.": "Öffnet die Lizenzseite in den Site Owner Tools.",
"Opens Health & Setup in Site Owner Tools.": "Öffnet Health & Setup in den Site Owner Tools.",
"Copies version, site address and Site ID for a support e-mail. No names, no project data.": "Kopiert Version, Site-Adresse und Site-ID für eine Support-E-Mail. Keine Namen, keine Projektdaten.",
"My projects": "Meine Projekte",
"My allocations": "Meine Zuteilungen",
"Open My allocations": "Meine Zuteilungen öffnen",
"Open overview": "Übersicht öffnen",
"Mark as seen": "Als gesehen markieren",
"Not seen yet": "Noch nicht gesehen",
"Nothing flagged for the sponsor.": "Nichts zur Kenntnis für den Sponsor.",
"Function:": "Funktion:",
"Available for project work:": "Verfügbar für Projektarbeit:",
"Team health": "Teamgesundheit",
"Over your available time": "Mehr als Ihre verfügbare Zeit",
"Projects where you are Sponsor, Project Leader, Deputy or on the team.": "Projekte, in denen Sie Sponsor, Projektleitung, Stellvertretung oder im Team sind.",
"Save Project": "Projekt speichern",
"New Project": "Neues Projekt",
"Project focus": "Projektfokus",
"(what must hold first)": "(was zuerst halten muss)",
"Not set": "Nicht festgelegt",
"Project Name is required.": "Projektname ist erforderlich.",
"Project Leader is required.": "Projektleitung ist erforderlich.",
"Sponsor is required.": "Sponsor ist erforderlich.",
"Start Date is required.": "Startdatum ist erforderlich.",
"Target End Date is required.": "Ziel-Enddatum ist erforderlich.",
"The Target End Date can't be before the Start Date.": "Das Ziel-Enddatum darf nicht vor dem Startdatum liegen.",
"Mockup: the project is created in this browser tab only and is gone after a reload.": "Mockup: Das Projekt entsteht nur in diesem Browser-Tab und ist nach dem Neuladen weg.",
"No.": "Nr.",
"Needs you": "Für Sie",
"status report overdue": "Statusbericht überfällig",
"Start report": "Bericht starten",
"Open approvals": "Genehmigungen öffnen",
"Open milestones": "Meilensteine öffnen",
"Open risks": "Risiken öffnen",
"Show fewer": "Weniger anzeigen",
"You're up to date: no report due, nothing waiting for your decision, no overdue milestones.": "Alles erledigt: kein Bericht fällig, nichts wartet auf Ihren Entscheid, keine überfälligen Meilensteine.",
"Show closed and stopped projects": "Geschlossene und gestoppte Projekte anzeigen",
"Closed and stopped projects are left out of the tiles and the list unless this is on. Archived projects are always left out.": "Abgeschlossene Projekte fehlen in Kacheln und Liste, solange dies aus ist. Archivierte Projekte fehlen immer.",
"Lessons learned:": "Lessons Learned:",
"Estimate at completion:": "Prognose Gesamtkosten:",
"Send to": "Senden an",
"Sponsor": "Sponsor",
"Portfolio owner": "Portfolio-Verantwortliche/r",
"Present": "Präsentieren",
"Export…": "Exportieren…",
"Present portfolio…": "Portfolio präsentieren…",
"Sort": "Sortieren",
"← Back": "← Zurück",
"Next →": "Weiter →",
"✕ Exit (Esc)": "✕ Beenden (Esc)",
"Status summary": "Statusübersicht",
"Risks & issues": "Risiken & Issues",
"Plan for next period": "Plan für die nächste Periode",
"Next milestones": "Nächste Meilensteine",
"Portfolio overview": "Portfolio-Übersicht",
"Export this project as PDF, PowerPoint or a full Excel workbook, with a page preview.": "Exportiert dieses Projekt als PDF, PowerPoint oder vollständige Excel-Arbeitsmappe, mit Seitenvorschau.",
"Edit Project opens on the right, over the page. One lifecycle: Not started → Running ⇄ On hold → Closed → Archived.": "Projekt bearbeiten öffnet sich rechts über der Seite. Ein Lebenszyklus: Nicht gestartet → Laufend ⇄ Pausiert → Abgeschlossen → Archiviert.",
"Flow": "Fluss",
"Executive story": "Management-Überblick",
"Strategy filter": "Strategie-Filter",
"All strategies": "Alle Strategien",
"Portfolio filter": "Portfolio-Filter",
"All portfolios": "Alle Portfolios",
"All assessments": "Alle Einschätzungen",
"Needs attention": "Braucht Aufmerksamkeit",
"Only items I own": "Nur meine Einträge",
"Reset filters": "Filter zurücksetzen",
"Width by": "Breite nach",
"Show secondary links": "Sekundäre Bezüge zeigen",
"Initiative": "Initiative",
"Band colour = strategy": "Bandfarbe = Strategie",
"Project = latest RAG": "Projekt = letzter RAG-Status",
"Dashed red = no project yet": "Rot gestrichelt = noch kein Projekt",
"⊖ / ⊕ folds a branch · click a node to trace its flows": "⊖ / ⊕ klappt einen Zweig zu · Klick auf einen Knoten zeigt seine Flüsse",
"Budget counts once, under each project's primary link. Closed and archived projects are left out.": "Budget zählt einmal, beim primären Bezug des Projekts. Abgeschlossene und archivierte Projekte fehlen.",
"Open project →": "Projekt öffnen →",
"Open details →": "Details öffnen →",
"Show all": "Alles zeigen",
"no project": "kein Projekt",
"secondary links only": "nur sekundäre Bezüge",
"Secondary link (not counted)": "Sekundärer Bezug (nicht gezählt)",
"Nothing matches the filters.": "Keine Einträge passen zu den Filtern.",
"Strategy at a glance": "Strategie auf einen Blick",
"Key figures": "Kennzahlen",
"Where the money goes": "Wohin das Geld fliesst",
"Coming up (next 30 days)": "Demnächst (nächste 30 Tage)",
"Owner comments": "Kommentare der Verantwortlichen",
"Objectives on track": "Ziele im Plan",
"Budget aligned to strategy": "Budget mit Strategiebezug",
"Without a project": "Ohne Projekt",
"Projects without a strategy": "Projekte ohne Strategie",
"objectives and initiatives no project serves": "Ziele und Initiativen, denen kein Projekt dient",
"none": "keine",
"No project serves this yet. Start a project or retire it.": "Noch kein Projekt dient diesem Eintrag. Projekt starten oder Eintrag beenden.",
"Nothing at risk or off track, and no gaps.": "Nichts gefährdet oder ausser Plan, keine Lücken.",
"Dark = spent, light = remaining plan. Primary links only, so totals do not overlap.": "Dunkel = ausgegeben, hell = restlicher Plan. Nur primäre Bezüge, Summen überlappen nicht.",
"No open milestones of linked projects in the next 30 days.": "Keine offenen Meilensteine verknüpfter Projekte in den nächsten 30 Tagen.",
"No comments yet.": "Noch keine Kommentare.",
"▤ Export as PowerPoint": "▤ Als PowerPoint exportieren",
"⎙ Print / PDF": "⎙ Drucken / PDF",
"Creates two slides: the summary with key figures, and the coming milestones with owner comments.": "Erstellt zwei Folien: die Übersicht mit Kennzahlen und die kommenden Meilensteine mit Kommentaren.",
"Opens a print-ready page; choose Save as PDF to keep a copy.": "Öffnet eine Druckansicht; mit «Als PDF speichern» behalten Sie eine Kopie.",
"Expand": "Aufklappen",
"Pilot customers onboard in November instead of October; scope cut to ordering only, tracking moves to phase 2.": "Pilotkunden starten im November statt im Oktober; Umfang auf Bestellung reduziert, Sendungsverfolgung folgt in Phase 2.",
"ERP go-live wave 1 depends on the integration test backlog; recovery plan agreed with the sponsor.": "ERP-Go-live Welle 1 hängt vom Integrationstest-Rückstand ab; Auffangplan mit dem Sponsor vereinbart.",
"Prototype gate moved by three weeks; field test still planned for Q1 2027.": "Prototyp-Gate um drei Wochen verschoben; Feldtest weiterhin für Q1 2027 geplant.",
"Feed": "Verlauf",
"Compare": "Vergleichen",
"+ New Status Report": "+ Neuer Statusbericht",
"View / Unlock": "Anzeigen / Entsperren",
"Achievements:": "Erfolge:",
"Plan for next period:": "Plan für nächste Periode:",
"Reason (Yellow/Red):": "Begründung (Gelb/Rot):",
"Needs at least 2 submitted reports to compare": "Für einen Vergleich braucht es mindestens 2 eingereichte Berichte",
"OUTPUT": "LEISTUNG",
"TEAM": "TEAM",
"Project Team": "Projektteam",
"ACTUAL": "IST",
"PLAN": "PLAN",
"<40%": "<40 %",
"Over 100%": "Über 100 %",
"40–80%": "40–80 %",
"80–100%": "80–100 %",
"Resource Allocation Heatmap": "Heatmap Ressourcenzuteilung",
"<40% of capacity": "<40 % der Kapazität",
"Over capacity": "Über Kapazität",
"⬇ Export to Excel": "⬇ Nach Excel exportieren",
"↻ Refresh": "↻ Aktualisieren",
"Group by Function (with subtotals)": "Nach Funktion gruppieren (mit Zwischentotalen)",
"Function (5 of 5) ▾": "Funktion (5 von 5) ▾",
"Back 3 months": "3 Monate zurück",
"Forward 3 months": "3 Monate vor",
"Jump to today": "Zu heute springen",
"Summed monthly FTE per person, across every project, coloured against each person's own working capacity. Hover a cell for the per-project breakdown.": "Monatliche FTE-Summe pro Person über alle Projekte, eingefärbt im Verhältnis zur eigenen Arbeitskapazität der Person. Fahren Sie über eine Zelle für die Aufteilung pro Projekt.",
"Click a cell to set that person's FTE for the month. Past months (": "Klicken Sie auf eine Zelle, um das FTE der Person für den Monat festzulegen. Vergangene Monate (",
") show what happened; the current and future months (": ") zeigen, was tatsächlich geschah; der aktuelle und künftige Monate (",
") are the plan.": ") sind der Plan.",
"Opens the two-step status report wizard.": "Öffnet den zweistufigen Statusbericht-Assistenten.",
"Add a person, their role and a starting allocation for this month.": "Person, Rolle und Startauslastung für diesen Monat hinzufügen.",
"Exports the current view with the per-project breakdown.": "Exportiert die aktuelle Ansicht mit der Aufteilung pro Projekt.",
"Loads other people's latest changes.": "Lädt die neuesten Änderungen anderer.",
"Filter people by Function.": "Personen nach Funktion filtern.",
"Opens the submitted report; unlocking follows the report rules.": "Öffnet den eingereichten Bericht; Entsperren folgt den Berichtsregeln.",
"Remove from project team — deletes their future allocation plan, keeps past months as history": "Aus dem Projektteam entfernen – löscht die künftige Planung, behält vergangene Monate als Verlauf",
"January": "Januar",
"February": "Februar",
"March": "März",
"June": "Juni",
"July": "Juli",
"October": "Oktober",
"December": "Dezember",
"At risk": "Gefährdet",
"Corporate": "Unternehmen",
"Draft": "Entwurf",
"Functional": "Funktional",
"Mitigating": "In Minderung",
"Monitoring": "Beobachtung",
"Objective": "Ziel",
"On track": "Im Plan",
"Open": "Offen",
"Project Leader": "Projektleitung",
"Resolved": "Erledigt",
"Strategy": "Strategie",
"Back to the strategy map": "Zurück zur Strategie-Karte",
"(not counted)": "(nicht gezählt)",
"+ Add Team Member": "+ Teammitglied hinzufügen",
"+ New Change Request": "+ Neuer Änderungsantrag",
"+ New Decision": "+ Neuer Entscheid",
"+ New Project": "+ Neues Projekt",
"+ New Risk / Issue": "+ Neues Risiko / Problem",
"Collapse": "Zuklappen",
"Full screen": "Vollbild",
"Project Health Radar: click to enlarge": "Projektgesundheits-Radar: zum Vergrössern klicken",
"Reports": "Berichte",
"Search project #, name, phase, sponsor, lead, or ERP #…": "Projekt-Nr., Name, Phase, Sponsor, Leitung oder ERP-Nr. suchen…",
"Show active or archived projects": "Aktive oder archivierte Projekte anzeigen",
"A project's budget counts only under its primary link, so totals never overlap.": "Das Budget eines Projekts zählt nur beim primären Bezug, Summen überlappen nie.",
"Active Blockers": "Aktive Blocker",
"Active and archived": "Aktive und archivierte",
"Active items only": "Nur aktive Einträge",
"Active objectives and initiatives that no project serves yet.": "Aktive Ziele und Initiativen, auf die noch kein Projekt einzahlt.",
"Active projects": "Aktive Projekte",
"Active projects not yet linked to an objective or initiative.": "Aktive Projekte, die noch keinem Ziel und keiner Initiative zugeordnet sind.",
"Actual": "Ist",
"Actual YTD": "Ist YTD",
"Actual to Date": "Ist bis heute",
"Add and edit the objectives and initiatives of the strategies you own, and assign their owners. Objective owners maintain their own initiatives.": "Erfassen und bearbeiten Sie Ziele und Initiativen der Strategien, für die Sie verantwortlich sind, und weisen Sie Verantwortliche zu. Verantwortliche eines Ziels pflegen dessen Initiativen.",
"Aging": "Alter",
"All": "Alle",
"All Milestones": "Alle Meilensteine",
"All Projects": "Alle Projekte",
"All Risks & Issues": "Alle Risiken & Probleme",
"Analytics": "Analyse",
"Analytics & Reporting": "Analyse & Reporting",
"Approved Budget": "Genehmigtes Budget",
"Archived": "Archiviert",
"Archived projects": "Archivierte Projekte",
"Assessment": "Einschätzung",
"At a Glance": "Auf einen Blick",
"Axis": "Achse",
"Based on": "Basierend auf",
"Blockers": "Blocker",
"Budget per objective (planned)": "Budget pro Ziel (geplant)",
"Budget used / planned": "Budget verbr. / geplant",
"Burn %": "Verbrauch %",
"By Rating": "Nach Bewertung",
"Category": "Kategorie",
"Change History": "Änderungsverlauf",
"Change Requests": "Änderungsanträge",
"Collapse all": "Alle zuklappen",
"Colour = status (milestone date)": "Farbe = Status (Meilensteindatum)",
"Cost health": "Kostengesundheit",
"Coverage": "Abdeckung",
"Date": "Datum",
"Dates": "Daten",
"Decided by": "Entschieden von",
"Decision": "Entscheid",
"Decisions": "Entscheide",
"Deep Dive": "Detailanalyse",
"Description": "Beschreibung",
"Direct": "Direkt",
"Est. cost": "Gesch. Kosten",
"Expand all": "Alle aufklappen",
"Financial Burn": "Mittelverbrauch",
"Financials": "Finanzen",
"Forecast": "Prognose",
"Further out is healthier.": "Weiter aussen = gesünder.",
"Gap": "Lücke",
"Goal:": "Ziel:",
"Health": "Gesundheit",
"Impact": "Auswirkung",
"Impact →": "Auswirkung →",
"Include closed projects": "Abgeschlossene Projekte einbeziehen",
"Include converted Issues": "Umgewandelte Probleme einbeziehen",
"Indirect": "Indirekt",
"Initiatives:": "Initiativen:",
"Latest submitted Status Report": "Letzter eingereichter Statusbericht",
"Lead": "Leitung",
"Likelihood ↑": "Wahrscheinlichkeit ↑",
"Link": "Bezug",
"Maintain": "Pflegen",
"Map": "Karte",
"Milestone Slippage Over Time": "Meilensteinverzug im Zeitverlauf",
"Milestones": "Meilensteine",
"My Portfolio": "Mein Portfolio",
"My Projects": "Meine Projekte",
"Needs Sponsor": "Sponsor erforderlich",
"New this month": "Neu diesen Monat",
"New this week": "Neu diese Woche",
"Next Milestone": "Nächster Meilenstein",
"No decisions logged yet.": "Noch keine Entscheide erfasst.",
"Not assessed": "Nicht bewertet",
"Not enough data yet": "Noch nicht genügend Daten",
"Not started": "Nicht begonnen",
"On-Time Health": "Termintreue",
"Milestones on time": "Meilensteine im Plan",
"State": "Zustand",
"Filters ▾": "Filter ▾",
"Target": "Ziel",
"‼ Overdue": "‼ Überfällig",
"! Past due": "! Termin verstrichen",
"↘ Delayed": "↘ Verzögert",
"⚠ At risk": "⚠ Gefährdet",
"◷ Due soon": "◷ Bald fällig",
"✎ Owner or action missing": "✎ Verantwortung oder Massnahme fehlt",
"✎ Owner missing": "✎ Verantwortung fehlt",
"✎ Action missing": "✎ Massnahme fehlt",
"? No target date": "? Kein Zieldatum",
"○ Start date passed": "○ Startdatum verstrichen",
"○ Not started · overdue": "○ Nicht gestartet · überfällig",
"○ Not started · past due": "○ Nicht gestartet · Termin verstrichen",
"○ Not started · due soon": "○ Nicht gestartet · bald fällig",
"Overview": "Übersicht",
"Owner": "Verantwortlich",
"Owner's assessment": "Einschätzung Verantwortliche/r",
"Plan (Current Year)": "Plan (laufendes Jahr)",
"Plan for Next Period": "Plan für nächste Periode",
"Primary": "Primär",
"Priority": "Priorität",
"Project": "Projekt",
"Project #": "Projekt-Nr.",
"Project Health": "Projektgesundheit",
"Project Name": "Projektname",
"Projects": "Projekte",
"Projects direct": "Projekte direkt",
"Projects indirect": "Projekte indirekt",
"Projects where you are Sponsor, Project Leader, or Deputy.": "Projekte, in denen Sie Sponsor, Projektleitung oder Stellvertretung sind.",
"RAG Health": "RAG-Zustand",
"RAG Status Over Time": "RAG-Status im Zeitverlauf",
"RAG mix": "RAG-Mix",
"Rating": "Bewertung",
"Rating × Category": "Bewertung × Kategorie",
"Rationale": "Begründung",
"Reason": "Begründung",
"Refresh": "Aktualisieren",
"Reporting": "Berichterstattung",
"Reporting Compliance": "Berichtstreue",
"Resources": "Ressourcen",
"Risk Matrix": "Risikomatrix",
"Risk health": "Risikogesundheit",
"Risks & Issues": "Risiken & Probleme",
"Role": "Rolle",
"Schedule check": "Terminprüfung",
"Schedule health": "Termingesundheit",
"Scope:": "Umfang:",
"Score": "Wert",
"Search": "Suche",
"Show": "Anzeigen",
"Status History": "Statusverlauf",
"Status yellow/red:": "Status gelb/rot:",
"Strategy:": "Strategie:",
"Submitted Status Reports per month by overall RAG.": "Eingereichte Statusberichte pro Monat nach Gesamt-RAG.",
"Success measure": "Erfolgsmessung",
"Success:": "Erfolg:",
"Supports": "Unterstützt",
"Target": "Zielwert",
"Team engagement": "Teamgesundheit",
"Timeline": "Zeitachse",
"Title": "Titel",
"Today": "Heute",
"Type": "Typ",
"Upcoming Milestones (next 30 days)": "Anstehende Meilensteine (nächste 30 Tage)",
"Via": "Über",
"What was decided, when, by whom and why. Drafts can be edited; recorded decisions are locked.": "Was wurde wann, von wem und warum entschieden. Entwürfe können bearbeitet werden; erfasste Entscheide sind gesperrt.",
"Whole portfolio": "Gesamtes Portfolio",
"Why projects exist: strategies, objectives and initiatives with the projects that serve them.": "Warum Projekte existieren: Strategien, Ziele und Initiativen mit den Projekten, die darauf einzahlen.",
"Yes": "Ja",
"no data": "keine Daten",
"no link": "kein Bezug",
"oldest open High/Critical": "älteste offene Hoch/Kritisch",
"primary links only": "nur primäre Bezüge",
"← Back to Portfolio": "← Zurück zum Portfolio",
"■ Act": "■ Handeln",
"▦ Card": "▦ Karten",
"▲ Watch": "▲ Beobachten",
"▾ Hide": "▾ Ausblenden",
"✎ Edit Project": "✎ Projekt bearbeiten",
"✔ On track": "✔ Im Plan",
"🔒 Recorded": "🔒 Erfasst",
"🔗 Share": "🔗 Teilen",
"Running": "Laufend",
"On Track": "Im Plan",
"At Risk": "Gefährdet",
"Delayed": "Verzögert",
"Not Started": "Nicht gestartet",
"On Hold": "Pausiert",
"Closed": "Geschlossen",
"Completed": "Abgeschlossen",
"High": "Hoch",
"Medium": "Mittel",
"Low": "Tief",
"Critical": "Kritisch",
"Risk": "Risiko",
"Issue": "Problem",
"Schedule": "Termine",
"Scope": "Umfang",
"Deputy": "Stellvertretung",
"Achievements": "Erfolge",
"Submitted": "Eingereicht",
"Approved": "Genehmigt",
"Green": "Grün",
"Yellow": "Gelb",
"Red": "Rot",
"Unclear": "Unklar",
"(value × likelihood)": "(Wert × Wahrscheinlichkeit)",
"About PPM Compass": "Über PPM Compass",
"Project health radar": "Projektgesundheits-Radar",
"Type at least 3 characters…": "Mindestens 3 Zeichen eingeben…",
"Average days a milestone’s forecast has moved vs. its baseline.": "Durchschnittliche Tage, um die sich die Prognose eines Meilensteins gegenüber der Baseline verschoben hat.",
"CR #": "ÄA-Nr.",
"Continuous Governance Improvements:": "Laufende Governance-Verbesserungen:",
"Expected cost of open risks:": "Erwartete Kosten offener Risiken:",
"For detailed version history and changelogs:": "Ausführliche Versionshistorie und Änderungen:",
"Function ▾": "Funktion ▾",
"Group by": "Gruppieren nach",
"HIGH": "HOCH",
"LOW": "TIEF",
"MEDIUM": "MITTEL",
"Issues & Risks for Sponsor’s Attention": "Probleme & Risiken für den Sponsor",
"Nothing open.": "Nichts offen.",
"One search across projects, milestones, risks & issues and change requests.": "Eine Suche über Projekte, Meilensteine, Risiken & Probleme und Änderungsanträge.",
"Output": "Leistung",
"Overall": "Gesamt",
"Next Steps": "Nächste Schritte",
"Upcoming Milestones": "Nächste Meilensteine",
"Planned allocation (% of FTE) per month. Edit in the grid; the Heatmap adds it up across projects.": "Geplante Auslastung (% eines Vollzeitäquivalents) pro Monat. Im Raster bearbeiten; die Heatmap summiert über alle Projekte.",
"Planned allocation per person across all projects, by month. Over 100% means someone is overbooked.": "Geplante Auslastung pro Person über alle Projekte, nach Monat. Über 100 % bedeutet überbucht.",
"Portfolio-wide trends - health, status history and milestone slippage, built from the Status Reports already captured. Pick a project to see its own.": "Portfolioweite Trends – Gesundheit, Statusverlauf und Meilenstein-Verschiebungen aus den bereits erfassten Statusberichten. Wählen Sie ein Projekt, um seine eigenen zu sehen.",
"Pure Client-Side Architecture:": "Rein clientseitige Architektur:",
"Read-only in this demo. In the app everyone can open Maintain; buttons for items you do not own are greyed out with a hint.": "In dieser Demo nur lesend. In der App kann jede Person «Pflegen» öffnen; Schaltflächen für Elemente anderer Verantwortlicher sind mit Hinweis ausgegraut.",
"Regularly enhanced with new site owner settings, automated validations, and reporting tools.": "Regelmässig erweitert um neue Einstellungen für Websitebesitzer, automatische Prüfungen und Berichtswerkzeuge.",
"Report": "Bericht",
"Requested by": "Beantragt von",
"Resource Heatmap": "Ressourcen-Heatmap",
"Risk Matrix - portfolio": "Risikomatrix – Portfolio",
"Runs directly inside your browser against standard SharePoint lists.": "Läuft direkt in Ihrem Browser auf Standard-SharePoint-Listen.",
"SPFx Solution": "SPFx-Lösung",
"Scope/Qual.": "Umfang/Qual.",
"Showing only portfolios you own as Portfolio Manager.": "Es werden nur Portfolios angezeigt, die Sie als Portfolio-Manager verantworten.",
"Switch Demo Persona": "Demo-Persona wechseln",
"Test permissions & portfolio visibility across roles": "Berechtigungen und Portfolio-Sichtbarkeit je Rolle testen",
"Updated just now ·": "Gerade aktualisiert ·",
"View Release Notes ↗": "Versionshinweise ansehen ↗",
"Your project schedules, risks, and financial records never leave your Microsoft 365 tenant boundary.": "Termine, Risiken und Finanzdaten Ihrer Projekte verlassen Ihren Microsoft-365-Tenant nie.",
"Zero Data Egress:": "Kein Datenabfluss:",
"open High/Critical risks & issues": "offene hohe/kritische Risiken & Probleme",
"≡ List": "≡ Liste",
"⏰ Overdue - Start Status Report": "⏰ Überfällig – Statusbericht starten",
"⏸️ This project is On Hold. Nothing is locked - this is a reminder that RAG status and milestone dates may not reflect active progress right now.": "⏸️ Dieses Projekt ist pausiert. Nichts ist gesperrt – ein Hinweis, dass RAG-Status und Meilensteindaten im Moment keinen aktiven Fortschritt zeigen.",
"▤ Export All (PPTX)": "▤ Alle exportieren (PPTX)",
"⭐ Presets ▾": "⭐ Vorlagen ▾",
"Latest Update · Next Steps": "Letzter Stand · Nächste Schritte",
"Risks & Change Control": "Risiken & Änderungssteuerung",
"Project & Goals": "Projekt & Ziele",
"This project is archived: everything is read-only. The PPM team or the portfolio owner can make it active again under Edit project.": "Dieses Projekt ist archiviert: Alles ist schreibgeschützt. Das PPM-Team oder der Portfolio-Verantwortliche kann es unter «Projekt bearbeiten» wieder aktivieren.",
"All dates consistent": "Alle Termine stimmig",
"End date passed": "Enddatum überschritten",
"Back to Portfolio": "Zurück zum Portfolio",
"Language": "Sprache",
"No projects without a link.": "Keine Projekte ohne Bezug.",
"No gaps.": "Keine Lücken.",
"primary": "primär",
"Off track": "Nicht im Plan",
"Add a person and their monthly allocation.": "Person und deren monatliche Auslastung hinzufügen.",
"Choose columns - your choice is saved to your profile.": "Spalten wählen – Ihre Auswahl wird in Ihrem Profil gespeichert.",
"Copies a link that opens this project and tab directly.": "Kopiert einen Link, der dieses Projekt und diesen Reiter direkt öffnet.",
"Edit Project is enabled only when your SharePoint access allows saving.": "«Projekt bearbeiten» ist nur aktiv, wenn Ihr SharePoint-Zugriff das Speichern erlaubt.",
"Export All creates one PowerPoint slide per project for the selected portfolios.": "«Alle exportieren» erstellt eine PowerPoint-Folie pro Projekt der gewählten Portfolios.",
"Export this project as a one-page PDF, a PowerPoint slide or a full Excel workbook.": "Dieses Projekt als einseitiges PDF, PowerPoint-Folie oder vollständige Excel-Arbeitsmappe exportieren.",
"Filter by project type (PRO, ORG, RES).": "Nach Projekttyp filtern (PRO, ORG, RES).",
"Filter by status.": "Nach Status filtern.",
"Full screen hides the SharePoint page chrome.": "Vollbild blendet die SharePoint-Seitenelemente aus.",
"Group by Function or Role; filter by project or person.": "Nach Funktion oder Rolle gruppieren; nach Projekt oder Person filtern.",
"New Change Request - approval runs through Power Automate.": "Neuer Änderungsantrag – die Genehmigung läuft über Power Automate.",
"New Project opens the project form (Portfolio Owners, Deputies and the PPM team).": "«Neues Projekt» öffnet das Projektformular (Portfolio-Verantwortliche, Stellvertretungen und das PPM-Team).",
"New Risk or Issue - including the estimated cost if it happens.": "Neues Risiko oder Problem – inklusive geschätzter Kosten bei Eintritt.",
"New decision - save as draft, or record it (then it is locked).": "Neuer Entscheid – als Entwurf speichern oder erfassen (dann gesperrt).",
"Opens the Status Report wizard for this month.": "Öffnet den Statusbericht-Assistenten für diesen Monat.",
"Saved filter presets per user.": "Gespeicherte Filtervorlagen pro Person."
};
  // ---------- Language (v1.2.0: EN / DE top-bar switch; UI text only - project data stays as entered) ----------
  var MONTH_DE = { Jan: 'Jan', Feb: 'Feb', Mar: 'Mär', Apr: 'Apr', May: 'Mai', Jun: 'Jun', Jul: 'Jul', Aug: 'Aug', Sep: 'Sep', Oct: 'Okt', Nov: 'Nov', Dec: 'Dez',
    January: 'Januar', February: 'Februar', March: 'März', April: 'April', June: 'Juni', July: 'Juli', August: 'August', September: 'September', October: 'Oktober', November: 'November', December: 'Dezember' };
  function de(s) { return I18N_DE[s] || null; }
  function deOr(s) { return I18N_DE[s] || s; }
  var DE_RULES = [
    [/^All years: (.+) of (.+) approved(?: \((.+)\))?$/, function (m) { return 'Alle Jahre: ' + m[1] + ' von ' + m[2] + ' genehmigt' + (m[3] ? ' (' + m[3] + ')' : ''); }],
    [/^(.*): (.+) of (.+) LE$/, function (m) { return m[1] + ': ' + m[2] + ' von ' + m[3] + ' LE'; }],
    [/^(⚠\s*)?Estimate at completion (\d+%) over approved$/, function (m) { return (m[1] || '') + 'Prognose Gesamtkosten ' + m[2] + ' über genehmigt'; }],
    [/^(\d+) high\/critical issues · (\d+) flagged for sponsor · in (\d+) projects?$/, function (m) { return m[1] + ' hohe/kritische Probleme · ' + m[2] + ' für Sponsor markiert · in ' + m[3] + (m[3] === '1' ? ' Projekt' : ' Projekten'); }],
    [/^(\d+) issues? flagged for your attention as sponsor$/, function (m) { return m[1] + (m[1] === '1' ? ' Issue' : ' Issues') + ' zur Kenntnis für Sie als Sponsor'; }],
    [/^note for you as sponsor in the (\w+) (\d{4}) report$/, function (m) { return 'Hinweis für Sie als Sponsor im Bericht ' + (MONTH_DE_FULL[m[1]] || m[1]) + ' ' + m[2]; }],
    [/^Note for the sponsor in the (\w+) (\d{4}) report$/, function (m) { return 'Hinweis für den Sponsor im Bericht ' + (MONTH_DE_FULL[m[1]] || m[1]) + ' ' + m[2]; }],
    [/^You are planned at (\d+)% in (\w+) (\d{4}), more than your available (\d+)%$/, function (m) { return 'Sie sind im ' + (MONTH_DE_FULL[m[2]] || m[2]) + ' ' + m[3] + ' zu ' + m[1] + '% eingeplant, mehr als Ihre verfügbaren ' + m[4] + '%'; }],
    [/^✓ Seen by (.+) on ([\d.]+)$/, function (m) { return '✓ Gesehen von ' + m[1] + ' am ' + m[2]; }],
    [/^Total \(available (\d+)%\)$/, function (m) { return 'Total (verfügbar ' + m[1] + '%)'; }],
    [/^Focus: (.+)$/, function (m) { return 'Fokus: ' + m[1].replace('Time', 'Zeit').replace('Cost', 'Kosten').replace('Quality', 'Qualität').replace('Time', 'Zeit').replace('Cost', 'Kosten').replace('Quality', 'Qualität'); }],
    [/^(\d+) change requests? waits? for your decision$/, function (m) { return m[1] + (m[1] === '1' ? ' Änderungsantrag wartet' : ' Änderungsanträge warten') + ' auf Ihren Entscheid'; }],
    [/^(\d+) of your risks or issues (?:is past its|are past their) target date$/, function (m) { return m[1] + ' Ihrer Risiken/Issues ' + (m[1] === '1' ? 'hat' : 'haben') + ' das Zieldatum überschritten'; }],
    [/^(\d+) milestones? overdue or past due$/, function (m) { return m[1] + (m[1] === '1' ? ' Meilenstein' : ' Meilensteine') + ' überfällig'; }],
    [/^(\d+) risks? flagged for your attention as sponsor$/, function (m) { return m[1] + (m[1] === '1' ? ' Risiko' : ' Risiken') + ' zur Kenntnis für Sie als Sponsor'; }],
    [/^(\d+) High\/Critical risks? or issues? without an owner$/, function (m) { return m[1] + (m[1] === '1' ? ' Risiko/Issue' : ' Risiken/Issues') + ' (Hoch/Kritisch) ohne Verantwortliche/n'; }],
    [/^Show all \((\d+)\)$/, function (m) { return 'Alle anzeigen (' + m[1] + ')'; }],
    [/^Estimate at completion (\S+) vs (\S+) approved \(([^)]+)\) · (\d+) of (\d+) projects with an estimate$/, function (m) { return 'Prognose bei Abschluss ' + m[1] + ' vs. ' + m[2] + ' genehmigt (' + m[3] + ') · ' + m[4] + ' von ' + m[5] + ' Projekten mit Prognose'; }],
    [/^\(from the (\w+) (\d{4}) status report\)$/, function (m) { return '(aus dem Statusbericht ' + (MONTH_DE[m[1]] || m[1]) + ' ' + m[2] + ')'; }],
    [/^([+−]\S+) \(([+−][\d.]+%)\) against the approved budget$/, function (m) { return m[1] + ' (' + m[2] + ') gegenüber dem genehmigten Budget'; }],
    [/^Made with PPM Compass · (.+)$/, function (m) { return 'Erstellt mit PPM Compass · ' + m[1]; }],
    [/^Project status report · (\w+) (\d{4})$/, function (m) { return 'Projektstatusbericht · ' + (MONTH_DE[m[1]] || m[1]) + ' ' + m[2]; }],
    [/^Portfolio review · (\w+) (\d{4})$/, function (m) { return 'Portfolio-Review · ' + (MONTH_DE[m[1]] || m[1]) + ' ' + m[2]; }],
    [/^(\d+) running projects$/, function (m) { return m[1] + ' laufende Projekte'; }],
    [/^Next (\d+) open$/, function (m) { return 'Nächste ' + m[1] + ' offen'; }],
    [/^(\d+) open$/, function (m) { return m[1] + ' offen'; }],
    [/^Page (\d+) of (\d+)$/, function (m) { return 'Seite ' + m[1] + ' von ' + m[2]; }],
    [/^(On track|At risk|Off track) ([↑↓])$/, function (m) { return deOr(m[1]) + ' ' + m[2]; }],
    [/^(\d+) of (\d+) objectives are on track\. (.*)$/, function (m) { return null; }],
    [/^As of (.+) · (\d+) strategies · (\d+) objectives · (.+)$/, function (m) { return 'Stand ' + m[1] + ' · ' + m[2] + ' Strategien · ' + m[3] + ' Ziele · ' + deOr(m[4]); }],
    [/^(\d+) at risk · (\d+) off track · (\d+) not assessed$/, function (m) { return m[1] + ' gefährdet · ' + m[2] + ' nicht im Plan · ' + m[3] + ' ohne Einschätzung'; }],
    [/^(.+) of (.+) active budget$/, function (m) { return m[1] + ' von ' + m[2] + ' aktivem Budget'; }],
    [/^(\d+) projects \(collapsed\)$/, function (m) { return m[1] + ' Projekte (zugeklappt)'; }],
    [/^(\d+) proj\.$/, function (m) { return m[1] + ' Proj.'; }],
    [/^Submitted by (.+) on (.+)$/, function (m) { return 'Eingereicht von ' + m[1] + ' am ' + m[2]; }],
    [/^PL at the time: (.+) · Sponsor at the time: (.+) · Phase at the time: (.+) · Status at the time: (.+) · Priority at the time: (.+)$/, function (m) { return 'PL zu diesem Zeitpunkt: ' + m[1] + ' · Sponsor zu diesem Zeitpunkt: ' + m[2] + ' · Phase zu diesem Zeitpunkt: ' + deOr(m[3]) + ' · Status zu diesem Zeitpunkt: ' + deOr(m[4]) + ' · Priorität zu diesem Zeitpunkt: ' + deOr(m[5]); }],
    [/^(\d+)% capacity$/, function (m) { return m[1] + ' % Kapazität'; }],
    [/^(.+) subtotal — ([\d.]+) FTE capacity$/, function (m) { return m[1] + ': Zwischentotal – ' + m[2] + ' FTE Kapazität'; }],
    [/^(January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/, function (m) { return MONTH_DE[m[1]] + ' ' + m[2]; }],
    [/^(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC) (\d{4})$/, function (m) { var k = m[1][0] + m[1].slice(1).toLowerCase(); return (MONTH_DE[k] || k).toUpperCase() + ' ' + m[2]; }],
    [/^▾ (\w+) \((\d+)\)$/, function (m) { return null; }],
    [/^\((Initiative|Objective) · (.+)\)$/, function (m) { return '(' + (m[1] === 'Objective' ? 'Ziel' : 'Initiative') + ' · ' + m[2] + ')'; }],
    [/^\((first|last) MS: (.+)\)$/, function (m) { return '(' + (m[1] === 'first' ? 'erster' : 'letzter') + ' MS: ' + m[2] + ')'; }],
    [/^\+(\d+) indirect$/, function (m) { return '+' + m[1] + ' indirekt'; }],
    [/^([+-]?[\d.,]+)d$/, function (m) { return m[1] + ' T'; }],
    [/^(\d.*?) of (\d.*)$/, function (m) { return m[1].length < 16 && m[2].length < 16 ? m[1] + ' von ' + m[2] : null; }],
    [/^(\d+) (Closed|Not Started|On Hold|Running)$/, function (m) { return m[1] + ' ' + deOr(m[2]); }],
    [/^(\d+) projects?$/, function (m) { return m[1] + (m[1] === '1' ? ' Projekt' : ' Projekte'); }],
    [/^(\d+) results across (\d+) of (\d+) sources$/, function (m) { return m[1] + ' Treffer in ' + m[2] + ' von ' + m[3] + ' Quellen'; }],
    [/^(\d+) Overdue · (\d+) Delayed · (\d+) At Risk · (\d+) On Track( · (\d+) past due)?$/, function (m) { return m[1] + ' überfällig · ' + m[2] + ' ' + deOr('Delayed') + ' · ' + m[3] + ' ' + deOr('At Risk') + ' · ' + m[4] + ' ' + deOr('On Track') + (m[6] ? ' · ' + m[6] + ' Termin verstrichen' : ''); }],
    [/^⚑ Needs attention \((\d+)\)$/, function (m) { return '⚑ Braucht Aufmerksamkeit (' + m[1] + ')'; }],
    [/^(\d+) Delayed · (\d+) At Risk · (\d+) On Track$/, function (m) { return m[1] + ' ' + deOr('Delayed') + ' · ' + m[2] + ' ' + deOr('At Risk') + ' · ' + m[3] + ' ' + deOr('On Track'); }],
    [/^(\d+) of (\d+) projects have Finance data · (.+) of (.+)$/, function (m) { return m[1] + ' von ' + m[2] + ' Projekten mit Finanzdaten · ' + m[3] + ' von ' + m[4]; }],
    [/^(\d+) projects? assigned to (.+)$/, function (m) { return m[1] + (m[1] === '1' ? ' Projekt' : ' Projekte') + ' mit Rolle von ' + m[2]; }],
    [/^(\d+) ✔ On track$/, function (m) { return m[1] + ' ✔ Im Plan'; }],
    [/^(\d+)% on track$/, function (m) { return m[1] + ' % im Plan'; }],
    [/^(\d+)% done$/, function (m) { return m[1] + ' % erledigt'; }],
    [/^Current user: (.+) - Click to switch persona$/, function (m) { return 'Aktuelle Person: ' + m[1] + ' – klicken, um die Persona zu wechseln'; }],
    [/^Project health for (.+)$/, function (m) { return 'Projektgesundheit für ' + m[1]; }],
    [/^Project Health - (.+)$/, function (m) { return 'Projektgesundheit – ' + m[1]; }],
    [/^Achievements -( (\w+) (\d{4}))?$/, function (m) { return 'Erfolge –' + (m[1] ? ' ' + (MONTH_DE[m[2]] || m[2]) + ' ' + m[3] : ''); }],
    [/^All risks & issues \((\d+)\)$/, function (m) { return 'Alle Risiken & Probleme (' + m[1] + ')'; }],
    [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)( \d{4})?$/, function (m) { return MONTH_DE[m[1]] + (m[2] || ''); }],
    [/^Category: (\w+) · (.+)$/, function (m) { return 'Kategorie: ' + deOr(m[1]) + ' · ' + m[2]; }],
    [/^(Risk|Issue) · (High|Medium|Low|Critical)$/, function (m) { return deOr(m[1]) + ' · ' + deOr(m[2]); }],
    [/^(.+) · (High|Medium|Low|Critical)$/, function (m) { return m[1] + ' · ' + deOr(m[2]); }],
    [/^(Columns|Status|Type) \((\d+)\) ▾$/, function (m) { return { Columns: 'Spalten', Status: 'Status', Type: 'Typ' }[m[1]] + ' (' + m[2] + ') ▾'; }],
    [/^Deputy: (.+)$/, function (m) { return 'Stellvertretung: ' + m[1]; }],
    [/^ERP #: (.+)$/, function (m) { return 'ERP-Nr.: ' + m[1]; }],
    [/^Owner: (.+?)(?: · Est\. cost (.+))?$/, function (m) { return 'Verantwortlich: ' + m[1] + (m[2] ? ' · Gesch. Kosten ' + m[2] : ''); }],
    [/^Expected risk cost (\d+)% of budget$/, function (m) { return 'Erwartete Risikokosten ' + m[1] + ' % des Budgets'; }],
    [/^Further out is healthier\. Dashed grey: the report of (.+)\.$/, function (m) { return 'Weiter aussen ist gesünder. Grau gestrichelt: der Bericht vom ' + m[1] + '.'; }],
    [/^Median health score per axis across the (\d+) live projects in the selected portfolio\(s\)\. Further out is healthier\.$/, function (m) { return 'Median-Gesundheitswert pro Achse über die ' + m[1] + ' laufenden Projekte der gewählten Portfolios. Weiter aussen ist gesünder.'; }],
    [/^(High|Medium|Low)×(High|Medium|Low)$/, function (m) { return deOr(m[1]) + '×' + deOr(m[2]); }],
    [/^Gaps · (\d+)$/, function (m) { return 'Lücken · ' + m[1]; }],
    [/^Projects without a strategy link · (\d+)$/, function (m) { return 'Projekte ohne Strategiebezug · ' + m[1]; }],
    [/^Last Status Update: (.+)$/, function (m) { return 'Letzter Statusbericht: ' + m[1]; }],
    [/^Last updated: (.+)$/, function (m) { return 'Zuletzt aktualisiert: ' + m[1]; }],
    [/^Latest Status Report \((.+)\)$/, function (m) { return 'Letzter Statusbericht (' + m[1] + ')'; }],
    [/^Output (.+) vs (budget used|time elapsed) (.+)$/, function (m) { return 'Leistung ' + m[1].replace('no data', 'keine Daten') + ' vs. ' + (m[2] === 'budget used' ? 'verbrauchtes Budget ' : 'verstrichene Zeit ') + m[3]; }],
    [/^Period (.+)$/, function (m) { return 'Periode ' + m[1]; }],
    [/^Projects in scope \((\d+)\)$/, function (m) { return 'Projekte im Umfang (' + m[1] + ')'; }],
    [/^Show closed and stopped projects \((\d+)\)$/, function (m) { return 'Geschlossene und gestoppte Projekte anzeigen (' + m[1] + ')'; }],
    [/^(\w+) reports submitted$/, function (m) { return 'Statusberichte ' + (MONTH_DE[m[1]] || m[1]) + ' eingereicht'; }],
    [/^Your owned portfolios? \((.+)\) at a glance - click any tile or card below to see what’s behind the number\.$/, function (m) { return 'Ihre Portfolios (' + m[1] + ') auf einen Blick – klicken Sie auf eine Kachel oder Karte, um zu sehen, was hinter der Zahl steckt.'; }],
    [/^· Milestone after end \((.+)\)$/, function (m) { return '· Meilenstein nach Ende (' + m[1] + ')'; }],
    [/^Milestone after end \((.+)\)$/, function (m) { return 'Meilenstein nach Ende (' + m[1] + ')'; }],
    [/^✔ Submitted (.+)$/, function (m) { return '✔ Eingereicht ' + m[1]; }],
    [/^Switched demo user to (.+) \((.+)\)$/, function (m) { return 'Demo-Person gewechselt zu ' + m[1] + ' (' + m[2] + ')'; }],
    [/^Completed: (\d+)\nOn track: (\d+)\nAt risk: (\d+)\nDelayed: (\d+)\nNot started: (\d+)$/, function (m) { return 'Abgeschlossen: ' + m[1] + '\nIm Plan: ' + m[2] + '\nGefährdet: ' + m[3] + '\nVerzögert: ' + m[4] + '\nNicht gestartet: ' + m[5]; }],
    [/^(.+) · (\d+)$/, function () { return null; }]
  ];
  function deLead(s) {
    var m = s.match(/^(\d+) of (\d+) objectives are on track\. (?:(\d+) need attention, led by (.+?) \((.+?)\)\. )?(\d+)% of the active project budget \((.+?) of (.+?)\) is linked to a strategic objective\. (?:Objectives and initiatives without a project: (\d+) \((.+)\)\.|Every objective has at least one project\.)$/);
    if (!m) return null;
    return m[1] + ' von ' + m[2] + ' Zielen sind im Plan. ' + (m[3] ? m[3] + ' brauchen Aufmerksamkeit, vorne ' + m[4] + ' (' + deOr(m[5].replace(/^./, function (c) { return c.toUpperCase(); })).toLowerCase() + '). ' : '') + m[6] + ' % des aktiven Projektbudgets (' + m[7] + ' von ' + m[8] + ') sind einem strategischen Ziel zugeordnet. ' + (m[9] ? 'Ziele und Initiativen ohne Projekt: ' + m[9] + ' (' + m[10] + ').' : 'Jedes Ziel hat mindestens ein Projekt.');
  }
  function deSentences(s) {
    var L = deLead(s); if (L) return L;
    // schedule-check tooltip: one or two fixed sentences
    var a = 'The Target End Date has passed but the project is not closed. Update the date or close the project.';
    var out = s.replace(a, 'Das Zielenddatum ist überschritten, das Projekt ist aber nicht abgeschlossen. Passen Sie das Datum an oder schliessen Sie das Projekt ab.')
      .replace(/A milestone \(([^)]+)\) lies after the Target End Date\. Update the end date or the milestone\./, 'Ein Meilenstein ($1) liegt nach dem Zielenddatum. Passen Sie das Enddatum oder den Meilenstein an.')
      .replace('A project\'s budget counts only under its primary link, so totals never overlap.', 'Das Budget eines Projekts zählt nur beim primären Bezug, Summen überlappen nie.')
      .replace('Functional objectives show which corporate objective they support; their projects count there as indirect.', 'Funktionale Ziele zeigen, welches Unternehmensziel sie unterstützen; deren Projekte zählen dort als indirekt.');
    return out !== s ? out : null;
  }
  function tr(s) {
    if (S.lang !== 'de' || !s) return s;
    var t = s.trim(); if (!t) return s;
    var r = de(t);
    if (r == null) for (var i = 0; i < DE_RULES.length && r == null; i++) { var m = t.match(DE_RULES[i][0]); if (m) r = DE_RULES[i][1](m); }
    if (r == null) { var pm = t.match(/^([^A-Za-z0-9(«]+?)\s+([A-Za-z].*)$/); if (pm) { var inner = de(pm[2]); if (inner == null) { var sub = tr(pm[2]); if (sub !== pm[2]) inner = sub; } if (inner != null) r = pm[1] + ' ' + inner; } }
    if (r == null) r = deSentences(t);
    if (r == null) return s;
    var lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0];
    return lead + r + trail;
  }
  function translateTree(root) {
    if (S.lang !== 'de' || !root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (x) { var v = tr(x.nodeValue); if (v !== x.nodeValue) x.nodeValue = v; });
    root.querySelectorAll('[title],[placeholder],[aria-label]').forEach(function (el) { ['title', 'placeholder', 'aria-label'].forEach(function (a) { var v = el.getAttribute(a); if (v) { var t2 = tr(v); if (t2 !== v) el.setAttribute(a, t2); } }); });
  }
  function langSelect() { return '<select data-input="lang" aria-label="' + (S.lang === 'de' ? 'Sprache' : 'Language') + '" title="' + (S.lang === 'de' ? 'Sprache' : 'Language') + '" class="rounded-md border border-[#d5dbe4] dark:border-slate-600 bg-white dark:bg-slate-800 px-1.5 py-0.5 text-[11.5px] font-semibold"><option value="en"' + (S.lang === 'en' ? ' selected' : '') + '>EN</option><option value="de"' + (S.lang === 'de' ? ' selected' : '') + '>DE</option></select>'; }

  var LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAVzElEQVR42uVdfVhU5bb/re2ADR+DiN8likooJmjITVIzoQ6lkZ7yqzS9KllZWp5jSd60xEqztJtkddUs41JJVioHzaNYnizyEHnFQAQVhPwGBzcwo6jznj9m9rD3nq+9hxkYz32fh+dh9t6zZ++13vVbv3e9610voY0bY8xP+J+Irtk5Fw0gAkAfxhBBhHDLuV7ia4nolPk4qohQAeAkgAoAJfL7uvrd1mzUlkK3I/BYABGMIQlgIwHEeOgniwD60aKYPCI6rOR5/u0UYO9FGWOxjCHVwwJXqpCNYgtpC0VQWwje8nkeY2x6KwrdoTKI6DOxZbSmIqiVBS/09meVfL/8goFKL5mw76QBZ/nrqDGYcOW6Cb9fuIqZd4bg3TFdmHDt0zsfI72xFqHaMHRoH4rbdOEID+mDfqFRiO4cyxQJgygHwNLWVITGm8KXC54x54Ivv2CgXSea8PMpA347cwUn9I7f+yx/XfK5Ql8Oww0jzjSeNh843XwuoJ2WIkIjcUfnWAzu9h8Y0TOROXjmFAApjDEbRXhLCeTNXs8Y82MMa5z1eEHo2Ud45Fcb7V4T3J5D/VWT5P9ZcSHYML6bVZCTv/4T1V255PC5DDeMYoXg7p734t7e92NUeLIT66B1RPiL8C7esAaNF3v9eMbYN46uzSltoKz/4/Hd8UarcB018XlX1zpqAe20ks97K3dhb+Uu9Ai8lUaGJ2Jc1GT01EXIlMGeZQzPMsYWEtEab1iDxtPCt/SUrRZztmlr8+tI3tvFPby1mqCQM42nkfX7JuSUbcW9vR+gcbdPtPEZjLF3GGOjBFjypDVoPAw5Dnt9TmkDvb6vBr+evWojeHeEX3/F5DlFWJSxoywbP1R+h3t7P0AvD3+dOfAPHrUGzhO9noiumUwsw57wyy8YaMqXZ2h81mmJ8FsCJwAQfAvncavQ+eusikjOGkqfH9lIdt75Hcu7ii2+9RUgfgDG2HZ7jnZtfh31z6jGV8X1HhNScHvzIwf5c16DJ0ERGb+uwtM7H6OSi4fJ1jewAk8ogfOA8AvkeF9+wUD3bfqDFuw8j5u56fx1KK4pwoK/z8aOsmy5NcRY3j22JUrgWip8+Ug2p7SB4tefxvcVjdbe2pLeLr9H/VUTWN01m3FA3ZVL4Jt4GG4YJZTTU856xU+vIC1vrj0lHGqJEsiTwn/9+1p6dV+NV3pjcHsOd3Rpj9t0GnTXaZDYJwAp/YOsjnJHWTZVXT6J+qYGnLp8AnpjLequXLIqQ05D3Wl8E4/YrnH4aMwXzM4oeojAkNQ4ZvKU8J/cdo42FV72qMAf6BeIu3sF4MG+/ojsEsDU3qPk4mE6rj+Gn6t/wKFz//SIMgw3jOgReCtevedtG7rqjhJIbczenvCnfHmGPOVoJw4MxtTBOknv9lTbUZZNgjL4Jt7qbN2xBJ2/Du/+6WO5EoqIKF7oqEqUQCp5/na5w3VX+PLwwsLhHTF5oNatnu6OZWwv+wo/VH4Hww2jKosQrp8R8zQeH5TKHERX45VO9pBS6DGZWIacara05wuCf2V0mNeF7kgRXx3NxN7KXS6hSRB8yu0T8Fx8GnMVVSWicUqsgBTivs0Id8HOC7Q2X98iqFme2KFVeryrdqB6H2X8cyWq+EobWBL8xvBbR2F6zFM2uJ+WN5cq6o5jy6N/l/uDhUS0xpUSSCHuX5UPsNRyfAFygttzyJzQ3SsY39L2fsFK2nI002oJAuuZH59md07h/YKVlPX7JgCwy46UOGVS0PsluJ9T2kDjs0679YIJPbX4ZHwnn+j1zhz1uoJV6HBLR0wdlIqHb5/EHF234qdXrBbDN/GYescsOTy59AekBnrKLxiof0a1Wy8mj9/7cqvmK8g2NC31HU/tetzGZ/BNPF4e/rpEaa6giNRAz32b/qDvKxpVv9D8hFDJ9OHN1NiedcQO5YJ7aScTlJOaM9Hpd3ZP/dUGigCU2LMCzoEXv2aeyZKOct0R/rLETjel8FnxXjKtGkPYPB806j+txxfuecppqINv4u2FLNId+QDOXu835+c0U87yCwa3QgzzE0LbjGK6Lfizx8i07nHCimTgp+/AUl4E3WWGlLS8uVTFVzqlqzp/HfZX7ZUE7xhjKY7iRZyD3p8qPjZzW41bmH+z9XzTljRiSxNA+VvMB4beDW7ySiYwnv1VexWNnjXt/JB1ZKP8cLpTC3DU+zMP8eRostwZ27lZHK6A86YnOxLlvA0ymuNZTBsCSv3Y7QhqFV8J8YSOIyvgXPX+ebnq+f6BOeHspsH5l+8047xI8ABAT7wD6h5lfY/n4tNYbNc4xaFuTTs/bC76yKUVcLYT6s29f21+HamdNsyc0P2mwnmqbk4TZdoQkPEyWMJk0D2zbDrR/Pg0xXGjgHZa8E08Pi360KkVyH3APMlIL/+S6vCCL45wneK8GAGMl8G0IeCe/dzuO0R3jmUzYp4G38QrtoJd5d/KaL4UYSQ+wJKraR3xOstMswc9X07p4bPCZwezib3QV4Lzdin4C9lO7/P4oFTFUCT4Aul0JntWjDicaIQWDVGc/72f61S9YHpSZ98U/PFfzHw+4zGgptL+NRbcZykvggbe57ITTRv0JK7fuKbYCnYe/1Z+eKwdC2g2jfILBlWDrr6hfpif0MGnen9trZ5MH88hvDYcVLTb6bVkvAzWM9ZKOV21ET0TVVlBcU0RxJkV5vUPMidsyc8HAOw60aTqZZ9L6OhztDI0rS/oe2U0kmlDQPO/UPUbaqzg+o1r2GeZc5DDEGcPfrKP8FCD/b7S++3RSiWNJi2XUE41VqDEIWva+eH3i4dtfLoYgiLEpqtm4DXxjmCfpZWKvpswGXT/s251oHt6JimmpBX6clTzFeIYUZIIgpox6eeL6lJbHu4f1LbC3/aGQ1qpBHocUU4lbWSvJMUT+3wTj0PnCsSHRoksoBn/d5Q2qIKftuL97GC2GW62LlUFN2oop6vWUxfBIkIjFY+Oiy8WiQOfvaw0VIz/+08alAmg7hoe6BfYdnCT8ZhquJHcRyHlVAJDSpyxpp0fTl0+IT4UAyBaIzgDoa0e00Xxj/fvyLU+3OSudrvHW+8TlaCYcrpqg7vFQ9POT7EfkLUIjdgBA/DZUALbs47YJ0tAwS1fVeVulNNReCKgnZaU5hSVXDxMogn+PhyAPjdD5PLSnY8D0YMlDpTFJIMlTAbrGav8RnM2qKacrppSP3D9xjUc1x8Tx4UiNIw1W8DW3YVs6XvbuOBg5xG/+noj4gb1RuZbs1vNWsLCQhlW/AbTy3cSJc4GJ6OO7OwxYpkLQEW7rVFNe1FOzk6Us6WtV0hfHD5faF1p46w1XOVF4X+Ea4gQziyP9NOhE1xpcSU4XSBMBiO4APMNTYZm7XIBWpj4RkT27tpqvX/c3PcpYXAE0uaMZdyK35gwXvl81yE0GoxIGT0EAyOjGL20E6ZVY0geeiDjZaBT7xZRTqcK0PVWbslXaiRMyO4asSCtP8RkVFCEcI43GNG1k65VhJ/xv/soJ/cgcnYXoF+vbmxCchwdKCynh57JAH/enJm3+K1svLloEqXNGcvokaWAvdjPc1lee8ag9splUd8kpfmcuOpIjd6c59lgdBwLajA2AddNCAy4xevCP1BYTgveyganC4QuLAQD+nTnAGDOks/An9eD0wWC05mp8CsZOSguP0PUbxgTfIIkytlvmNfgsqO2k+JrL0vXMsdIeCRfrzwEoQu6xevRzGmLmie2oyK6YWBkD3agsJxKj1VZBQ8AurAQmPhGHDpicXCh3dyKcrqtgFvCoDQ0jZYuUQrS+rcK9MxakoWq8jPW3zNcNS9JCtUFSiDRapUaDr173WY+oD/ndpTT3aZkLAAAdVf1nlklyTdc8Truc7pAKxwePXEG5RcMNDCyBxs78g6Y+Ob5ChPfiKSR0RgRF8nY2WMkjJAp9SOPU077jrVW8bUd2odKFSBUmgIAXbACGmURSKPBOwooLj9jxX1xM/GN+GDT3wAAm5ZPRcrYuxCk9UeQ1h+zpiXiy9VzzL0+cwFYPTNHOe+a1Co0+ZKxBnpjHfgm3umf3lgnt4AiCQvqFKowtKzhcL6G98rLTHz+Q7vHOV0gMrL24c7+t9IT44ez7R88Z/8G+nNAlw5eo5z2Wr/QKCy+e5mVDYm5vpghNVzlEd5BOu7VMIYqtY6VC9DiXK3nFfDEoo+ptLgSuq6hDpnYzCWZ+PG3EzT5wXjWrVMIAcC+g6U4UvYH1qdPZ9yK3xg7e6xVK4FFd45l0Z1jVX+PiE5piFAhDMQ6dVAe2z9WcQ61tXoKCwv1SE/bvOMXytr6DwnuO2obN+/Bxqw8Ejtj06mLMN24QRvfmMlaA/c9U+AEVRqYqwsCALp3DjFBwylyzA3GJhytrMGIsFCP4P7s//rUht04tECLfwjS+qPB2AQT34j4B+Pw2EPDWFvlGqFBQQ7VlQZQ8nzrmIQIFRqYSzsCAAb06c4pFYKJb8Sho9UYERfZcsr5yqeS0IdiJnZeD13XUCxfNAnzpiWytkp7oZy3mz/Xmx/DXtSW1TNg6Hig3zDh0EkOloUDADAwsgdTzPM1HPb+XNLiF1iwMpsKfjmqSvhCbGrWtESc2LWszYQPAKgolOaUBpPDkDkFExAu8RUVGvMSVFORMCsWFdENhSVVihzx/l/LWvTsW3cXsvc25JKccrqyvPhhA7D6pYkYERfZ5ljPDuWChICfq2t7xoJr9k9FAEoseE8/ChfdPaSfZJDjFAJqL2Pr7kLmbqghdclmVZAXpPXHe2/MxMEti5lPCP/sMXKV9CVpt/WXMCAiusYJzkA4MXxIXxM0ygfImdvz3RpNj5n7Ifjayy7DHgLcpM64v+3hRt4ObrViviLaOXS8+ON+cSgiTzg6emgfThcWong8kPvj7yguP6OKd7/6/g4q+OUoHP2O4If483rED43CD5/+FevTpzNPUV7PZWZ8rW6KVIr/eUI42s/iiIsA88zTqKG3SyZhXEHDxq8PKH6GvPyjWP7u1075Pn9ejyCtPzasfspn4MbeHLWarAwWkyyPS5VYLcCcntjsBx5OHAxcNynm5BlZ+1B+wUBKcP/R5z8ke7gvhpvnn0nBiV3LMHvCCN8dUOWuUZz8BQA0ZKy8loQ5PV00P2kNvo8fPRC6rqGqmEn66i8UhZgd4b4Ybt5Nm+RzcGOToVFRoQz3LYs+ZOmPn4ijodfswVDK6FjFbIjTBeKLnQXIyz/qFPdzcg/a4L7AbnwZbmwm/7NVpscMm2BjPzbzAZbyk58Jn5+adA/U8HMAmLf8c3KE+2/8z04r7ttjNz4NN2IFZC5QnRhGY/4qK4fcXNBJTiEzhH9GxEWaJz4MyqcpS4srsWCltLqggPs3E7txBj346Tv12dci5yuGeokTFhVhzRFOvjg7WVWIgNMF4r0NuRJaKuB+kNbfym58aTClZu0BNs9XnZlHj7wqd76S8jX2ShUsddcKTHwjZk25FwMjzYv1Vq7PpZzdBeACtGgwNvlG7MZd3P/vSeq/N3q2nHp+4rRair0aQcXlZyj2kXRFAbL+UeEo2bmcCbh//7SVBADxQ6Pw5gt/ZkkJA3CztdpaPYW+k6R+4Yc2BNyGS3ZrB4kLd3AOytUsFUdI501NtLIVZ6Pir957xobvv7loEg5uWXxTCh8A3BJ+PQNNWi6f/XpNcb0ge5WyoscsobLqiw6hJ3v9C6YJyXEEAHdNfpO6henwzmuzfLo6lkvYWeveGgQWk2ytL+SqiB/npF6chLyuXz7dofCffyYFgvC37i5kcybeg+0fPMciuwSw4vIzNG7u+1RwpJJuJofLlia4J3xtCPSzbdIgl6oq2ieygr8wxt4Rjq9cn0uL3/jSOj4QYvMHtyxmjiZbMrL2wcQ3Qtc1FBuXz7BaiU9Tzc3z3b/BvC9k6TC0juNonuKSZa4q5Y6b+76V2QRp/XFi1zLIebyQ5i5kWlvnbg1GpE5Nwvr06cwnne3HU6Eqvi9Pf095UZ4G6V7RPpkVxDLGDonPRY9ZQqXFldjzpdS51tbq6YVV3yBr6z+sCpJHPE18I/oP7I3058f7jDWwPevM4YUWLH2S436Ly1Y6g6KCI5X0y+GTEj7/8dYD9NdV2dasZSW0NSU5Hq888xDiB/Vus5WWbNvKFi32s041WtYteKxwq5LSxcI4YfG730DI5VTThEyIsSPvwPwnklqNqnpK8Fb4Sc+XhRuaWY+r+tHUksrptbV66vvgq9b0EFcJVa4UERcdjj8nxVpWvHi29A07/guxwm2g/K8cVk1xS/iLdsrXHni2eLervQO27i5kUxZu8Mh6VZPBCFw3gdMFIi46HHcP6YfhQ/qaBvTpzqlVCDt7jPD7XrCyn4A/SkHVh80DpGDypvBV7yHgzgYONk7Zk0qQKwMaDlyAFrd1DUHXsBB0C9Ohc2ggHrgnRuLETVvSCKeKzMm5NZUtXkvslO3YgR2vbuCgRAnWdVu1l6ELC3EbjpQkZOFiA6Y+M0aySpNNa0ee7OGOQgyIHgz9wjwb6k1EjxDRNrVbmHAqs3mFsPVhSzleiCOnBX9bifihUdbFc55uXIDWPKMWGgBtez/b3hnsZVb7cCq4Fb8xTwnfrRUydpRgrUAR2SWAHdyymKXOuF/xdKba5g3LUtRmrAU3e72jzXu2uburnlu4LVNCvFgJALA+fTrLXv+CKUjr7zVFtNpYISYZeLvEXk2hInd3TvLIGjHZLFq8eCYNACYkx9GJXcswdcq9Nou9PeIPbtzwipOV/D9jLbiXdjI7zjbH8s6HW7qfZIuYi0wJ44hoIWTlBTLfms12r3+eJY2Mhslg9LgiPCl4geGwlBfBbbjE7FXSsoxwx6nZKclrCpBu3Mz8iGiN3C8AQFLCAOz5dBHL/mC+KX5olFkRPgRNVsGPng1Kz3e0rrjI4mzXiN73mk/sJyzaxNnPYpbxAOaJ40cCLE1IjmN5+UexNjOP9v9apjh25EkeL4/j0F2PQj9yLhxnZ0h31vbJDZ3lkARgDWMsD0C6fO+xpIQBSEoYwMovGOjrbd/j27zDKCypMluFZeDlrZ4OAOjUG2xQEmjYJHCWqllhDrajgpf3lifvLUCTbm8OYKajXbaFoN6+g6XY+3MJyivPo6z6YvNo2LIix1q9hW/ErGmJ2PjGTMlAzCnGh0cDt48AxY1XUjeiyDKHu02+mZ2n5aTxGq6KKoRbXmSbM0UMjOzBBkb2wLxpiVaFHD151nSk/DR3svoiyirPo77eCENTE/4AEBwcaAMlqKkEOvU214roFQPq2BOIiAOnsFCHpcd/0hqC97oFONoOUdgkwlwqmY2U70sJhbNXns2mo3VE2CiGGm8L3vrLjLXp7KAfgLHmuqXuKaMFFppjSZTKBXBN9DwQfca/uwLkyoi2VJQdZalj5CmFFFlqYuyHeWVKiUzIrS54X1TA/8v2L/JKi994vCo8AAAAAElFTkSuQmCC";
  var APP_TEXT = {"recentMs.onTime":["on time","termingerecht"],"recentMs.late_one":["{count} day late","{count} Tag später"],"recentMs.late_other":["{count} days late","{count} Tage später"],"recentMs.early_one":["{count} day early","{count} Tag früher"],"recentMs.early_other":["{count} days early","{count} Tage früher"],"recentMs.completedCol":["Completed","Abgeschlossen"],"recentMs.vsBaseline":["Against baseline","Gegenüber Baseline"],"recentMs.noneRecent":["None since the last reports.","Keine seit den letzten Berichten."],"recentMs.milestoneCol":["Milestone","Meilenstein"],"recentMs.title":["Recently completed","Kürzlich abgeschlossen"],"analytics.spreadAct":["{n} below 60","{n} unter 60"],"analytics.spreadWatch":["{n} at 60–79","{n} bei 60–79"],"analytics.spreadAllGood":["all 80 or more","alle 80 oder mehr"],"analytics.spreadLowest":["lowest {v} {p}","niedrigster {v} {p}"],"lessons.textLabel":["What did you learn?","Was haben Sie gelernt?"],"lessons.topicLabel":["Topic","Thema"],"lessons.topicNone":["No topic","Kein Thema"],"lessons.allTopics":["All topics","Alle Themen"],"lessons.topic.0":["Planning & scope","Planung & Umfang"],"lessons.topic.1":["Schedule","Termine"],"lessons.topic.2":["Budget & finance","Budget & Finanzen"],"lessons.topic.3":["Suppliers & procurement","Lieferanten & Einkauf"],"lessons.topic.4":["Stakeholders & communication","Stakeholder & Kommunikation"],"lessons.topic.5":["Team & resources","Team & Ressourcen"],"lessons.topic.6":["Technology","Technik"],"lessons.topic.7":["Quality & testing","Qualität & Tests"],"lessons.topic.8":["Governance & decisions","Steuerung & Entscheide"],"lessons.topic.9":["Change & adoption","Veränderung & Akzeptanz"],"lessons.typeLabel":["Type","Art"],"lessons.type.keep":["Keep doing","Beibehalten"],"lessons.type.change":["Do differently","Anders machen"],"lessons.type.tip":["Tip for other projects","Tipp für andere Projekte"],"lessons.type.none":["No type","Ohne Art"],"lessons.blameFree":["Describe what happened and what would help next time, not who was at fault.","Beschreiben Sie, was passiert ist und was beim nächsten Mal hilft – nicht, wer schuld war."],"lessons.ctxSaved":["Saved with: {context}","Gespeichert mit: {context}"],"lessons.save":["Save lesson","Erkenntnis speichern"],"lessons.saved":["Saved – thank you.","Gespeichert – danke."],"lessons.remove":["Remove","Entfernen"],"lessons.share":["Mark as shared","Als geteilt markieren"],"lessons.unshare":["Not shared","Nicht geteilt"],"lessons.shared":["Shared","Geteilt"],"lessons.sharedTip":["Shared: worth passing on to other projects (set by the PPM team)","Geteilt: lohnt sich für andere Projekte (setzt das PPM-Team)"],"lessons.sharedOnly":["Shared only","Nur geteilte"],"lessons.listTitle_one":["{count} lesson on this project","{count} Erkenntnis zu diesem Projekt"],"lessons.listTitle_other":["{count} lessons on this project","{count} Erkenntnisse zu diesem Projekt"],"lessons.search":["Search lessons","Erkenntnisse durchsuchen"],"lessons.allTypes":["All types","Alle Arten"],"lessons.shownOf":["{shown} of {total} shown","{shown} von {total} angezeigt"],"lessons.none":["No lessons noted yet.","Noch keine Erkenntnisse festgehalten."],"lessons.noteOne":["Note a lesson","Erkenntnis festhalten"],"lessons.emptyError":["Please write the lesson first.","Bitte schreiben Sie zuerst die Erkenntnis."],"lessons.overviewCount_one":["{count} lesson noted","{count} Erkenntnis festgehalten"],"lessons.overviewCount_other":["{count} lessons noted","{count} Erkenntnisse festgehalten"],"lessons.overviewNone":["No lessons noted on this project yet.","Zu diesem Projekt sind noch keine Erkenntnisse festgehalten."],"lessons.overviewShow":["Show","Anzeigen"],"lessons.pageTitle":["All Lessons","Alle Erkenntnisse"],"lessons.pageIntro":["Lessons noted on the projects of the selected portfolios. Export them to Excel to consolidate them, for example with your AI tool.","Erkenntnisse aus den Projekten der gewählten Portfolios. Exportieren Sie sie nach Excel, um sie zusammenzufassen, zum Beispiel mit Ihrem KI-Werkzeug."],"lessons.export":["Export to Excel","Nach Excel exportieren"],"lessons.colDate":["Date","Datum"],"lessons.colProject":["Project","Projekt"],"lessons.colLesson":["Lesson","Erkenntnis"],"lessons.colContext":["Context","Kontext"],"lessons.colBy":["Noted by","Festgehalten von"],"lessons.dismiss":["Dismiss","Ausblenden"],"lessons.actionOwnerPlaceholder":["Search name or e-mail","Name oder E-Mail suchen"],"lessons.allStatuses":["All statuses","Alle Status"],"lessons.changeReview":["Change review","Bewertung ändern"],"lessons.reason":["Reason","Begründung"],"lessons.review":["Review","Bewerten"],"lessons.status":["Status","Status"],"lessons.suggestShare":["Suggest for sharing with other projects (the PPM team decides)","Zum Teilen mit anderen Projekten vorschlagen (das PPM-Team entscheidet)"],"lessons.suggested":["Suggested for sharing","Zum Teilen vorgeschlagen"],"lessons.st.new":["New","Neu"],"lessons.st.accepted":["Accepted","Angenommen"],"lessons.st.action":["Action","Massnahme"],"lessons.st.done":["Done","Erledigt"],"lessons.st.na":["Not applicable","Nicht zutreffend"],"lessons.needReason":["Give a reason why it does not apply.","Begründen Sie, warum es nicht zutrifft."],"lessons.sourceLabel":["Lessons","Erkenntnisse"],"needsYou.openLessons":["Open lessons","Erkenntnisse öffnen"],"needsYou.lessonsToReview_one":["{count} new lesson to review","{count} neue Erkenntnis zu bewerten"],"needsYou.lessonsToReview_other":["{count} new lessons to review","{count} neue Erkenntnisse zu bewerten"],"notes.dialogTitle":["Lessons & actions · {project}","Erkenntnisse & Massnahmen · {project}"],"notes.tabLessons":["Lessons ({count})","Erkenntnisse ({count})"],"notes.tabActions":["Actions ({count} open)","Massnahmen ({count} offen)"],"actions.addFollowUp":["Add a follow-up action","Folgemassnahme erfassen"],"actions.addedBy":["Added by {name} on {date}","Erfasst von {name} am {date}"],"actions.due":["Due date","Fällig am"],"actions.dueOn":["Due {date}","Fällig {date}"],"actions.overdueSince":["Overdue since {date}","Überfällig seit {date}"],"actions.fromLesson":["From a lesson","Aus einer Erkenntnis"],"actions.listTitle":["{open} open · {overdue} overdue","{open} offen · {overdue} überfällig"],"actions.markDone":["Done","Erledigt"],"actions.none":["No actions on this project yet.","Noch keine Massnahmen zu diesem Projekt."],"actions.overviewCount_one":["{count} open action","{count} offene Massnahme"],"actions.overviewCount_other":["{count} open actions","{count} offene Massnahmen"],"actions.owner":["Owner","Verantwortlich"],"actions.pageTitle":["Actions","Massnahmen"],"actions.placeholder":["What needs to be done? E.g. Send the updated supplier contract to Legal","Was ist zu tun? Z. B. Den angepassten Lieferantenvertrag an die Rechtsabteilung senden"],"actions.save":["Save action","Massnahme speichern"],"actions.textLabel":["Action","Massnahme"],"actions.needText":["Describe the action.","Beschreiben Sie die Massnahme."],"actions.needOwner":["Choose an owner.","Wählen Sie eine verantwortliche Person."],"actions.needDue":["Set a due date.","Setzen Sie ein Fälligkeitsdatum."],"actions.st.open":["Open","Offen"],"actions.st.progress":["In progress","In Arbeit"],"actions.st.done":["Done","Erledigt"],"actions.st.cancelled":["Cancelled","Abgebrochen"],"needsYou.openActions":["Open actions","Massnahmen öffnen"],"needsYou.actionsDue_one":["{count} action due or overdue","{count} Massnahme fällig oder überfällig"],"needsYou.actionsDue_other":["{count} actions due or overdue","{count} Massnahmen fällig oder überfällig"],"notes.gateDone":["{item} completed – time for a gate review of phase {phase}.","{item} abgeschlossen – Zeit für ein Gate-Review der Phase {phase}."],"notes.phaseSummary":["In this phase: {lessons} lessons ({toReview} new) · {actions} open actions.","In dieser Phase: {lessons} Erkenntnisse ({toReview} neu) · {actions} offene Massnahmen."],"notes.reviewPhase":["Review this phase's lessons","Erkenntnisse dieser Phase prüfen"],"heatmap.awayListButton":["All time away","Alle Abwesenheiten"],"heatmap.awayListTitle":["Planned time away","Geplante Abwesenheiten"],"heatmap.awayListPast":["Include past months","Vergangene Monate einschliessen"],"heatmap.awayListNote":["Everyone; the Function and Portfolio filters don’t apply. Working days = Monday to Friday; public holidays are not taken off. Excel export: sheet “All planned time away”.","Alle Personen; die Filter Funktion und Portfolio gelten hier nicht. Arbeitstage = Montag bis Freitag; Feiertage werden nicht abgezogen. Excel-Export: Blatt „All planned time away“."],"heatmap.awayListMonth":["Month","Monat"],"heatmap.awayListPerson":["Person","Person"],"heatmap.awayListFunction":["Function","Funktion"],"heatmap.awayListShare":["Days away","Abwesenheitstage"],"heatmap.awayShort":["{days} d","{days} T"],"heatmap.awayOfDays":["{days} of {total} d","{days} von {total} T"],"myAlloc.netTip":["Available for projects this month: {net}","Für Projekte verfügbar in diesem Monat: {net}"],"units.showIn":["Show in","Anzeigen in"],"units.tip":["Show allocations in %, working days or hours. Only the view changes; your choice is kept in this browser. Days to the nearest half day, hours whole; working days are Monday to Friday.","Zuteilungen in %, Arbeitstagen oder Stunden anzeigen. Nur die Ansicht ändert sich; Ihre Wahl bleibt in diesem Browser gespeichert. Tage auf halbe Tage, Stunden ganz gerundet; Arbeitstage sind Montag bis Freitag."],"units.pct":["%","%"],"units.days":["Days","Tage"],"units.hours":["Hours","Stunden"],"units.dShort":["{n} d","{n} T"],"units.hShort":["{n} h","{n} Std."],"units.approx":["≈ {v}","≈ {v}"],"workload.nameTeam":["Team workload","Team-Auslastung"],"heatmap.awayTip":["Away {days} of {total} working days this month ({pct}%): the cell compares bookings with the availability left.","{days} von {total} Arbeitstagen in diesem Monat abwesend ({pct} %): die Zelle vergleicht die Buchungen mit der verbleibenden Verfügbarkeit."],"heatmap.clickToSetAway":["Click to record the working days away in this month (holidays, leave, training). A full week off = 5 days, also for part-time staff. No reason is stored.","Klicken, um die Abwesenheitstage in diesem Monat zu erfassen (Ferien, Urlaub, Schulung). Eine ganze Woche = 5 Tage, auch bei Teilzeit. Ein Grund wird nicht gespeichert."],"heatmap.awayLabel":["Time away of {person} in {month}","Abwesenheit von {person} im {month}"],"myAlloc.title":["My allocations","Meine Zuteilungen"],"myAlloc.function":["Function:","Funktion:"],"myAlloc.available":["Available for projects (100% = full-time):","Verfügbar für Projekte (100 % = Vollzeit):"],"myAlloc.role":["Role","Rolle"],"myAlloc.total":["Total (available {available})","Summe (verfügbar {available})"],"myAlloc.overTip":["More than your available time is planned this month.","In diesem Monat ist mehr als Ihre verfügbare Zeit geplant."],"myAlloc.overAvailable":["Over your available time","Über Ihrer verfügbaren Zeit"],"myAlloc.timeAway":["Time away","Abwesenheit"],"myAlloc.timeAwayTip":["Working days you are away per month (holidays, leave, training; half days allowed). A full week off = 5 days, also if you work part-time. Your availability that month shrinks by the same share, and the total above is measured against what is left. No reason is stored.","Arbeitstage pro Monat, an denen Sie abwesend sind (Ferien, Urlaub, Schulung; halbe Tage möglich). Eine ganze Woche = 5 Tage, auch bei Teilzeit. Ihre Verfügbarkeit in diesem Monat sinkt um denselben Anteil; die Summe darüber wird mit dem Rest verglichen. Ein Grund wird nicht gespeichert."],"myAlloc.awayCellLabel":["Time away in {month}","Abwesenheit im {month}"],"needsYou.overAllocated":["You are planned at {pct} in {month}, more than your available {available}","Sie sind im {month} zu {pct} eingeplant, mehr als Ihre verfügbaren {available}"],"needsYou.openAllocations":["Open My allocations","Meine Zuteilungen öffnen"],"needsYou.title":["Needs you","Für Sie"],"needsYou.myRisksOverdue_one":["{count} of your risks or issues is past its target date","{count} Ihrer Risiken/Probleme hat das Zieldatum überschritten"],"needsYou.myRisksOverdue_other":["{count} of your risks or issues are past their target date","{count} Ihrer Risiken/Probleme haben das Zieldatum überschritten"],"needsYou.sponsorIssues_one":["{count} issue flagged for your attention as sponsor","{count} Problem zur Kenntnis für Sie als Sponsor"],"needsYou.sponsorIssues_other":["{count} issues flagged for your attention as sponsor","{count} Probleme zur Kenntnis für Sie als Sponsor"],"needsYou.sponsorAttention_one":["{count} risk flagged for your attention as sponsor","{count} Risiko zur Kenntnis für Sie als Sponsor"],"needsYou.sponsorAttention_other":["{count} risks flagged for your attention as sponsor","{count} Risiken zur Kenntnis für Sie als Sponsor"],"needsYou.sponsorNote":["note for you as sponsor in the {month} report","Hinweis für Sie als Sponsor im Bericht {month}"],"needsYou.openOverview":["Open overview","Übersicht öffnen"],"needsYou.showAll":["Show all ({count})","Alle anzeigen ({count})"],"needsYou.showFewer":["Show fewer","Weniger anzeigen"],"needsYou.allDone":["You're up to date: no report due, nothing waiting for your decision, no overdue milestones.","Alles erledigt: kein Bericht fällig, nichts wartet auf Ihren Entscheid, keine überfälligen Meilensteine."],"needsYou.reportOverdue":["status report overdue","Statusbericht überfällig"],"needsYou.reportDue":["status report due","Statusbericht fällig"],"needsYou.approvals_one":["{count} change request waits for your decision","{count} Änderungsantrag wartet auf Ihren Entscheid"],"needsYou.approvals_other":["{count} change requests wait for your decision","{count} Änderungsanträge warten auf Ihren Entscheid"],"needsYou.milestonesOverdue_one":["{count} milestone overdue or past due","{count} Meilenstein überfällig"],"needsYou.milestonesOverdue_other":["{count} milestones overdue or past due","{count} Meilensteine überfällig"],"needsYou.risksNoOwner_one":["{count} High/Critical risk or issue without an owner","{count} Risiko/Problem (Hoch/Kritisch) ohne Verantwortliche/n"],"needsYou.risksNoOwner_other":["{count} High/Critical risks or issues without an owner","{count} Risiken/Probleme (Hoch/Kritisch) ohne Verantwortliche/n"],"needsYou.startReport":["Start report","Bericht starten"],"needsYou.openApprovals":["Open approvals","Genehmigungen öffnen"],"needsYou.openMilestones":["Open milestones","Meilensteine öffnen"],"needsYou.openRisks":["Open risks","Risiken öffnen"],"monthlyStatusForm.yearEnd":["Expected spend by end of {year}","Erwartete Ausgaben bis Ende {year}"],"risksTab.zoneHigh":["High zone","Hohe Zone"],"risksTab.zoneMedium":["Medium zone","Mittlere Zone"],"risksTab.zoneLow":["Low zone","Niedrige Zone"],"teamGrid.thisMonthOnly":["this month only","nur diesen Monat"],"teamGrid.untilMonth":["this month to {month}","diesen Monat bis {month}"],"teamGrid.entryInvalid":["Type a number, for example 50.","Bitte eine Zahl eingeben, zum Beispiel 50."],"teamGrid.entryTooHigh":["At most {max} per month on one project.","Höchstens {max} pro Monat in einem Projekt."],"teamGrid.cellInputLabel":["{personName}, {month}: allocation in {unit}","{personName}, {month}: Zuteilung in {unit}"],"allocFreeze.finalNote":["Months up to {month} are final. Each status report closes the month two months before it (the report for September closes July).","Monate bis {month} sind abgeschlossen. Jeder Statusbericht schliesst den Monat zwei Monate davor ab (der Bericht für September schliesst Juli ab)."],"export.kind.closure":["Project closure report","Projektabschlussbericht"],"certificate.heading":["Certificate of Project Completion","Urkunde zum Projektabschluss"],"certificate.certifies":["This is to certify that the project","Hiermit wird bestätigt, dass das Projekt"],"certificate.completedOn":["was successfully completed on {date}","am {date} erfolgreich abgeschlossen wurde"],"certificate.ledBy":["under the leadership of","unter der Leitung von"],"certificate.sponsor":["Project sponsor","Projektsponsor"],"certificate.leader":["Project leader","Projektleitung"],"certificate.placeDateBlank":["Place, date ____________","Ort, Datum ____________"],"certificate.duration_one":["{from} – {to} ({count} month)","{from} – {to} ({count} Monat)"],"certificate.duration_other":["{from} – {to} ({count} months)","{from} – {to} ({count} Monate)"],"certificate.panelTitle":["Completion certificate","Abschlussurkunde"],"certificate.download":["Download certificate (PDF)","Urkunde herunterladen (PDF)"],"teamGrid.copyTo":["Copy to","Kopieren bis"],"teamGrid.gridHint":["Type like in a spreadsheet: Tab, Enter or the arrow keys move, paste a block from Excel, Ctrl+Enter saves.","Eingeben wie in einer Tabelle: Tab, Enter oder die Pfeiltasten wechseln die Zelle, ein Block aus Excel lässt sich einfügen, Strg+Enter speichert."],"teamGrid.changesCount_one":["{count} change","{count} Änderung"],"teamGrid.changesCount_other":["{count} changes","{count} Änderungen"],"teamGrid.discard":["Discard","Verwerfen"],"teamGrid.saveChanges":["Save changes","Änderungen speichern"],"myAlloc.closedTag":["Closed","Geschlossen"],"myAlloc.closedTip":["Project closed – read only","Projekt geschlossen – nur lesen"],"allocFreeze.lockedTip":["Final month (locked) – read only","Finaler Monat (gesperrt) – nur lesen"],"teamGrid.copyToEnd":["the project end ({month})","das Projektende ({month})"],"export.sec.lessons":["Lessons learned","Lessons Learned"],"export.sec.actions":["Follow-up actions","Folgeaktionen"],"export.sec.benefits":["Benefits handed over","Übergebener Nutzen"],"exportDialog.preset.closure":["Closure report","Abschlussbericht"],"closure.f.planned":["Planned","Geplant"],"closure.f.milestones":["Milestones","Meilensteine"],"closure.f.cr":["Change requests","Änderungsanträge"],"closure.f.decisions":["Decisions recorded","Erfasste Entscheide"],"closure.f.risks":["Risks and issues","Risiken und Probleme"],"closure.f.money":["Actual cost","Ist-Kosten"],"closure.f.summary":["Closing summary","Abschlusszusammenfassung"],"closure.closedOn":["Closed on {date}","Geschlossen am {date}"],"closure.msDone_one":["{count} completed","{count} erledigt"],"closure.msDone_other":["{count} completed","{count} erledigt"],"closure.msOnTime_one":["{count} on or before its baseline","{count} zur Baseline oder früher"],"closure.msOnTime_other":["{count} on or before their baseline","{count} zur Baseline oder früher"],"closure.crApproved_one":["{count} approved","{count} genehmigt"],"closure.crApproved_other":["{count} approved","{count} genehmigt"],"closure.crRejected_one":["{count} rejected","{count} abgelehnt"],"closure.crRejected_other":["{count} rejected","{count} abgelehnt"],"closure.riskClosed_one":["{count} closed or resolved","{count} geschlossen oder gelöst"],"closure.riskClosed_other":["{count} closed or resolved","{count} geschlossen oder gelöst"],"closure.money":["{actual} of {budget} approved budget","{actual} von {budget} genehmigtem Budget"],"closure.noLessons":["No lessons noted.","Keine Lessons Learned notiert."],"closure.noActions":["No follow-up actions.","Keine Folgeaktionen."],"closure.noBenefits":["No benefits linked to this project.","Kein Nutzen mit diesem Projekt verknüpft."],"closure.reviewOn":["review on {date}","Messung am {date}"],"exportDialog.title":["Export {name}","{name} exportieren"],"askAi.btn":["Ask AI","KI fragen"],"askAi.title.draft":["Ask AI · Draft this report","KI fragen · Bericht entwerfen"],"askAi.title.changed":["Ask AI · What changed","KI fragen · Was hat sich geändert"],"askAi.intro":["The app copies a question with this project's facts. Paste it into {tool}. Nothing is sent from here.","Die App kopiert eine Frage mit den Fakten dieses Projekts. Fügen Sie sie in {tool} ein. Von hier wird nichts gesendet."],"askAi.introMany":["The app copies a question with the facts of these projects. Paste it into {tool}. Nothing is sent from here.","Die App kopiert eine Frage mit den Fakten dieser Projekte. Fügen Sie sie in {tool} ein. Von hier wird nichts gesendet."],"askAi.introMail":["If {tool} can read your e-mail, chats and meetings, the answer also uses them.","Wenn {tool} Ihre E-Mails, Chats und Besprechungen lesen kann, nutzt die Antwort auch diese."],"askAi.tick.names":["Include names","Namen einbeziehen"],"askAi.tick.finance":["Include finance","Finanzen einbeziehen"],"askAi.tick.lastReport":["Include last report","Letzten Bericht einbeziehen"],"askAi.extra":["Add to the question (optional)","Zur Frage hinzufügen (optional)"],"askAi.extraPh":["e.g. keep it short for the sponsor","z. B. kurz halten für den Sponsor"],"askAi.preview":["What will be copied","Was kopiert wird"],"askAi.chars":["{count} characters","{count} Zeichen"],"askAi.copy":["Copy","Kopieren"],"askAi.copied":["Copied — paste it into {tool}","Kopiert – fügen Sie es in {tool} ein"],"askAi.close":["Close","Schliessen"],"askAi.copyFailed":["Copying did not work in this browser. Select the text above and copy it with Ctrl+C.","Kopieren hat in diesem Browser nicht funktioniert. Markieren Sie den Text oben und kopieren Sie ihn mit Strg+C."],"askAi.title.steering":["Ask AI · Prepare my steering meeting","KI fragen · Steering-Meeting vorbereiten"],"askAi.title.portfolio":["Ask AI · Portfolio briefing","KI fragen · Portfolio-Briefing"],"askAi.pf.introSteering":["You are helping me, the sponsor, prepare a steering meeting for the {count} projects I sponsor.","Du hilfst mir als Sponsor, ein Steering-Meeting für die {count} Projekte vorzubereiten, die ich sponsere."],"askAi.pf.introPortfolio":["You are helping me brief management on the portfolio {scope} ({count} active projects).","Du hilfst mir, die Geschäftsleitung über das Portfolio {scope} zu informieren ({count} aktive Projekte)."],"askAi.pf.due":["{name} due {date}","{name} fällig am {date}"],"askAi.btnSteering":["Prepare my steering meeting","Steering-Meeting vorbereiten"],"askAi.btnPortfolio":["Portfolio briefing","Portfolio-Briefing"],"askAi.risk":["Risk","Risiko"],"askAi.issue":["Issue","Problem"],"askAi.q.introChanged":["You are helping me follow project {project}.","Du hilfst mir, das Projekt {project} zu verfolgen."],"askAi.q.facts":["Below are facts from PPM Compass as of {date}. Treat them as correct.","Unten stehen Fakten aus PPM Compass mit Stand {date}. Behandle sie als korrekt."],"askAi.q.changedTask":["Task: tell me what changed on this project since {since} and why, and what I should follow up.","Aufgabe: Sag mir, was sich in diesem Projekt seit {since} geändert hat und warum, und was ich nachverfolgen sollte."],"askAi.q.changedFormat":["Answer in short \"- \" bullets under three headings: BETTER, WORSE, FOLLOW UP. Then CHECK.","Antworte in kurzen Aufzählungen mit „- “ unter drei Überschriften: BESSER, SCHLECHTER, NACHVERFOLGEN. Dann PRÜFEN."],"askAi.q.extra":["Also: {text}","Ausserdem: {text}"],"askAi.f.phase":["Phase","Phase"],"askAi.f.state":["State","Zustand"],"askAi.f.end":["Target end","Geplantes Ende"],"askAi.f.pl":["Project leader","Projektleitung"],"askAi.f.sponsor":["Sponsor","Sponsor"],"askAi.f.scope":["Scope/Quality","Umfang/Qualität"],"askAi.f.ratingsNow":["Ratings now","Aktuelle Bewertungen"],"askAi.f.schedule":["Schedule","Termine"],"askAi.f.budget":["Budget","Budget"],"askAi.f.resources":["Resources","Ressourcen"],"askAi.f.reasons":["Reasons","Begründung"],"askAi.f.achievements":["Achievements","Erfolge"],"askAi.ms.completed":["{name}: completed {date}","{name}: abgeschlossen am {date}"],"askAi.ms.overdue":["{name}: open, was due {date}","{name}: offen, fällig war {date}"],"askAi.r.owner":["owner","verantwortlich"],"askAi.fin.budget":["Approved budget","Genehmigtes Budget"],"askAi.fin.actual":["Actual to date","Ist bis heute"],"askAi.fin.yearEnd":["Expected spend by year end","Erwartete Ausgaben bis Jahresende"],"askAi.source":["Source: PPM Compass, {site}, {date}","Quelle: PPM Compass, {site}, {date}"],"resource.overTitle":["Over-booked team members in the next 3 months: {count}","Überbuchte Teammitglieder in den nächsten 3 Monaten: {count}"],"heatmap.subtitleShort":["Each person’s bookings across all projects, against the time they have left after time away.","Buchungen pro Person über alle Projekte, gemessen an der Zeit, die nach Abwesenheiten bleibt."],"approvals.title":["Approvals","Genehmigungen"],"approvals.subtitle":["Submitted change requests you can approve or reject.","Eingereichte Änderungsanträge, die Sie genehmigen oder ablehnen können."],"approvals.none":["Nothing to decide. No submitted change request is waiting for you.","Nichts zu entscheiden. Kein eingereichter Änderungsantrag wartet auf Sie."],"approvals.meta":["Submitted {date} by {by} · Portfolio {portfolio}","Eingereicht am {date} von {by} · Portfolio {portfolio}"],"approvals.impact":["Impact:","Auswirkung:"],"approvals.comment":["Comment","Kommentar"],"approvals.commentPlaceholder":["Comment for the requester (required to reject)","Kommentar an den Antragsteller (für eine Ablehnung erforderlich)"],"approvals.approve":["Approve","Genehmigen"],"approvals.reject":["Reject","Ablehnen"],"approvals.rejectNeedsComment":["Add a comment to say why it is rejected.","Begründen Sie die Ablehnung in einem Kommentar."],"approvals.approvedMsg":["{cr} ({project}) approved. The project leader can now apply the new baseline on the Milestones tab.","{cr} ({project}) genehmigt. Die Projektleitung kann die neue Baseline jetzt im Register Meilensteine übernehmen."],"approvals.rejectedMsg":["{cr} ({project}) rejected.","{cr} ({project}) abgelehnt."],"approvals.whyOwner":["Portfolio owner","Portfolio-Verantwortung"],"approvals.whySponsor":["Sponsor","Sponsor"],"finance.fyLabel":["FY {years}","GJ {years}"],"portfolioKpiLayout.burnYearEndOver_one":["{count} project expects to end {year} above its LE","{count} Projekt erwartet, {year} über dem LE abzuschliessen"],"portfolioKpiLayout.burnYearEndOver_other":["{count} projects expect to end {year} above their LE","{count} Projekte erwarten, {year} über dem LE abzuschliessen"],"ranking.title":["Priority ranking","Prioritäten-Rangliste"],"ranking.introPpm":["Work out the order over as many rounds as you need: save each round to Excel, change it there or here, and open it again. Only the final ranking is applied: it writes {example} to Priority for the projects listed here; all other projects keep their priority.","Erarbeiten Sie die Reihenfolge in so vielen Runden wie nötig: speichern Sie jede Runde in Excel, ändern Sie sie dort oder hier und öffnen Sie sie wieder. Nur die endgültige Rangliste wird übernommen: sie schreibt {example} in Priorität, nur für die hier aufgeführten Projekte; alle anderen Projekte behalten ihre Priorität."],"ranking.introOwner":["Work out the order of the projects in your portfolios over as many rounds as you need: save each round to Excel, change it there or here, and open it again. Only the final ranking is applied: it writes {example} to Priority for the projects listed here; all other projects keep their priority.","Erarbeiten Sie die Reihenfolge der Projekte Ihrer Portfolios in so vielen Runden wie nötig: speichern Sie jede Runde in Excel, ändern Sie sie dort oder hier und öffnen Sie sie wieder. Nur die endgültige Rangliste wird übernommen: sie schreibt {example} in Priorität, nur für die hier aufgeführten Projekte; alle anderen Projekte behalten ihre Priorität."],"ranking.noRights":["Priority ranking is for the PPM team and portfolio owners.","Die Prioritäten-Rangliste ist für das PPM-Team und Portfolio-Verantwortliche."],"ranking.count_one":["{count} project","{count} Projekt"],"ranking.count_other":["{count} projects","{count} Projekte"],"ranking.excludedN_one":["{count} taken out","{count} herausgenommen"],"ranking.excludedN_other":["{count} taken out","{count} herausgenommen"],"ranking.addBack":["Add back","Wieder aufnehmen"],"ranking.excludeTip":["Take out of this ranking (keeps its priority)","Aus dieser Rangliste nehmen (Priorität bleibt)"],"ranking.loadDraft":["Open round from Excel","Runde aus Excel öffnen"],"ranking.cutWhich":["Which cut-off","Welche Grenze"],"ranking.cutEndOf":["End of {cls}","Ende von {cls}"],"ranking.startOver":["Start over","Neu beginnen"],"ranking.apply":["Apply final ranking","Endgültige Rangliste übernehmen"],"ranking.applied_one":["{count} priority updated.","{count} Priorität aktualisiert."],"ranking.applied_other":["{count} priorities updated.","{count} Prioritäten aktualisiert."],"ranking.colRank":["Rank","Rang"],"ranking.colCurrent":["Current","Aktuell"],"ranking.colNew":["New","Neu"],"ranking.colBudget":["Budget","Budget"],"ranking.dragTip":["Drag to move","Ziehen zum Verschieben"],"ranking.new":["new","neu"],"ranking.upTip":["Up {n} against today","{n} höher als heute"],"ranking.downTip":["Down {n} against today","{n} tiefer als heute"],"ranking.applyTitle":["Apply the final ranking ({count} projects)","Endgültige Rangliste übernehmen ({count} Projekte)"],"ranking.applyIntro_one":["{count} project gets a new priority. Every other project keeps its value.","{count} Projekt erhält eine neue Priorität. Alle anderen Projekte behalten ihren Wert."],"ranking.applyIntro_other":["{count} projects get a new priority. Every other project keeps its value.","{count} Projekte erhalten eine neue Priorität. Alle anderen Projekte behalten ihren Wert."],"ranking.applyNothing":["Nothing to change: every priority already matches.","Nichts zu ändern: alle Prioritäten stimmen bereits."],"ranking.applyN":["Apply ({count})","Übernehmen ({count})"],"ranking.saveRound":["Save round {round} to Excel","Runde {round} in Excel speichern"],"ranking.roundSaved":["Round {round} saved to Excel. Change it in Excel or here; the next save is round {next}. Priority is not changed.","Runde {round} in Excel gespeichert. Ändern Sie sie in Excel oder hier; die nächste Speicherung ist Runde {next}. Die Priorität bleibt unverändert."],"ranking.finalTick":["This is the final ranking. Write it to Priority.","Dies ist die endgültige Rangliste. In Priorität schreiben."],"requests.navLabel":["Requests","Anträge"],"requests.commentNeeded":["Please add a comment for the requester.","Bitte schreiben Sie einen Kommentar für die antragstellende Person."],"requests.saved":["Saved","Gespeichert"],"requests.choose":["Choose…","Auswählen…"],"requests.newTitle":["New project request","Neuer Projektantrag"],"requests.newButton":["New request","Neuer Antrag"],"requests.privacyNoteOpen":["Who sees this: everyone on this site, once you submit it.","Wer das sieht: alle auf dieser Website, sobald Sie ihn einreichen."],"requests.moreDetails":["More details (optional)","Weitere Angaben (optional)"],"requests.saveDraft":["Save draft","Entwurf speichern"],"requests.reviewerAsks":["The reviewer asks:","Die prüfende Person fragt:"],"requests.lastDecision":["Decision:","Entscheid:"],"requests.becameProject":["This request became project","Aus diesem Antrag wurde Projekt"],"requests.byOn":["Requested by {name} · {date}","Angefragt von {name} · {date}"],"requests.waitingDays":["waiting {days} days","wartet seit {days} Tagen"],"requests.days":["{days} days","{days} Tage"],"requests.priority":["Priority","Priorität"],"requests.fromRequest":["From request {ref}","Aus Antrag {ref}"],"requests.needsYou":["needs you","braucht Sie"],"requests.needsYouTip":["Waiting for your answer or your decision","Wartet auf Ihre Antwort oder Ihren Entscheid"],"requests.mineTitle":["My requests","Meine Anträge"],"requests.reviewTitle":["Project requests","Projektanträge"],"requests.mineIntro":["Your project ideas and where they stand. A returned request has a question for you.","Ihre Projektideen und ihr Stand. Ein zurückgegebener Antrag enthält eine Frage an Sie."],"requests.reviewIntro":["Requests for the portfolios you own. Look at new ones, ask questions, approve, park or reject. Approved requests can join the priority ranking and become projects.","Anträge für Ihre Portfolios. Sehen Sie neue Anträge an, stellen Sie Fragen, genehmigen, parken oder lehnen Sie ab. Genehmigte Anträge können in die Prioritätsrangliste und zu Projekten werden."],"requests.tabReview":["To review","Zu prüfen"],"requests.tabAll":["All requests","Alle Anträge"],"requests.allTitle":["All requests","Alle Anträge"],"requests.allIntroIdeas":["Every submitted project request on this site, in the selected portfolios. Ideas are on the Ideas board. Open a request to read it; only its requester changes it, and only reviewers decide.","Alle eingereichten Projektanträge dieser Website in den gewählten Portfolios. Ideen stehen auf der Ideenbörse. Öffnen Sie einen Antrag, um ihn zu lesen; ändern kann ihn nur die antragstellende Person, entscheiden nur die Prüfer."],"requests.tabIdeas":["Ideas board","Ideenbörse"],"requests.ideasTitle":["Ideas board","Ideenbörse"],"requests.ideasIntro":["Ideas from across the organisation. Support the ones you would back; reviewers see the support when they decide. Everyone who can open this board sees who supports an idea. You can take your support back at any time.","Ideen aus der ganzen Organisation. Unterstützen Sie die, hinter denen Sie stehen; die Prüfer sehen die Unterstützung bei ihrem Entscheid. Alle, die dieses Board öffnen können, sehen, wer eine Idee unterstützt. Sie können Ihre Unterstützung jederzeit zurücknehmen."],"requests.colSupport":["Support","Unterstützung"],"requests.support":["Support","Unterstützen"],"requests.supported":["Supported","Unterstützt"],"requests.ideaChip":["Idea","Idee"],"requests.f.kind":["What is it?","Was ist es?"],"requests.kind.Request":["Project request","Projektantrag"],"requests.kind.Idea":["Idea (collect support first)","Idee (erst Unterstützung sammeln)"],"requests.f.kindHint":["An idea goes on the Ideas board, where colleagues can support it; urgency and size can wait. A project request goes straight to review. Reviewers handle both.","Eine Idee kommt auf die Ideenbörse, wo Kolleginnen und Kollegen sie unterstützen können; Dringlichkeit und Grösse können warten. Ein Projektantrag geht direkt in die Prüfung. Die Prüfer bearbeiten beides."],"requests.tabMine":["My requests ({count})","Meine Anträge ({count})"],"requests.shownOf":["{shown} of {total}","{shown} von {total}"],"requests.export":["Export to Excel","Nach Excel exportieren"],"requests.search":["Search number, title, requester, tags","Nummer, Titel, Antragsteller, Schlagwörter suchen"],"requests.allStates":["All open states","Alle offenen Status"],"requests.allUrgency":["Any urgency","Jede Dringlichkeit"],"requests.needsMeOnly":["Needs me","Braucht mich"],"requests.showClosed":["Show closed","Abgeschlossene zeigen"],"requests.noneMine":["You haven't sent any requests yet.","Sie haben noch keine Anträge gestellt."],"requests.noneReview":["No requests for your portfolios.","Keine Anträge für Ihre Portfolios."],"requests.colNo":["No.","Nr."],"requests.colRequester":["Requester","Antragsteller"],"requests.colState":["State","Status"],"requests.colWaiting":["Waiting","Wartet"],"requests.state.Draft":["Draft","Entwurf"],"requests.state.Submitted":["Submitted","Eingereicht"],"requests.state.Inreview":["In review","In Prüfung"],"requests.state.Returned":["Returned","Zurückgegeben"],"requests.state.Approved":["Approved","Genehmigt"],"requests.state.Rejected":["Rejected","Abgelehnt"],"requests.state.Parked":["Parked","Geparkt"],"requests.state.Withdrawn":["Withdrawn","Zurückgezogen"],"requests.state.Converted":["Project created","Projekt angelegt"],"requests.act.submit":["Submit","Einreichen"],"requests.act.startReview":["Start review","Prüfung beginnen"],"requests.act.return":["Ask a question","Rückfrage stellen"],"requests.act.approve":["Approve","Genehmigen"],"requests.act.reject":["Reject","Ablehnen"],"requests.act.park":["Park","Parken"],"requests.act.reopen":["Reopen","Wieder öffnen"],"requests.act.withdraw":["Withdraw","Zurückziehen"],"requests.act.convert":["Create project","Projekt anlegen"],"requests.act.move":["Move to another portfolio","In anderes Portfolio verschieben"],"requests.f.title":["Title","Titel"],"requests.f.portfolio":["Portfolio","Portfolio"],"requests.f.problem":["Problem or opportunity","Problem oder Chance"],"requests.f.problemHint":["What isn't working today, or what could be better?","Was funktioniert heute nicht, oder was könnte besser sein?"],"requests.f.benefit":["Goal and expected benefit","Ziel und erwarteter Nutzen"],"requests.f.benefitHint":["What gets better when it's done? For whom? This becomes the project's goal.","Was wird besser, wenn es fertig ist? Für wen? Daraus wird das Ziel des Projekts."],"requests.f.scope":["Scope","Umfang"],"requests.f.successMeasures":["Success measures","Erfolgskriterien"],"requests.f.urgency":["Urgency","Dringlichkeit"],"requests.f.neededBy":["Needed by","Benötigt bis"],"requests.f.size":["Rough size","Grobe Grösse"],"requests.f.roughCapex":["of which capex","davon Capex"],"requests.f.opexIs":["Opex: {amount}","Opex: {amount}"],"requests.f.capexOpex":["Capex / opex","Capex / Opex"],"requests.err.roughCapex":["Capex must be 0 or more and not more than the rough cost.","Capex muss 0 oder mehr sein und darf die groben Kosten nicht übersteigen."],"requests.f.roughCost":["Rough cost","Grobe Kosten"],"requests.f.requestingUnit":["Requesting team","Anfragendes Team"],"requests.f.mandatory":["Mandatory","Pflicht"],"requests.f.benefitValue":["Benefit value per year","Nutzen pro Jahr"],"requests.f.effortDays":["Effort (person-days)","Aufwand (Personentage)"],"requests.f.rolesNeeded":["Roles needed","Benötigte Rollen"],"requests.effortWithPm":["{days} (≈ {pm} person-months)","{days} (≈ {pm} Personenmonate)"],"requests.roles.anyRole":["Any role","Beliebige Rolle"],"requests.roles.daysN_one":["{count} day","{count} Tag"],"requests.roles.daysN_other":["{count} days","{count} Tage"],"requests.f.funding":["Funding","Finanzierung"],"requests.f.strategyItem":["Strategy item","Strategieelement"],"requests.f.strategyNone":["— none —","– keines –"],"requests.f.lookAgainOn":["Look at it again on","Wieder ansehen am"],"requests.err.title":["Please enter a title.","Bitte geben Sie einen Titel ein."],"requests.err.problem":["Please describe the problem or opportunity.","Bitte beschreiben Sie das Problem oder die Chance."],"requests.err.benefit":["Please describe the expected benefit.","Bitte beschreiben Sie den erwarteten Nutzen."],"requests.err.portfolio":["Please choose a portfolio, or 'Not sure'.","Bitte wählen Sie ein Portfolio oder „Nicht sicher“."],"requests.err.urgency":["Please choose the urgency.","Bitte wählen Sie die Dringlichkeit."],"requests.err.size":["Please choose a rough size.","Bitte wählen Sie eine grobe Grösse."],"requests.err.docLink":["Please enter a link that starts with https://","Bitte geben Sie einen Link ein, der mit https:// beginnt."],"requests.err.roughCost":["Please enter a number.","Bitte geben Sie eine Zahl ein."],"requests.err.benefitValue":["Please enter a number.","Bitte geben Sie eine Zahl ein."],"requests.err.effortDays":["Please enter a number.","Bitte geben Sie eine Zahl ein."],"requests.err.mandatoryReason":["Please say which rule or deadline makes it mandatory.","Bitte nennen Sie die Vorschrift oder Frist, die es zur Pflicht macht."],"requests.urgency.Low":["Low","Tief"],"requests.urgency.Medium":["Medium","Mittel"],"requests.urgency.High":["High","Hoch"],"requests.size.S":["Small","Klein"],"requests.size.M":["Medium","Mittel"],"requests.size.L":["Large","Gross"],"requests.bt.0":["Cost saving","Kosteneinsparung"],"requests.bt.1":["Revenue","Umsatz"],"requests.bt.2":["Risk reduction","Risikominderung"],"requests.bt.3":["Compliance","Compliance"],"requests.bt.4":["Other","Sonstiges"],"requests.fund.0":["Budget already planned","Budget bereits geplant"],"requests.fund.1":["Needs budget","Braucht Budget"],"ranking.addRequests":["Add requests","Anträge hinzufügen"],"ranking.requestsAdded":["Requests added at the end: {count}. Move them where they belong.","Anträge am Ende hinzugefügt: {count}. Verschieben Sie sie an die richtige Stelle."],"ranking.reqChip":["Request","Antrag"],"requests.fromRequestTip":["This project was created from an approved project request","Dieses Projekt wurde aus einem genehmigten Projektantrag angelegt"],"needsYou.benefitToMeasure":["Benefit to measure","Nutzen messen"],"needsYou.openBenefit":["Measure benefit","Nutzen messen"],"benefits.title":["Benefits","Nutzen"],"benefits.subtitleEmpty":["What should change once the projects deliver, and whether it did.","Was sich ändern soll, wenn die Projekte liefern, und ob es sich geändert hat."],"benefits.count_one":["{count} benefit","{count} Nutzen"],"benefits.count_other":["{count} benefits","{count} Nutzen"],"benefits.sumValue":["{realised} of {expected} per year realised","{realised} von {expected} pro Jahr realisiert"],"benefits.add":["Add benefit","Nutzen hinzufügen"],"benefits.baseline":["Baseline (today)","Ausgangswert (heute)"],"benefits.state":["State","Stand"],"benefits.measureBtn":["Record measurement","Messung erfassen"],"benefits.measuredOn":["Measured on","Gemessen am"],"benefits.value":["Value","Wert"],"benefits.realisedValue":["Realised value per year","Realisierter Wert pro Jahr"],"benefits.comment":["Comment","Kommentar"],"benefits.commentHint":["optional: source, what changed","optional: Quelle, was sich geändert hat"],"benefits.saveMeasurement":["Save measurement","Messung speichern"],"benefits.targetIs":["target {target}","Ziel {target}"],"benefits.expectedIs":["expected {value}","erwartet {value}"],"benefits.noMeasurements":["No measurement yet.","Noch keine Messung."],"benefits.realisedShort":["{value} / year realised","{value} / Jahr realisiert"],"benefits.expectedShort":["{value} / year expected","{value} / Jahr erwartet"],"benefits.progress":["{pct} of the way to the target","{pct} des Wegs zum Ziel"],"benefits.measuredOnShort":["measured {date}","gemessen {date}"],"benefits.notMeasured":["not measured yet","noch nicht gemessen"],"benefits.byDate":["by {date}","bis {date}"],"benefits.reviewPlanned":["Review on {date} · {project} ended {closed}","Messung am {date} · {project} beendet am {closed}"],"benefits.fromRequests":["Expected benefits from approved requests","Erwarteter Nutzen aus genehmigten Anträgen"],"benefits.addFromRequest":["Add as benefit","Als Nutzen übernehmen"],"benefits.valuePerObjective":["Value per objective","Nutzen pro Ziel"],"benefits.valuePerObjectiveHint":["Expected against realised benefit per year (light: expected, green: realised), next to the budget.","Erwarteter gegenüber realisiertem Nutzen pro Jahr (hell: erwartet, grün: realisiert), neben dem Budget."],"benefits.none":["no benefits","kein Nutzen"],"benefits.cost":["budget {cost}","Budget {cost}"],"benefits.export":["Export benefits (Excel)","Nutzen exportieren (Excel)"],"benefits.err.measureEmpty":["Enter a value, a realised value or a comment.","Geben Sie einen Wert, einen realisierten Wert oder einen Kommentar ein."],"benefits.story.none":["No benefits recorded for the strategies shown.","Für die gezeigten Strategien ist kein Nutzen erfasst."],"benefits.story.summary_one":["{count} benefit, {realisedCount} realised · {realised} of {expected} per year realised.","{count} Nutzen, {realisedCount} realisiert · {realised} von {expected} pro Jahr realisiert."],"benefits.story.summary_other":["{count} benefits, {realisedCount} realised · {realised} of {expected} per year realised.","{count} Nutzen, {realisedCount} realisiert · {realised} von {expected} pro Jahr realisiert."],"benefits.story.ofPerYear":["{realised} of {expected} / year","{realised} von {expected} / Jahr"],"benefits.story.late":["Late","Verspätet"],"newMenu.project":["Project","Projekt"],"newMenu.projectSub":["Set it up right away","Direkt anlegen"],"newMenu.requestSub":["Goes to review","Geht in die Prüfung"],"newMenu.ideaSub":["Collects support first","Sammelt zuerst Unterstützung"],"topNav.accessOwner":["Owner","Besitzer"],"topNav.accessMember":["Member (can edit)","Mitglied (kann bearbeiten)"],"topNav.rolePpmTeam":["PPM team","PPM-Team"],"topNav.portfolioOwner":["Portfolio owner","Portfolio-Verantwortung"],"topNav.textSize":["Text size","Textgrösse"],"topNav.aboutThisApp":["About PPM Compass","Über PPM Compass"],"topNav.toStartPage":["Start page","Startseite"],"topNav.search":["Search","Suche"],"topNav.searchProjects":["Search projects","Projekte suchen"],"newMenu.new":["New","Neu"],"topNav.importFinance":["Finance import","Finanz-Import"],"about.line1":["All your projects in one place","Alle Projekte an einem Ort"],"about.line2":["Inside your Microsoft 365","In Ihrem Microsoft 365"],"common.versionN":["Version {VERSION}","Version {VERSION}"],"about.new":["What’s new","Was ist neu"],"about.newSub":["See what changed in {version}","Das hat sich in {version} geändert"],"about.help":["Get help","Hilfe erhalten"],"about.helpTeam":["Write to your PPM team","Schreiben Sie Ihrem PPM-Team"],"about.licValid":["License valid","Lizenz gültig"],"about.licUntil":["Until {date}","Bis {date}"],"about.setupOk":["Setup is up to date","Setup ist aktuell"],"about.setupLast":["Last run with version {version}","Zuletzt ausgeführt mit Version {version}"],"about.data":["The app keeps your data in SharePoint and calls no service outside it.","Die App speichert Ihre Daten in SharePoint und ruft keine Dienste ausserhalb davon auf."],"about.copy":["Copy support details","Support-Angaben kopieren"],"requests.newChip":["New","Neu"],"requests.supportersTitle_one":["{count} supporter","{count} Person unterstützt"],"requests.supportersTitle_other":["{count} supporters","{count} Personen unterstützen"],"requests.sortBy":["Sort by","Sortieren nach"],"requests.sortSupport":["Most supported","Meiste Unterstützung"],"requests.sortNewest":["Newest","Neueste"],"myProjects.teamLine":["People: {people} · next 3 months: over their available time {over}, without a booking {free}","Personen: {people} · nächste 3 Monate: über der verfügbaren Zeit {over}, ohne Buchung {free}"],"heatmap.myTeam":["My team","Mein Team"],"requests.days_one":["{count} day","{count} Tag"],"requests.days_other":["{count} days","{count} Tage"],"requests.waitingDays_one":["waiting {count} day","wartet seit {count} Tag"],"requests.waitingDays_other":["waiting {count} days","wartet seit {count} Tagen"],"heatmap.capacityTip":["Available for projects. 100% FTE = full-time.","Verfügbar für Projekte. 100 % FTE = Vollzeit."],"heatmap.capacityPct":["{pct}% FTE","{pct} % FTE"],"heatmap.managerIs":["Manager: {name}","Leitung: {name}"]};
  // ====================================================================================
  // New in 1.11: top bar with + New, search box and badge, About box, project header as one card,
  // ideas as cards, stopped projects, a manager for each function.
  // ====================================================================================
  var MANAGERS = { PMO: 'Sarah Jenkins', IT: 'Rachel Wu', Business: 'Nina Schulz', Change: 'Olivia White' };
  function svgIcon(d, n) { return '<svg width="' + (n || 16) + '" height="' + (n || 16) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;display:inline-block"><path d="' + d + '"/></svg>'; }
  var IC = { search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.500 15.500L20 20', briefcase: 'M4 8h16v11.500H4zM9 8V5h6v3M4 13h16', request: 'M6 3.500h8l4 4v13H6zM14 3.500v4h4M9 12h6M9 15.500h6',
    idea: 'M9 17.500h6M10 20.500h4M12 3.500a6 6 0 0 0-3.500 10.900c.6.5.9 1.100.9 1.800h5.200c0-.7.3-1.300.9-1.800A6 6 0 0 0 12 3.500z', report: 'M6 3.500h8l4 4v13H6zM14 3.500v4h4M9 17v-3M12 17v-6M15 17v-4', news: 'M12 4l2.300 5 5.200.6-3.900 3.600 1.100 5.300L12 15.800l-4.700 2.700 1.100-5.300L4.500 9.600 9.700 9z',
    help: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM9.700 9.500a2.400 2.400 0 1 1 3.500 2.100c-.8.4-1.200.9-1.200 1.900M12 16.800v.1', key: 'M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11 12l8-8M16 7l3 3', check: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM8.500 12l2.500 2.500 4.500-5', shield: 'M12 3.500l7 2.500v5.500c0 4.300-3 7.500-7 9-4-1.500-7-4.700-7-9V6zM9 12l2 2 4-4', edit: 'M5 19l1-4L16.500 4.500l3 3L9 18z' };
  function face(name, n) {
    var h = 0; for (var i = 0; i < (name || '').length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0; var c = AV[h % AV.length];
    return '<span aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;flex:none;width:' + n + 'px;height:' + n + 'px;border-radius:50%;font-weight:700;font-size:' + Math.round(n * .36) + 'px;background:' + c[0] + ';color:' + c[1] + '">' + initials(name) + '</span>';
  }
  function menuBox(w, body) { return '<div data-menu class="absolute right-0 z-50 ' + CARD + ' shadow-2xl overflow-hidden" style="top:36px;width:' + w + 'px;max-width:86vw;text-align:left">' + body + '</div>'; }
  function newMenu() {
    var it = function (act, ic, t, s) { return '<button type="button" data-act="' + act + '" class="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-[#f2f6fc] dark:hover:bg-slate-700"><span class="text-[#1a4fa0] dark:text-blue-300">' + svgIcon(ic, 20) + '</span><span><b class="block text-[12.5px]">' + t + '</b><span class="block text-[11.5px] text-[#6b7280]">' + s + '</span></span></button>'; };
    return menuBox(230, '<div class="py-1">' + (isPpmTeam() || isPortfolioManager() ? it('newproj', IC.briefcase, X('newMenu.project'), X('newMenu.projectSub')) : '') + it('rqnew:Request', IC.request, X('requests.kind.Request'), X('newMenu.requestSub')) + it('rqnew:Idea', IC.idea, X('requests.ideaChip'), X('newMenu.ideaSub')) + '</div>');
  }
  function badgePanel() {
    var own = getOwnedPortfolios(), chip2 = function (l, st) { return '<span style="display:inline-block;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:600;margin:2px;' + st + '">' + l + '</span>'; }, blue = 'background:#e6eefb;color:#1a4fa0';
    return menuBox(270, '<div style="height:34px;background:linear-gradient(90deg,#1a4fa0,#4f86d9)"></div><div style="text-align:center;padding:0 14px 10px;margin-top:-26px"><span style="display:inline-block;border:3px solid #fff;border-radius:50%">' + face(me(), 52) + '</span><b class="block text-[14px]">' + esc(me()) + '</b><div style="margin-top:4px">' + chip2(isPpmTeam() ? X('topNav.accessOwner') : X('topNav.accessMember'), blue) + (isPpmTeam() ? chip2(X('topNav.rolePpmTeam'), blue) : '') + '</div>' +
      (own.length ? '<div class="text-[11px] text-[#6b7280]" style="margin-top:6px">' + X('topNav.portfolioOwner') + '</div>' + own.map(function (o) { return chip2(esc(o), 'background:#e7f6ec;color:#15803d'); }).join('') : '') + '</div>' +
      '<div class="border-t border-[#e1e5eb] dark:border-slate-700 px-4 py-3"><div class="flex items-center gap-2" role="group" aria-label="' + X('topNav.textSize') + '"><button type="button" data-act="zoom:-10" style="font-size:12px;font-weight:700" aria-label="A−">A</button><input type="range" data-zoom min="90" max="150" step="10" value="' + S.zoom + '" aria-label="' + X('topNav.textSize') + '" title="' + X('topNav.textSize') + ': ' + S.zoom + '%" class="accent-[#1a4fa0]" style="flex:1;min-width:0"><button type="button" data-act="zoom:10" style="font-size:18px;font-weight:700;line-height:1" aria-label="A+">A</button></div><div class="mt-2 flex items-center justify-between text-[12px]"><span>' + W('Language', 'Sprache') + '</span>' + langSelect() + '</div></div>' +
      '<button type="button" data-act="about" class="flex w-full items-center gap-2 border-t border-[#e1e5eb] dark:border-slate-700 px-4 py-2.5 text-[12.5px] font-semibold hover:bg-[#f2f6fc] dark:hover:bg-slate-700"><img src="' + LOGO + '" alt="" width="18" height="18">' + X('topNav.aboutThisApp') + '</button>');
  }
  function navBtn(page, label) {
    var on = S.page === page || (page === 'allProjects' && S.page === 'project');
    return '<button type="button" data-act="go:' + page + '"' + (on ? ' aria-current="page"' : '') + ' class="px-2 py-1 text-[12.5px] font-semibold whitespace-nowrap ' + (on ? 'text-[#1a4fa0] dark:text-blue-300' : 'text-[#4b5563] hover:text-[#1a4fa0] dark:text-slate-300') + '" style="border-radius:7px;' + (on ? 'background:rgba(79,134,217,.16)' : '') + '">' + label + '</button>';
  }
  function renderTopNav() {
    var rep = [['milestones', 'All Milestones'], ['risks', 'All Risks &amp; Issues'], ['lessons', X('lessons.pageTitle')], ['ranking', X('ranking.title')], ['analytics', 'Analytics'], ['heatmap', X('workload.nameTeam')]], RI = 'block w-full text-left px-3 py-1.5 text-[12.5px] hover:bg-[#f5f8fd] dark:hover:bg-slate-700', line = '<div class="border-t border-[#e1e5eb] dark:border-slate-700 my-1"></div>';
    return '<div class="flex flex-wrap items-center gap-x-1 border-b border-[#dfe4ec] dark:border-slate-700 mb-3" style="padding:4px 0 6px;row-gap:4px">' +
      '<button type="button" data-act="go:myProjects" title="' + X('topNav.toStartPage') + '" class="inline-flex items-center gap-1.5 whitespace-nowrap" style="margin-right:8px"><img src="' + LOGO + '" alt="" width="20" height="20"><b class="text-[13px]">' + esc(DATA.appName) + '</b></button>' +
      navBtn('myProjects', 'My Projects') + (isPortfolioManager() ? navBtn('myPortfolio', 'My Portfolio') : '') + navBtn('approvals', X('approvals.title') + navCount(myApprovals().length)) + navBtn('requests', X('requests.navLabel') + navCount(DATA.requests.filter(rqNeeds).length)) + navBtn('allProjects', 'All Projects') + (DATA.strategy ? navBtn('strategy', 'Strategy') : '') +
      '<div class="ml-auto flex items-center gap-2">' +
      '<span class="ppm-srch inline-flex items-center border border-[#d5dbe4] dark:border-slate-600 bg-white dark:bg-slate-800" style="border-radius:999px;padding:0 8px;height:28px"><button type="button" data-act="navsearch" title="' + X('topNav.search') + '" aria-label="' + X('topNav.search') + '" class="text-[#4b5563] dark:text-slate-300">' + svgIcon(IC.search, 15) + '</button><input data-navq value="' + esc(S.navQ || '') + '" placeholder="' + X('topNav.searchProjects') + '" aria-label="' + X('topNav.searchProjects') + '" class="bg-transparent text-[12px] outline-none" style="width:112px;margin-left:6px;border:0"></span>' +
      '<span class="relative"><button type="button" data-act="newmenu" aria-expanded="' + !!S.newOpen + '" class="whitespace-nowrap rounded-md bg-[#1a4fa0] hover:bg-[#123a7c] text-white text-[12px] font-semibold px-2.5 py-1">+ ' + X('newMenu.new') + '</button>' + (S.newOpen ? newMenu() : '') + '</span>' +
      '<span class="relative"><button type="button" data-act="reports" title="' + W('Reports', 'Berichte') + '" aria-expanded="' + !!S.reportsOpen + '" style="display:inline-flex;align-items:center;gap:5px;border-radius:7px;' + (rep.some(function (r) { return r[0] === S.page; }) ? 'background:rgba(79,134,217,.16)' : '') + '" class="px-1.5 py-1 text-[#4b5563] dark:text-slate-300">' + svgIcon(IC.report, 16) + '<span class="text-[12px] font-semibold whitespace-nowrap">' + W('Reports', 'Berichte') + ' ▾</span></button>' +
      (S.reportsOpen ? menuBox(230, '<div class="py-1">' + rep.map(function (r) { return '<button type="button" data-act="go:' + r[0] + '" class="' + RI + '">' + r[1] + '</button>'; }).join('') + line + (isPpmTeam() ? '<button type="button" data-act="toast:Finance import opens your Excel file, finds the sheet and the header row, and shows old and new values before you save." class="' + RI + '">' + X('topNav.importFinance') + '</button>' + line : '') + '<button type="button" data-act="toast:Export All creates one PowerPoint slide per project for the selected portfolios." class="' + RI + '">▤ Export All (PPTX)</button><button type="button" data-act="presentpf" class="' + RI + '">▶ Present portfolio…</button></div>') : '') + '</span>' +
      '<button type="button" data-act="fullscreen" aria-keyshortcuts="Alt+Shift+F" class="text-[#1a4fa0] border border-[#c7d3e8] rounded px-1 hover:bg-[#f2f6fc]" title="Full screen (Alt+Shift+F)" aria-label="Full screen">⛶</button>' +
      '<span class="relative"><button type="button" data-act="badge" aria-expanded="' + !!S.badgeOpen + '" title="' + esc(me()) + '" aria-label="' + esc(me()) + '" style="display:block">' + face(me(), 28) + '</button>' + (S.badgeOpen ? badgePanel() : '') + '</span></div></div>';
  }
  function aboutModal() {
    var row = function (ic, t, s, act, href) { var c = 'flex w-full items-center gap-3 px-4 py-2.5 text-left border-b border-[#eef1f5] dark:border-slate-700 hover:bg-[#f7f9fc] dark:hover:bg-slate-700', b = '<span class="text-[#1a4fa0] dark:text-blue-300">' + svgIcon(ic, 20) + '</span><span class="flex-1"><b class="block text-[12.5px]">' + t + '</b><span class="block text-[11.5px] text-[#6b7280]">' + s + '</span></span><span class="text-[#6b7280]">' + (href ? '↗' : '›') + '</span>'; return href ? '<a href="' + href + '" target="_blank" rel="noopener" class="' + c + '">' + b + '</a>' : '<button type="button" data-act="' + act + '" class="' + c + '">' + b + '</button>'; };
    return '<div class="absolute inset-0 z-40 bg-[#1f2430]/40 flex items-start justify-center p-6 overflow-auto" data-act="overlay"><div role="dialog" aria-modal="true" aria-label="' + X('topNav.aboutThisApp') + '" class="' + CARD + ' w-full shadow-2xl overflow-hidden" style="max-width:420px" data-stop>' +
      '<div style="position:relative;text-align:center;color:#fff;padding:20px 16px 16px;background:linear-gradient(135deg,#123a7c,#1a4fa0 55%,#4f86d9)"><button type="button" data-act="closemodal" aria-label="' + W('Close', 'Schliessen') + '" style="position:absolute;right:12px;top:10px;font-size:16px;color:#fff">✕</button><span style="display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:14px;background:#fff"><img src="' + LOGO + '" alt="" width="40" height="40"></span><div style="font-size:18px;font-weight:800;margin-top:8px">PPM Compass</div><div style="font-size:13px">' + X('about.line1') + '</div><div style="font-size:12px;opacity:.85">' + X('about.line2') + '</div><span style="display:inline-block;margin-top:8px;border-radius:999px;padding:2px 11px;font-size:11.5px;font-weight:600;background:rgba(255,255,255,.18)">' + X('common.versionN', { VERSION: '1.11.0' }) + ' · ' + W('January 2027', 'Januar 2027') + '</span></div>' +
      row(IC.news, X('about.new'), X('about.newSub', { version: '1.11' }), '', '/release-notes/') + row(IC.help, X('about.help'), X('about.helpTeam'), 'toast:Opens an e-mail to the contact your PPM team has entered.') +
      (isPpmTeam() ? row(IC.key, X('about.licValid'), X('about.licUntil', { date: '31.12.2027' }), 'toast:Opens the License page in Site Owner Tools.') + row(IC.check, X('about.setupOk'), X('about.setupLast', { version: '1.11.0' }), 'toast:Opens Health & Setup in Site Owner Tools.') : '') +
      '<div class="flex items-center gap-3 px-4 py-2.5 text-[12px]" style="color:#15803d">' + svgIcon(IC.shield, 22) + '<span>' + X('about.data') + '</span></div>' +
      '<div style="margin:0 16px 12px;padding:8px 10px;border-radius:6px;background:#fff8e6;border:1px solid #f3dcb3;color:#7a4a06;font-size:11.5px">' + W('<b>This is a UI mockup</b> with sample data in your browser. It is not SharePoint and saves nothing.', '<b>Das ist ein UI-Mockup</b> mit Beispieldaten in Ihrem Browser. Es ist nicht SharePoint und speichert nichts.') + '</div>' +
      '<div class="flex justify-end border-t border-[#e1e5eb] dark:border-slate-700 px-4 py-2 text-[11.5px]"><button type="button" data-act="toast:Copies version, site address and Site ID for a support e-mail. No names, no project data." class="font-semibold text-[#1a4fa0] dark:text-blue-300">⧉ ' + X('about.copy') + '</button></div></div></div>';
  }
  function projectHeader(p) {
    var last = p.statusHistory.filter(function (h) { return h.submitted; })[0], ms = p.milestones.slice().sort(function (a, b) { return a.forecast < b.forecast ? -1 : 1; }), open = !S.hdrClosed, may = !archived(p) && (leads(p) || isPpmTeam() || ownerOf(p.portfolio) === me() || p.sponsor === me());
    var who = function (l, n, sub) { return '<div class="flex items-center gap-2">' + face(n, 30) + '<div>' + (open ? '<div class="text-[10px] font-semibold uppercase tracking-[.08em] text-[#6b7280]">' + l + '</div>' : '') + '<div class="font-bold text-[12.5px] leading-snug">' + esc(n) + '</div>' + (open && sub ? '<div class="text-[10.5px] text-[#6b7280] leading-snug">' + sub + '</div>' : '') + '</div></div>'; };
    var d = function (l, x) { return x ? ' <span class="text-[10.5px] text-[#6b7280] font-normal">(' + l + ' MS: ' + msDate(x, 'forecast') + ')</span>' : ''; }, B = 'whitespace-nowrap';
    return '<div class="' + CARD + ' px-4 py-3"><div class="flex flex-wrap items-center" style="gap:8px 16px"><div style="flex:1 1 420px;min-width:0"><div class="flex flex-wrap items-center gap-2"><button type="button" data-act="hdr" aria-expanded="' + open + '" aria-label="' + W('Show or hide details', 'Details ein- oder ausblenden') + '" class="text-[13px] leading-none text-[#4b5563] dark:text-slate-300 px-1">' + (open ? '▾' : '▸') + '</button><span class="text-[17px] font-extrabold">' + p.number + ' — ' + esc(p.name) + archivedTag(p) + '</span>' +
      (may ? '<button type="button" data-act="toast:Edit Project opens on the right, over the page. One lifecycle: Not started → Running ⇄ On hold → Closed or Stopped → Archived." class="inline-flex items-center gap-1 rounded-md border border-[#d5dbe4] dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-0.5 text-[12px] font-semibold text-[#1a4fa0] dark:text-blue-300">' + svgIcon(IC.edit, 13) + ' ' + W('Edit', 'Bearbeiten') + '</button>' : '') + stateChip(p) + ' ' + healthBadge(p) + attChip(projAtt(p)) + '</div>' +
      (open ? '<div class="flex flex-wrap gap-1.5 mt-1.5">' + chip(p.type) + chip('Phase: ' + p.type + ' - ' + esc(p.phase)) + chip('ERP #: ' + esc(p.erp)) + chip('Last Status Update: ' + (last ? fmtDate(last.submitted) : '-')) + (p.focus ? chip('Focus: ' + esc(p.focus)) : '') + (p.requestNo ? '<button type="button" data-act="rq:' + p.requestNo + '" title="' + X('requests.fromRequestTip') + '">' + tag(X('requests.fromRequest', { ref: p.requestNo }), TG.b) + '</button>' : '') + '</div>' : '') + '</div>' +
      '<div class="flex flex-wrap items-center gap-2"><button type="button" data-act="healthmodal" title="Project Health Radar: click to enlarge" class="rounded-md border border-transparent hover:border-[#c7d3e8] cursor-zoom-in text-[#1f2430]">' + radar(scoresFor(p), 46, { mini: true }) + '</button>' + ragBox('Schedule', p.rag.timeline) + ragBox('Budget', p.rag.budget) + ragBox('Resources', p.rag.resources) + ragBox('Scope/Qual.', p.rag.scope) + '</div></div>' +
      '<div class="flex flex-wrap items-center border-t border-[#eef1f5] dark:border-slate-700" style="margin-top:10px;padding-top:10px;gap:10px 22px">' + who('Project Leader', p.lead, p.deputy ? 'Deputy: ' + esc(p.deputy) : '') + who('Sponsor', p.sponsor, esc(p.sponsorTitle)) +
      (open ? meta('Priority', esc(p.priority)) + meta('Dates', fmtDate(p.start) + d('first', ms[0]) + ' → ' + fmtDate(p.end) + schedWarn(p) + d('last', ms[ms.length - 1])) : '') +
      '<div class="ml-auto flex flex-wrap gap-1.5">' + btn('🔗 Share', 'toast:Copies a link that opens this project and tab directly.', B) + (archived(p) ? '' : '<button type="button" data-act="notes:' + p.number + ':lessons" title="' + X('lessons.sourceLabel') + '" aria-label="' + X('lessons.sourceLabel') + '" class="rounded-md border border-[#d5dbe4] dark:border-slate-600 bg-white dark:bg-slate-800 px-2.5 py-1 text-[12px]">💡</button>') + (p.status === 'Running' ? btn('✦ ' + X('askAi.btn'), 'ai:changed:' + p.number, B) : '') + btn('▶ Present', 'present', B) + btn('⤓ Export…', ended(p) ? 'closure' : 'toast:Export this project as PDF, PowerPoint or a full Excel workbook, with a page preview.', B) + '</div></div></div>';
  }
  // ---------- ideas as cards ----------
  function allPeople() { var o = []; projects().forEach(function (p) { p.team.forEach(function (t) { if (o.indexOf(t.person) === -1) o.push(t.person); }); }); return o; }
  function supporters(r) { var a = allPeople().filter(function (n) { return n !== me() && n !== r.requester; }), k = +r.no.slice(-2), o = [], n = (r.support || 0) - (r.liked ? 1 : 0); for (var i = 0; i < a.length && o.length < n; i++) o.push(a[(i + k) % a.length]); if (r.liked) o.unshift(me()); return o; }
  function ideaCards(list) {
    return '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:14px">' + list.map(function (r) {
      var lab = function (k, v) { return v ? '<div class="text-[11.5px] font-semibold text-[#6b7280]" style="margin-top:6px">' + X(k) + '</div><div class="text-[13px]">' + esc(v) + '</div>' : ''; }, sup = supporters(r);
      return '<article class="' + CARD + '" style="display:flex;flex-direction:column;padding:14px 16px"><div class="flex flex-wrap items-center gap-1.5">' + tag('💡 ' + X('requests.ideaChip'), 'background:#fef3c7;color:#92400e') + tag(rqState(r), RQ_ST[r.state]) + (daysBetween(r.on, DATA.today) <= 7 ? tag(X('requests.newChip'), TG.g) : '') + '<span class="ml-auto text-[12px] text-[#6b7280]">' + r.no + '</span></div><button type="button" data-act="rq:' + r.no + '" class="text-left font-bold hover:underline" style="font-size:15px;margin:10px 0 2px">' + esc(r.title) + '</button>' + lab('requests.f.problem', r.problem) + lab('requests.f.benefit', r.benefit) +
        '<div style="margin-top:auto;padding-top:12px"><div class="text-[12px] text-[#6b7280] border-b border-[#eef1f5] dark:border-slate-700" style="padding-bottom:9px">' + esc(r.requester) + ' · ' + fmtDate(r.on) + ' · ' + esc(r.portfolio) + '</div><div class="flex items-center gap-2" style="padding-top:10px"><button type="button" data-act="rqwho:' + r.no + '" title="' + X('requests.supportersTitle', {}, r.support || 0) + '" class="inline-flex items-center gap-2"><b style="font-size:19px;line-height:1">' + (r.support || 0) + '</b><span class="inline-flex">' + sup.slice(0, 4).map(function (n, i) { return '<span style="border:2px solid #fff;border-radius:50%;' + (i ? 'margin-left:-8px' : '') + '">' + face(n, 24) + '</span>'; }).join('') + '</span></button>' +
        '<button type="button" data-act="rqlike:' + r.no + '" class="ml-auto rounded-md text-[12px] font-semibold" style="border:1px solid #1a4fa0;padding:3px 11px;' + (r.liked ? 'background:#1a4fa0;color:#fff' : 'background:#fff;color:#1a4fa0') + '">👍 ' + X(r.liked ? 'requests.supported' : 'requests.support') + '</button></div></div></article>';
    }).join('') + '</div>';
  }
  function ideaTools() {
    var seg = function (act, on, l) { return '<button type="button" data-act="' + act + '" aria-pressed="' + on + '" class="px-2.5 py-1 ' + (on ? 'bg-[#1a4fa0] text-white' : 'bg-white dark:bg-slate-800') + '">' + l + '</button>'; }, box = 'inline-flex rounded-md border border-[#d5dbe4] dark:border-slate-600 overflow-hidden text-[12px] font-semibold';
    return '<span class="inline-flex flex-wrap items-center gap-2 text-[12px]">' + X('requests.sortBy') + '<span class="' + box + '">' + seg('ideasort:support', S.ideaSort !== 'new', X('requests.sortSupport')) + seg('ideasort:new', S.ideaSort === 'new', X('requests.sortNewest')) + '</span><span class="' + box + '">' + seg('ideaview:card', S.ideaView !== 'list', '▦ ' + W('Cards', 'Karten')) + seg('ideaview:list', S.ideaView === 'list', '≡ ' + W('List', 'Liste')) + '</span></span>';
  }
  function supportersModal() {
    var r = rqBy(S.rqWho), l = supporters(r).slice().sort();
    return dialog(X('requests.supportersTitle', {}, r.support || 0), '<div class="text-[#6b7280] mb-2">' + r.no + ' · ' + esc(r.title) + '</div>' + l.map(function (n) { return '<div class="flex items-center gap-2 py-1">' + face(n, 24) + esc(n) + '</div>'; }).join(''), 380, btn(W('Close', 'Schliessen'), 'closemodal'));
  }
  // ---------- a manager for each function ----------
  function myFns() { return Object.keys(setup('managers', MANAGERS)).filter(function (f) { return setup('managers', MANAGERS)[f] === me(); }); }
  function teamLine() {
    var fns = myFns(); if (!fns.length) return '';
    var i0 = WIN.indexOf(CUR), idx = [i0, i0 + 1, i0 + 2], ppl = {};
    projects().filter(function (p) { return p.status === 'Running' || p.status === 'Not Started'; }).forEach(function (p) { p.team.forEach(function (t) { if (fns.indexOf(fnOf(t.role)) === -1) return; var e = ppl[t.person] = ppl[t.person] || [0, 0, 0], r = allocRow(p, t); idx.forEach(function (j, i) { e[i] += r[j]; }); }); });
    var n = Object.keys(ppl), over = n.filter(function (x) { return ppl[x].some(function (v, i) { return v > netCap(x, WIN[idx[i]]) + .5; }); }).length, free = n.filter(function (x) { return ppl[x].every(function (v) { return !v; }); }).length;
    return '<div class="' + CARD + ' flex flex-wrap items-center gap-3 px-4 py-2 mb-3 text-[12.5px]"><span>👥 ' + X('myProjects.teamLine', { people: n.length, over: over, free: free }) + '</span><span class="ml-auto">' + btn(X('heatmap.myTeam'), 'myteam') + '</span></div>';
  }
  function click111(k, p) {
    if (k === 'newmenu') { S.newOpen = !S.newOpen; S.reportsOpen = S.badgeOpen = S.userMenuOpen = false; return again(); }
    if (k === 'badge') { S.badgeOpen = !S.badgeOpen; S.reportsOpen = S.newOpen = S.userMenuOpen = false; return again(); }
    if (k !== 'zoom') { if (S.newOpen || S.badgeOpen) { S.newOpen = S.badgeOpen = false; if (k === 'toast') render(); } }
    if (k === 'navsearch') { var i = ROOT.querySelector('[data-navq]'), q = i ? i.value.trim() : ''; if (q) S.searchQ = q; go('search'); return true; }
    if (k === 'rqnew') { S.f = p[1] ? { kind: p[1] } : {}; S.modal = 'rqform'; return again(); }
    if (k === 'hdr') { S.hdrClosed = !S.hdrClosed; return again(); }
    if (k === 'stfilter') { S.stFilter = S.stFilter === p[1] ? null : p[1]; return again(); }
    if (k === 'ideasort') { S.ideaSort = p[1]; return again(); }
    if (k === 'ideaview') { S.ideaView = p[1]; return again(); }
    if (k === 'rqwho') { var r = rqBy(p[1]); if (r && r.support) { S.rqWho = p[1]; S.modal = 'rqwho'; return again(); } return true; }
    if (k === 'myteam') { if (S.page !== 'heatmap') go('heatmap'); S.myTeam = S.page === 'heatmap' && !S.myTeam; return again(); }
    return false;
  }
  function bind111(el) {
    el.addEventListener('change', function (e) { if (e.target.hasAttribute && e.target.hasAttribute('data-zoom')) { S.zoom = +e.target.value; again(); } });
    el.addEventListener('input', function (e) { if (e.target.hasAttribute && e.target.hasAttribute('data-navq')) S.navQ = e.target.value; });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.hasAttribute && e.target.hasAttribute('data-navq')) { e.preventDefault(); click111('navsearch', []); } });
  }

  // ====================================================================================
  // New in 1.10: lessons and actions, project requests, priority ranking, benefits, time away,
  // %/days/hours, spreadsheet-style allocations, Ask AI, closure report and certificate.
  // X(key) = the app's own wording (EN/DE, embedded by build.js); W(en, de) = demo-only wording.
  // ====================================================================================
  Object.assign(APP_TEXT, {"ranking.title":["Priority ranking","Prioritäten-Rangliste"],"ranking.navLabel":["Priority Ranking","Prioritäten-Rangliste"],"ranking.introPpm":["Work out the order over as many rounds as you need: save each round to Excel, change it there or here, and open it again. Only the final ranking is applied: it writes {example} to Priority for the projects listed here; all other projects keep their priority.","Erarbeiten Sie die Reihenfolge in so vielen Runden wie nötig: speichern Sie jede Runde in Excel, ändern Sie sie dort oder hier und öffnen Sie sie wieder. Nur die endgültige Rangliste wird übernommen: sie schreibt {example} in Priorität, nur für die hier aufgeführten Projekte; alle anderen Projekte behalten ihre Priorität."],"ranking.introOwner":["Work out the order of the projects in your portfolios over as many rounds as you need: save each round to Excel, change it there or here, and open it again. Only the final ranking is applied: it writes {example} to Priority for the projects listed here; all other projects keep their priority.","Erarbeiten Sie die Reihenfolge der Projekte Ihrer Portfolios in so vielen Runden wie nötig: speichern Sie jede Runde in Excel, ändern Sie sie dort oder hier und öffnen Sie sie wieder. Nur die endgültige Rangliste wird übernommen: sie schreibt {example} in Priorität, nur für die hier aufgeführten Projekte; alle anderen Projekte behalten ihre Priorität."],"ranking.noRights":["Priority ranking is for the PPM team and portfolio owners.","Die Prioritäten-Rangliste ist für das PPM-Team und Portfolio-Verantwortliche."],"ranking.loadError":["Could not load the projects.","Die Projekte konnten nicht geladen werden."],"ranking.states":["States:","Zustände:"],"ranking.count_one":["{count} project","{count} Projekt"],"ranking.count_other":["{count} projects","{count} Projekte"],"ranking.excludedN_one":["{count} taken out","{count} herausgenommen"],"ranking.excludedN_other":["{count} taken out","{count} herausgenommen"],"ranking.addBack":["Add back","Wieder aufnehmen"],"ranking.excludeTip":["Take out of this ranking (keeps its priority)","Aus dieser Rangliste nehmen (Priorität bleibt)"],"ranking.loadDraft":["Open round from Excel","Runde aus Excel öffnen"],"ranking.cutMode":["Set tier cut-offs","Stufen-Grenzen setzen"],"ranking.cutWhich":["Which cut-off","Welche Grenze"],"ranking.cutEndOf":["End of {cls}","Ende von {cls}"],"ranking.cutHere":["{cls} ends here","{cls} endet hier"],"ranking.undoSort":["Undo sort","Sortierung rückgängig"],"ranking.focus":["Full screen","Vollbild"],"ranking.exitFocus":["Exit full screen","Vollbild beenden"],"ranking.startOver":["Start over","Neu beginnen"],"ranking.startOverConfirm":["Discard your draft and start again from today's priorities?","Entwurf verwerfen und mit den heutigen Prioritäten neu beginnen?"],"ranking.columns":["Columns ({count})","Spalten ({count})"],"ranking.resetColumns":["Reset to default","Standard wiederherstellen"],"ranking.apply":["Apply final ranking","Endgültige Rangliste übernehmen"],"ranking.writeBlocked":["Changes are blocked at the moment (license).","Änderungen sind zurzeit gesperrt (Lizenz)."],"ranking.restored":["Your work from {date} was restored from this browser. The saved Excel round is your working copy; nothing is written to Priority until you apply the final ranking.","Ihre Arbeit vom {date} wurde aus diesem Browser wiederhergestellt. Die gespeicherte Excel-Runde ist Ihre Arbeitskopie; in Priorität wird erst geschrieben, wenn Sie die endgültige Rangliste übernehmen."],"ranking.applied_one":["{count} priority updated.","{count} Priorität aktualisiert."],"ranking.applied_other":["{count} priorities updated.","{count} Prioritäten aktualisiert."],"ranking.applyFailed_one":["{count} could not be saved","{count} konnte nicht gespeichert werden"],"ranking.applyFailed_other":["{count} could not be saved","{count} konnten nicht gespeichert werden"],"ranking.none":["No projects match. Change the portfolios at the top or the states above.","Keine passenden Projekte. Ändern Sie oben die Portfolios oder die Zustände."],"ranking.dragCol":["Move","Verschieben"],"ranking.colRank":["Rank","Rang"],"ranking.colCurrent":["Current","Aktuell"],"ranking.colNew":["New","Neu"],"ranking.colBudget":["Budget","Budget"],"ranking.sortTip":["Sort by this column (Shift+click to add a second column)","Nach dieser Spalte sortieren (Umschalt+Klick fügt eine zweite Spalte hinzu)"],"ranking.sortConfirm":["Sorting replaces the current order. You can undo it. Continue?","Sortieren ersetzt die aktuelle Reihenfolge. Sie können es rückgängig machen. Fortfahren?"],"ranking.resizeTip":["Drag to change the width","Ziehen, um die Breite zu ändern"],"ranking.rowLabel":["Rank {rank}: {project}. Alt+Up or Alt+Down moves it.","Rang {rank}: {project}. Alt+Pfeil hoch oder runter verschiebt es."],"ranking.dragTip":["Drag to move","Ziehen zum Verschieben"],"ranking.moveTo":["Move to rank …","Auf Rang verschieben …"],"ranking.roundTip":["Against round {round} (no saved priority yet)","Gegenüber Runde {round} (noch keine gespeicherte Priorität)"],"ranking.new":["new","neu"],"ranking.upTip":["Up {n} against today","{n} höher als heute"],"ranking.downTip":["Down {n} against today","{n} tiefer als heute"],"ranking.classUpTip":["Moved up into {cls}","Aufgestiegen nach {cls}"],"ranking.classDownTip":["Moved down into {cls}","Abgestiegen nach {cls}"],"ranking.help":["⠿ drag a row to move it, or focus a row and press Alt+↑/↓, or click the rank number and type the new rank. ✂ shows the cut-off buttons. Drag a column edge to change its width; click a column title to sort. Save each round to Excel; each saved round adds a Round column, so the file keeps the history. Priority changes only when you apply the final ranking.","⠿ Zeile ziehen zum Verschieben, oder Zeile markieren und Alt+↑/↓ drücken, oder auf die Rangnummer klicken und den neuen Rang eingeben. ✂ zeigt die Grenz-Knöpfe. Spaltenrand ziehen ändert die Breite; Klick auf einen Spaltentitel sortiert. Speichern Sie jede Runde in Excel; jede gespeicherte Runde fügt eine Runden-Spalte hinzu, so behält die Datei den Verlauf. Die Priorität ändert sich erst, wenn Sie die endgültige Rangliste übernehmen."],"ranking.applyTitle":["Apply the final ranking ({count} projects)","Endgültige Rangliste übernehmen ({count} Projekte)"],"ranking.applyIntro_one":["{count} project gets a new priority. Every other project keeps its value.","{count} Projekt erhält eine neue Priorität. Alle anderen Projekte behalten ihren Wert."],"ranking.applyIntro_other":["{count} projects get a new priority. Every other project keeps its value.","{count} Projekte erhalten eine neue Priorität. Alle anderen Projekte behalten ihren Wert."],"ranking.applyNothing":["Nothing to change: every priority already matches.","Nichts zu ändern: alle Prioritäten stimmen bereits."],"ranking.applyN":["Apply ({count})","Übernehmen ({count})"],"ranking.applying":["Saving {done} of {count} …","Speichere {done} von {count} …"],"ranking.applyError":["Applying failed.","Übernehmen fehlgeschlagen."],"ranking.notYours":["Not in your portfolios","Nicht in Ihren Portfolios"],"ranking.exportError":["The export failed.","Der Export ist fehlgeschlagen."],"ranking.pasteTitle":["Open a ranking round from Excel","Rangliste-Runde aus Excel öffnen"],"ranking.pasteIntro":["Open the round file saved from here (or any sheet with a Project number column). The row order is the rank (or the Rank column), Tier sets the cut-offs, Notes are kept, Round columns and other columns (e.g. NPV, score) show as extra columns and are not saved to SharePoint.","Öffnen Sie die hier gespeicherte Runden-Datei (oder ein Blatt mit einer Spalte Projektnummer). Die Zeilenfolge ist der Rang (oder die Spalte Rang), Stufe setzt die Grenzen, Notizen bleiben erhalten, Runden-Spalten und weitere Spalten (z. B. NPV, Punkte) erscheinen als Zusatzspalten und werden nicht in SharePoint gespeichert."],"ranking.pastePlaceholder":["Paste here (Ctrl+V)","Hier einfügen (Strg+V)"],"ranking.pasteNoNumber":["No Project number column found in the first row.","In der ersten Zeile wurde keine Spalte Projektnummer gefunden."],"ranking.pasteFound_one":["{count} project matched","{count} Projekt zugeordnet"],"ranking.pasteFound_other":["{count} projects matched","{count} Projekte zugeordnet"],"ranking.pasteMissing_one":["{count} project in the ranking is not in the paste and goes to the bottom","{count} Projekt der Rangliste fehlt im Einfügetext und kommt ans Ende"],"ranking.pasteMissing_other":["{count} projects in the ranking are not in the paste and go to the bottom","{count} Projekte der Rangliste fehlen im Einfügetext und kommen ans Ende"],"ranking.pasteUnknown_one":["{count} unknown project number ignored","{count} unbekannte Projektnummer ignoriert"],"ranking.pasteUnknown_other":["{count} unknown project numbers ignored","{count} unbekannte Projektnummern ignoriert"],"ranking.pasteDuplicates_one":["{count} repeated row ignored","{count} doppelte Zeile ignoriert"],"ranking.pasteDuplicates_other":["{count} repeated rows ignored","{count} doppelte Zeilen ignoriert"],"ranking.pasteOutside_one":["Add {count} project that is outside the current selection","{count} Projekt ausserhalb der aktuellen Auswahl hinzufügen"],"ranking.pasteOutside_other":["Add {count} projects that are outside the current selection","{count} Projekte ausserhalb der aktuellen Auswahl hinzufügen"],"ranking.pasteExtra":["Extra columns: {list}","Zusatzspalten: {list}"],"ranking.pasteClasses":["The Tier column sets the cut-offs.","Die Spalte Stufe setzt die Grenzen."],"ranking.pasteCheck":["Check","Prüfen"],"ranking.pasteUse":["Use this order","Diese Reihenfolge verwenden"],"ranking.pasteUsed_one":["Order taken from Excel ({count} project).","Reihenfolge aus Excel übernommen ({count} Projekt)."],"ranking.pasteUsed_other":["Order taken from Excel ({count} projects).","Reihenfolge aus Excel übernommen ({count} Projekte)."],"ranking.saveRound":["Save round {round} to Excel","Runde {round} in Excel speichern"],"ranking.roundSaved":["Round {round} saved to Excel. Change it in Excel or here; the next save is round {next}. Priority is not changed.","Runde {round} in Excel gespeichert. Ändern Sie sie in Excel oder hier; die nächste Speicherung ist Runde {next}. Die Priorität bleibt unverändert."],"ranking.openFile":["Open Excel file …","Excel-Datei öffnen …"],"ranking.orPaste":["Or copy the rows in Excel (header row included) and paste them here:","Oder kopieren Sie die Zeilen in Excel (mit Kopfzeile) und fügen Sie sie hier ein:"],"ranking.fileError":["The file could not be read.","Die Datei konnte nicht gelesen werden."],"ranking.applyTip":["Only when the ranking is final: writes it to Priority","Erst wenn die Rangliste endgültig ist: schreibt sie in Priorität"],"ranking.finalCopy":["Save the final ranking to Excel first (record)","Endgültige Rangliste zuerst in Excel speichern (Nachweis)"],"ranking.finalTick":["This is the final ranking. Write it to Priority.","Dies ist die endgültige Rangliste. In Priorität schreiben."],"ranking.reqState":["Request · {state}","Antrag · {state}"],"ranking.addRequests":["Add requests","Anträge hinzufügen"],"ranking.noRequests":["No approved requests left to add for your portfolios.","Keine genehmigten Anträge Ihrer Portfolios mehr zum Hinzufügen."],"ranking.requestsAdded":["Requests added at the end: {count}. Move them where they belong.","Anträge am Ende hinzugefügt: {count}. Verschieben Sie sie an die richtige Stelle."],"ranking.addChosen":["Add {count}","{count} hinzufügen"],"ranking.reqChip":["Request","Antrag"]});
  function XT(key, v, n) {
    if (n != null) { v = Object.assign({ count: n }, v || {}); key += Math.abs(n) === 1 ? '_one' : '_other'; }
    var e = APP_TEXT[key]; if (!e) return key;
    return e[S.lang === 'de' ? 1 : 0].replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] != null ? v[k] : m; });
  }
  function X(key, v, n) { return esc(XT(key, v, n)); }
  function W(en, d) { return S.lang === 'de' ? d : en; }
  function me() { return DATA.currentUser.name; }
  function isPpmTeam() { return me() === setup('admin', 'Sarah Jenkins'); }
  function ownerOf(pf) { return (DATA.portfolioManagers || {})[pf]; }
  function leads(p) { return p.lead === me() || p.deputy === me(); }
  function fyLabel() { return XT('finance.fyLabel', { years: setup('fyLabel', '2026/27') }); }
  var LK = 'font-semibold text-[#1a4fa0] dark:text-blue-300 hover:underline';
  var INP = 'rounded-md border border-[#d5dbe4] dark:border-slate-600 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-[12.5px]';
  function lnk(label, act, cls) { return '<button type="button" data-act="' + act + '" class="' + (cls || LK) + ' text-left">' + label + '</button>'; }
  function tag(label, st) { return '<span style="display:inline-block;border-radius:999px;padding:1px 8px;font-size:11px;font-weight:600;white-space:nowrap;' + st + '">' + label + '</span>'; }
  var TG = { b: 'background:#e6eefb;color:#1a4fa0', g: 'background:#e7f6ec;color:#15803d', a: 'background:#fdf0e0;color:#9a4f06', r: 'background:#fbe9e9;color:#b42318', n: 'background:#eceef1;color:#4b5563', y: 'background:#fff8e6;color:#7a4a06;border:1px solid #f3dcb3', R: 'background:#b42318;color:#fff' };
  function opts(list, val) { return list.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); }
  function fsel(k, list, label) { return '<select data-f="' + k + '" data-r="1" aria-label="' + esc(label || k) + '" class="' + INP + '">' + opts(list, S.f[k] || '') + '</select>'; }
  function fchk(k, label) { return '<label class="inline-flex items-center gap-1.5 text-[12.5px]"><input type="checkbox" data-f="' + k + '" data-r="1" ' + (S.f[k] ? 'checked' : '') + ' class="accent-[#1a4fa0]">' + label + '</label>'; }
  function finp(k, type, ph, ex) { return '<input data-f="' + k + '" type="' + (type || 'text') + '" value="' + esc(S.f[k] == null ? '' : S.f[k]) + '" placeholder="' + (ph || '') + '" ' + (ex || '') + ' class="w-full ' + INP + '">'; }
  function farea(k, rows, ph) { return '<textarea data-f="' + k + '" rows="' + (rows || 2) + '" placeholder="' + (ph || '') + '" class="w-full ' + INP + '">' + esc(S.f[k] || '') + '</textarea>'; }
  function ffield(label, ctl, err, req) { return '<label class="block"><span class="block text-[11.5px] font-semibold text-[#4b5563] dark:text-slate-300 mb-0.5">' + label + (req ? ' <span class="text-[#b91c1c]">*</span>' : '') + '</span>' + ctl + (err ? '<span class="block text-[11.5px] text-[#b91c1c] mt-0.5">⚠ ' + err + '</span>' : '') + '</label>'; }
  function dialog(title, body, w, foot) {
    return '<div class="absolute inset-0 z-40 bg-[#1f2430]/40 flex items-start justify-center p-6 overflow-auto" data-act="overlay"><div role="dialog" aria-modal="true" aria-label="' + title.replace(/<[^>]+>/g, '') + '" class="' + CARD + ' w-full shadow-2xl" style="max-width:' + (w || 720) + 'px" data-stop><div class="flex items-center justify-between px-4 py-3 border-b border-[#e1e5eb] dark:border-slate-700"><b class="text-[14px]">' + title + '</b><button type="button" data-act="closemodal" aria-label="' + W('Close', 'Schliessen') + '" class="text-[18px] leading-none text-[#6b7280]">×</button></div><div class="p-4 text-[12.5px]">' + body + '</div>' + (foot ? '<div class="flex flex-wrap justify-end gap-2 px-4 py-3 border-t border-[#e1e5eb] dark:border-slate-700">' + foot + '</div>' : '') + '</div></div>';
  }
  function tabsRow(list, on, act) { return '<div class="flex flex-wrap items-center border-b border-[#dfe4ec] dark:border-slate-700 mb-3">' + list.map(function (t) { return '<button type="button" data-act="' + act + ':' + t[0] + '" class="px-3 py-2 text-[12.5px] border-b-2 ' + (on === t[0] ? 'border-[#1a4fa0] text-[#1a4fa0] font-semibold dark:text-blue-300' : 'border-transparent text-[#4b5563] dark:text-slate-300 hover:text-[#1a4fa0]') + '">' + t[1] + '</button>'; }).join('') + '</div>'; }
  function thead(list) { return '<thead><tr>' + list.map(function (t) { return '<th class="' + TH + '">' + t + '</th>'; }).join('') + '</tr></thead>'; }
  function td(x, c) { return '<td class="' + TD + ' ' + (c || '') + '">' + x + '</td>'; }
  function hitTxt(q, arr) { q = (q || '').trim().toLowerCase(); return !q || arr.join(' ').toLowerCase().indexOf(q) !== -1; }

  // ---------- lessons and follow-up actions (💡) ----------
  var L_TYPE = { keep: TG.g, change: TG.a, tip: TG.b };
  function lessonsOf(num) { return DATA.lessons.filter(function (l) { return l.project === num; }); }
  function actionsOf(num) { return DATA.actions.filter(function (a) { return a.project === num; }); }
  function actOpen(a) { return a.status === 'open' || a.status === 'progress'; }
  function lessonStatus(l) { return X('lessons.st.' + l.status); }
  function actDue(a) { return a.due < DATA.today && actOpen(a) ? '<span style="color:#b42318;font-weight:600">' + X('actions.overdueSince', { date: fmtDate(a.due) }) + '</span>' : X('actions.dueOn', { date: fmtDate(a.due) }); }
  function openNotes(num, t, about) { S.notes = { num: num, tab: t || 'lessons', about: about || '' }; S.f = {}; S.rev = null; S.modal = 'notes'; }
  function topics() { return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return [String(i), XT('lessons.topic.' + i)]; }); }
  function notesModal() {
    var N = S.notes, p = byNum(N.num), ls = lessonsOf(p.number), as = actionsOf(p.number), open = as.filter(actOpen), ro = archived(p);
    var ctx = p.phase + ' · ' + (TABS.filter(function (t) { return t[0] === S.tab; })[0] || TABS[0])[1].replace('&amp;', '&');
    var h = tabsRow([['lessons', '💡 ' + X('notes.tabLessons', { count: ls.length })], ['actions', '☑ ' + X('notes.tabActions', { count: open.length })]], N.tab, 'notestab');
    var box = 'border:1px solid #d5dbe4;border-radius:8px;padding:12px';
    if (N.tab === 'lessons') {
      if (!ro) h += '<div style="' + box + '" class="bg-[#f5f8fd] dark:bg-slate-900/60 space-y-2">' + ffield(X('lessons.textLabel'), farea('text', 3), S.f.err) +
        '<div class="flex flex-wrap items-center gap-4"><b>' + X('lessons.typeLabel') + '</b>' + ['keep', 'change', 'tip'].map(function (k) { return '<label class="inline-flex items-center gap-1.5"><input type="radio" name="ltype" data-f="type" value="' + k + '" ' + (S.f.type === k ? 'checked' : '') + ' class="accent-[#1a4fa0]">' + X('lessons.type.' + k) + '</label>'; }).join('') + '</div>' +
        '<div class="flex items-center gap-2"><b>' + X('lessons.topicLabel') + '</b><select data-f="topic" class="' + INP + '">' + opts([['', XT('lessons.topicNone')]].concat(topics()), S.f.topic || '') + '</select></div>' +
        '<div class="text-[11.5px] text-[#6b7280]">' + X('lessons.blameFree') + '<br>' + X('lessons.ctxSaved', { context: ctx }) + '</div><div class="flex justify-end">' + pbtn(X('lessons.save'), 'lsave') + '</div></div>';
      h += '<div class="font-bold text-[13px] mt-4 mb-2">' + X('lessons.listTitle', {}, ls.length) + '</div>' + (ls.length ? ls.map(function (l) {
        var can = !ro && (leads(p) || isPpmTeam()), acts = [];
        if (can) acts.push(lnk(X(l.status === 'new' ? 'lessons.review' : 'lessons.changeReview'), 'lrev:' + l.id));
        if (isPpmTeam()) acts.push(lnk(X(l.shared ? 'lessons.unshare' : 'lessons.share'), 'lshare:' + l.id));
        if (l.by === me()) acts.unshift(lnk(X('lessons.remove'), 'ldel:' + l.id));
        return '<div style="' + box + ';margin-bottom:8px"><div class="flex flex-wrap items-center gap-1.5">' + tag(X('lessons.type.' + l.type), L_TYPE[l.type] || TG.n) + (l.topic !== '' && l.topic != null ? tag(X('lessons.topic.' + l.topic), TG.n) : '') + tag(lessonStatus(l), TG.n) + (l.shared ? tag('★ ' + X('lessons.shared'), TG.g) : l.suggested ? tag('☆ ' + X('lessons.suggested'), TG.y) : '') + '<span class="text-[11.5px] text-[#6b7280]">' + fmtDate(l.date) + ' · ' + esc(l.by) + ' · ' + esc(l.context) + '</span><span class="ml-auto flex gap-3 text-[12px]">' + acts.join('') + '</span></div><div class="mt-1.5">' + esc(l.text) + '</div>' + (l.reason ? '<div class="text-[11.5px] text-[#6b7280] mt-1">' + X('lessons.reason') + ': ' + esc(l.reason) + '</div>' : '') + (S.rev === l.id ? reviewForm(l) : '') + '</div>';
      }).join('') : '<div class="text-[#6b7280]">' + X('lessons.none') + '</div>');
    } else {
      if (!ro) h += '<div style="' + box + '" class="bg-[#f5f8fd] dark:bg-slate-900/60 space-y-2">' + ffield(X('actions.textLabel'), farea('atext', 2, X('actions.placeholder')), S.f.err) + '<div class="grid grid-cols-2 gap-3">' + ffield(X('actions.owner'), finp('aowner', 'text', X('lessons.actionOwnerPlaceholder'), 'list="ppm-people"')) + ffield(X('actions.due'), finp('adue', 'date')) + '</div>' + peopleList() + '<div class="flex justify-end">' + pbtn(X('actions.save'), 'asave') + '</div></div>';
      var od = open.filter(function (a) { return a.due < DATA.today; }).length;
      h += '<div class="font-bold text-[13px] mt-4 mb-2">' + X('actions.listTitle', { open: open.length, overdue: od }) + '</div>' + (as.length ? as.map(function (a) {
        return '<div style="' + box + ';margin-bottom:8px"><div class="flex flex-wrap items-center gap-2">' + tag(X('actions.st.' + a.status), a.status === 'done' ? TG.g : a.status === 'progress' ? TG.b : TG.n) + (a.fromLesson ? tag('💡 ' + X('actions.fromLesson'), TG.y) : '') + '<b>' + esc(a.text) + '</b><span class="ml-auto">' + (actOpen(a) && !ro ? lnk('✓ ' + X('actions.markDone'), 'adone:' + a.id) : '') + '</span></div><div class="text-[11.5px] text-[#6b7280] mt-1">' + X('actions.owner') + ': ' + esc(a.owner) + ' · ' + (actOpen(a) ? actDue(a) + ' · ' : '') + X('actions.addedBy', { name: a.by, date: fmtDate(a.on) }) + '</div></div>';
      }).join('') : '<div class="text-[#6b7280]">' + X('actions.none') + '</div>');
    }
    return dialog(X('notes.dialogTitle', { project: p.number + ' ' + p.name }), h, 780);
  }
  function peopleList() { var n = []; projects().forEach(function (p) { [p.lead, p.sponsor, p.deputy].concat(p.team.map(function (t) { return t.person; })).forEach(function (x) { if (x && n.indexOf(x) === -1) n.push(x); }); }); return '<datalist id="ppm-people">' + n.sort().map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist>'; }
  function reviewForm(l) {
    var st = S.f.rst || (l.status === 'new' ? 'accepted' : l.status);
    return '<div class="mt-2 pt-2 border-t border-[#e1e5eb] space-y-2"><div class="flex flex-wrap items-center gap-3">' + ffield(X('lessons.status'), '<select data-f="rst" data-r="1" class="' + INP + '">' + opts(['accepted', 'action', 'done', 'na'].map(function (k) { return [k, XT('lessons.st.' + k)]; }), st) + '</select>') + fchk('rsug', X('lessons.suggestShare')) + '</div>' +
      (st === 'action' ? '<div class="grid grid-cols-3 gap-2">' + ffield(X('actions.textLabel'), finp('atext')) + ffield(X('actions.owner'), finp('aowner', 'text', '', 'list="ppm-people"')) + ffield(X('actions.due'), finp('adue', 'date')) + '</div>' + peopleList() : '') + (st === 'na' ? ffield(X('lessons.reason'), finp('rreason')) : '') +
      (S.f.rerr ? '<div class="text-[#b91c1c]">⚠ ' + S.f.rerr + '</div>' : '') + '<div class="flex justify-end gap-2">' + btn(W('Cancel', 'Abbrechen'), 'lrev:0') + pbtn(W('Save review', 'Bewertung speichern'), 'lrevsave:' + l.id) + '</div></div>';
  }
  function newAction(num, fromLesson) {
    var f = S.f; if (!(f.atext || '').trim()) return X('actions.needText'); if (!(f.aowner || '').trim()) return X('actions.needOwner'); if (!f.adue) return X('actions.needDue');
    DATA.actions.unshift({ id: Date.now(), project: num, text: f.atext.trim(), owner: f.aowner.trim(), due: f.adue, status: 'open', by: me(), on: DATA.today, fromLesson: fromLesson }); return '';
  }
  function renderLessons() {
    var all = DATA.lessons.filter(function (l) { var p = byNum(l.project); return p && inScope(p); }), f = S.f;
    var list = all.filter(function (l) { var p = byNum(l.project); return hitTxt(f.q, [l.text, l.by, l.project, p.name]) && (!f.lt || l.type === f.lt) && (!f.ls || l.status === f.ls) && (!f.lp || String(l.topic) === f.lp) && (!f.lsh || l.shared); }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var h = renderPortfolioBar() + '<div class="flex flex-wrap items-center gap-2"><h2 class="text-[17px] font-extrabold">' + X('lessons.pageTitle') + '</h2><span class="text-[12px] text-[#6b7280]">' + X('lessons.shownOf', { shown: list.length, total: all.length }) + '</span><span class="ml-auto">' + btn(X('lessons.export'), 'toast:Exports the lessons shown to Excel, with names and context.') + '</span></div><div class="text-[12px] text-[#6b7280] mb-2">' + X('lessons.pageIntro') + '</div>' +
      '<div class="flex flex-wrap items-center gap-2 mb-3"><input data-f="q" data-r="1" value="' + esc(f.q || '') + '" placeholder="' + X('lessons.search') + '" class="' + INP + '">' + fsel('lt', [['', XT('lessons.allTypes')]].concat(['keep', 'change', 'tip'].map(function (k) { return [k, XT('lessons.type.' + k)]; }))) + fsel('ls', [['', XT('lessons.allStatuses')]].concat(['new', 'accepted', 'action', 'done', 'na'].map(function (k) { return [k, XT('lessons.st.' + k)]; }))) + fsel('lp', [['', XT('lessons.allTopics')]].concat(topics())) + fchk('lsh', X('lessons.sharedOnly')) + '</div>';
    return h + '<div class="' + CARD + ' overflow-x-auto"><table class="w-full border-collapse text-[12.5px]">' + thead([X('lessons.colDate'), X('lessons.colProject'), X('lessons.typeLabel'), X('lessons.colLesson'), X('lessons.status'), X('lessons.colContext'), X('lessons.colBy'), X('lessons.shared')]) + '<tbody>' + (list.length ? list.map(function (l) {
      var p = byNum(l.project);
      return '<tr>' + td(fmtDate(l.date)) + td(lnk(l.project, 'notes:' + l.project + ':lessons') + '<div style="max-width:170px">' + esc(p.name) + '</div>') + td(tag(X('lessons.type.' + l.type), L_TYPE[l.type]) + '<div class="text-[11.5px] text-[#4b5563] dark:text-slate-300 mt-1">' + X('lessons.topic.' + l.topic) + '</div>') + td('<div style="min-width:220px">' + esc(l.text) + '</div>') + td(lessonStatus(l) + (l.suggested && !l.shared ? '<div class="mt-1">' + tag('☆ ' + X('lessons.suggested'), TG.y) + '</div>' : '')) + td(esc(l.context), 'text-[#4b5563] dark:text-slate-300') + td(esc(l.by)) + td(isPpmTeam() ? '<button type="button" data-act="lshare:' + l.id + '" title="' + X('lessons.sharedTip') + '" style="font-size:16px;color:' + (l.shared ? '#15803d' : '#9aa3b2') + '">' + (l.shared ? '★' : '☆') + '</button>' : l.shared ? '★' : '') + '</tr>';
    }).join('') : '<tr><td colspan="8" class="p-6 text-center text-[#6b7280]">' + X('lessons.none') + '</td></tr>') + '</tbody></table></div>';
  }
  function notesLine(p) {
    var ls = lessonsOf(p.number).length, ao = actionsOf(p.number).filter(actOpen).length;
    return '<div class="mt-3 text-[12.5px]">💡 ' + (ls ? X('lessons.overviewCount', {}, ls) : X('lessons.overviewNone')) + (ao ? ' · ☑ ' + X('actions.overviewCount', {}, ao) : '') + ' ' + lnk(X('lessons.overviewShow'), 'notes:' + p.number + ':lessons') + '</div>';
  }
  function gateReview(p) {
    if (!leads(p) || p.status !== 'Running' || (S.gateSeen || {})[p.number]) return '';
    var g = p.milestones.filter(function (m) { return m.type === 'Gate' && m.actual && m.actual >= addDaysIso(DATA.today, -35); })[0]; if (!g) return '';
    var ls = lessonsOf(p.number), prev = p.phases[Math.max(0, p.phases.indexOf(p.phase) - 1)];
    return '<div class="mt-3 rounded-md border border-[#b9cbe9] bg-[#e8f0fc] dark:bg-blue-900/30 px-3 py-2 text-[12.5px]"><b>🔒 ' + X('notes.gateDone', { item: g.name, phase: prev }) + '</b> ' + X('notes.phaseSummary', { lessons: ls.length, toReview: ls.filter(function (l) { return l.status === 'new'; }).length, actions: actionsOf(p.number).filter(actOpen).length }) + '<div class="flex flex-wrap gap-2 mt-1.5">' + btn(X('notes.reviewPhase'), 'notes:' + p.number + ':lessons') + btn(X('lessons.noteOne'), 'notes:' + p.number + ':lessons') + btn(X('actions.addFollowUp'), 'notes:' + p.number + ':actions') + btn(X('lessons.dismiss'), 'gateseen:' + p.number) + '</div></div>';
  }

  // ---------- recently completed milestones ----------
  function recentMs(list, days) { var from = addDaysIso(DATA.today, -(days || 45)); return allMs(list).filter(function (m) { return m.actual && m.actual >= from; }).sort(function (a, b) { return a.actual < b.actual ? 1 : -1; }); }
  function vsBase(m) { var d = daysBetween(m.baseline, m.actual); return d === 0 ? '<span style="color:#15803d">' + X('recentMs.onTime') + '</span>' : d > 0 ? '<span style="color:#b45309">' + X('recentMs.late', {}, d) + '</span>' : '<span style="color:#15803d">' + X('recentMs.early', {}, -d) + '</span>'; }
  function recentCard(list, withP) {
    var ms = recentMs(list); if (!ms.length && withP) return '';
    return '<div class="' + CARD + ' overflow-x-auto p-3 mb-3 mt-3"><div class="font-bold text-[13px] mb-1">✔ ' + X('recentMs.title') + ' (' + ms.length + ')</div>' + (ms.length ? '<table class="w-full border-collapse text-[12.5px]">' + thead((withP ? [W('Project', 'Projekt')] : []).concat([X('recentMs.milestoneCol'), X('recentMs.completedCol'), X('recentMs.vsBaseline')])) + '<tbody>' + ms.slice(0, 8).map(function (m) { return '<tr>' + (withP ? td(lnk(m.p.number + ' ' + esc(m.p.name), 'open:' + m.p.number + ':milestones')) : '') + td((MS_ICON[m.type] || '🏁') + ' ' + esc(m.name)) + td(fmtDate(m.actual)) + td(vsBase(m)) + '</tr>'; }).join('') + '</tbody></table>' : '<div class="text-[#6b7280] text-[12.5px]">' + X('recentMs.noneRecent') + '</div>') + '</div>';
  }

  // ---------- approvals ----------
  function crPill(st) { return st === 'Approved' ? '<span class="rounded px-1.5 text-[10.5px] font-bold bg-[#e7f6ec] text-[#15803d]">🔒 Approved</span>' : st === 'Rejected' ? '<span class="rounded px-1.5 text-[10.5px] font-bold bg-[#fbe9e9] text-[#b91c1c]">🔒 ' + W('Rejected', 'Abgelehnt') + '</span>' : '<span class="rounded px-1.5 text-[10.5px] font-bold bg-[#fdf3e3] text-[#b45309]">Submitted</span>'; }
  function myApprovals() { var o = []; projects().filter(live).forEach(function (p) { p.changeRequests.forEach(function (c) { if (c.status === 'Submitted' && crApprover(p, c) === me()) o.push({ p: p, c: c }); }); }); return o; }
  function renderApprovals() {
    var l = myApprovals();
    return pageTitle(X('approvals.title'), X('approvals.subtitle')) + (l.length ? l.map(function (x) {
      var k = x.p.number + '|' + x.c.number;
      return '<div class="' + CARD + ' p-4 mb-3"><div class="flex flex-wrap items-center gap-2"><b class="text-[13.5px]">' + x.c.number + ' · ' + esc(x.c.title) + '</b>' + lnk(x.p.number + ' ' + esc(x.p.name), 'open:' + x.p.number + ':crs') + '<span class="ml-auto">' + tag(X(x.c.sendTo === 'Portfolio owner' ? 'approvals.whyOwner' : 'approvals.whySponsor'), TG.b) + '</span></div><div class="text-[11.5px] text-[#6b7280]">' + X('approvals.meta', { date: fmtDate(x.c.date), by: x.c.requestedBy, portfolio: x.p.portfolio }) + '</div><div class="my-2"><b>' + X('approvals.impact') + '</b> ' + esc(x.c.impact) + '</div>' +
        ffield(X('approvals.comment'), '<input data-f="c' + esc(k) + '" value="' + esc(S.f['c' + k] || '') + '" placeholder="' + X('approvals.commentPlaceholder') + '" class="w-full ' + INP + '">', S.f.cerr === k ? X('approvals.rejectNeedsComment') : '') + '<div class="flex justify-end gap-2 mt-2">' + btn(X('approvals.reject'), 'crno:' + esc(k)) + pbtn(X('approvals.approve'), 'crok:' + esc(k)) + '</div></div>';
    }).join('') : '<div class="' + CARD + ' p-8 text-center text-[#6b7280]">' + X('approvals.none') + '</div>');
  }

  // ---------- project requests ----------
  var RQ_ST = { Draft: TG.n, Submitted: TG.b, 'In review': TG.b, Returned: TG.a, Approved: TG.g, Rejected: TG.r, Parked: TG.n, Withdrawn: TG.n, Converted: TG.g };
  function rqState(r) { return X('requests.state.' + (r.state === 'In review' ? 'Inreview' : r.state)); }
  function rqBy(no) { return DATA.requests.filter(function (r) { return r.no === no; })[0]; }
  function rqReviewer(r) { return isPpmTeam() || ownerOf(r.portfolio) === me(); }
  function rqNeeds(r) { return ownerOf(r.portfolio) === me() && (r.state === 'Submitted' || r.state === 'In review') || r.requester === me() && r.state === 'Returned'; }
  function rqClosed(r) { return ['Rejected', 'Withdrawn', 'Converted'].indexOf(r.state) !== -1; }
  function rqWait(r) { return r.state === 'Submitted' || r.state === 'In review' ? X('requests.days', { days: daysBetween(r.on, DATA.today) }) : '—'; }
  function money(n) { return n == null || n === '' ? '—' : fmtNum(n); }
  function renderRequests() {
    var rev = getOwnedPortfolios().length > 0, T = S.rqTab || (rev ? 'review' : 'mine'), f = S.f;
    var mine = DATA.requests.filter(function (r) { return r.requester === me(); }), seen = DATA.requests.filter(function (r) { return r.state !== 'Draft' || r.requester === me(); });
    var pool = T === 'mine' ? mine : T === 'review' ? seen.filter(function (r) { return ownerOf(r.portfolio) === me(); }) : T === 'ideas' ? seen.filter(function (r) { return r.kind === 'Idea'; }) : seen.filter(function (r) { return r.kind !== 'Idea'; });
    var list = pool.filter(function (r) { return hitTxt(f.q, [r.no, r.title, r.requester, r.unit]) && (f.rs ? r.state === f.rs : f.rc || !rqClosed(r) || T === 'mine') && (!f.ru || r.urgency === f.ru) && (!f.rn || rqNeeds(r)); });
    if (T === 'ideas') list = list.slice().sort(function (a, b) { return S.ideaSort === 'new' ? (a.on < b.on ? 1 : -1) : (b.support || 0) - (a.support || 0); });
    var h = renderPortfolioBar() + '<div class="flex flex-wrap items-center gap-2 mb-1"><h2 class="text-[17px] font-extrabold">' + X(T === 'mine' ? 'requests.mineTitle' : T === 'all' ? 'requests.allTitle' : T === 'ideas' ? 'requests.ideasTitle' : 'requests.reviewTitle') + '</h2><span class="text-[12px] text-[#6b7280]">' + X('requests.shownOf', { shown: list.length, total: pool.length }) + '</span><span class="ml-auto flex flex-wrap gap-1.5">' + btn(X('requests.export'), 'toast:Exports the requests shown to Excel.') + (rev ? btn('PDF', 'toast:Creates a PDF list of the requests shown.') + btn('▶ ' + W('Present', 'Präsentieren'), 'toast:Shows the requests one by one in full screen for the review meeting.') : '') + pbtn('＋ ' + X('requests.newButton'), 'rqnew') + '</span></div>';
    h += tabsRow((rev ? [['review', X('requests.tabReview')]] : []).concat([['mine', X('requests.tabMine', { count: mine.length })], ['all', X('requests.tabAll')], ['ideas', X('requests.tabIdeas')]]), T, 'rqtab');
    h += '<div class="text-[12px] text-[#6b7280] mb-2">' + X(T === 'mine' ? 'requests.mineIntro' : T === 'review' ? 'requests.reviewIntro' : T === 'ideas' ? 'requests.ideasIntro' : 'requests.allIntroIdeas') + '</div>';
    h += '<div class="flex flex-wrap items-center gap-2 mb-3"><input data-f="q" data-r="1" value="' + esc(f.q || '') + '" placeholder="' + X('requests.search') + '" style="width:260px" class="' + INP + '">' + (T === 'ideas' ? '' : fsel('rs', [['', XT('requests.allStates')]].concat(['Submitted', 'In review', 'Returned', 'Approved', 'Parked', 'Rejected', 'Converted'].map(function (s) { return [s, XT('requests.state.' + (s === 'In review' ? 'Inreview' : s))]; }))) + fsel('ru', [['', XT('requests.allUrgency')]].concat(['High', 'Medium', 'Low'].map(function (s) { return [s, XT('requests.urgency.' + s)]; })))) + (rev ? fchk('rn', X('requests.needsMeOnly')) : '') + fchk('rc', X('requests.showClosed')) + '</div>';
    var ideas = T === 'ideas'; if (ideas) { h += '<div class="mb-3">' + ideaTools() + '</div>'; if (S.ideaView !== 'list' && list.length) return h + ideaCards(list); }
    return h + '<div class="' + CARD + ' overflow-x-auto"><table class="w-full border-collapse text-[12.5px]">' + thead([X('requests.colNo'), X('requests.f.title'), X('requests.colRequester'), X('requests.f.portfolio'), X('requests.colState'), X('requests.colWaiting')].concat(ideas ? [X('requests.colSupport')] : [X('requests.f.urgency'), X('requests.f.size'), X('requests.f.roughCost'), X('requests.f.neededBy'), X('requests.priority')])) + '<tbody>' + (list.length ? list.map(function (r) {
      return '<tr>' + td(lnk(r.no, 'rq:' + r.no)) + td((r.kind === 'Idea' ? tag('💡 ' + X('requests.ideaChip'), TG.y) + ' ' : '') + lnk(esc(r.title), 'rq:' + r.no, 'font-semibold hover:underline') + (rqNeeds(r) ? ' <span title="' + X('requests.needsYouTip') + '">' + tag(X('requests.needsYou'), TG.R) + '</span>' : '')) + td(esc(r.requester) + '<div class="text-[11px] text-[#6b7280]">' + esc(r.unit || '') + '</div>') + td(esc(r.portfolio)) + td(tag(rqState(r), RQ_ST[r.state])) + td(rqWait(r)) +
        (ideas ? td('<button type="button" data-act="rqlike:' + r.no + '" style="border:1px solid #1a4fa0;border-radius:999px;padding:2px 10px;font-weight:600;font-size:12px;' + (r.liked ? 'background:#1a4fa0;color:#fff' : 'background:#fff;color:#1a4fa0') + '">👍 ' + X(r.liked ? 'requests.supported' : 'requests.support') + ' · ' + (r.support || 0) + '</button>') : td(r.kind === 'Idea' ? '—' : X('requests.urgency.' + r.urgency)) + td(r.kind === 'Idea' ? '—' : X('requests.size.' + r.size)) + td(money(r.cost)) + td(r.needed ? fmtDate(r.needed) : '—') + td(esc(r.priority || '—'))) + '</tr>';
    }).join('') : '<tr><td colspan="11" class="p-6 text-center text-[#6b7280]">' + X(T === 'mine' ? 'requests.noneMine' : 'requests.noneReview') + '</td></tr>') + '</tbody></table></div>';
  }
  function requestModal() {
    var r = rqBy(S.rq), n = r.node && stNode(r.node), row = function (k, v) { return v ? '<div style="display:grid;grid-template-columns:190px 1fr;gap:12px;padding:7px 10px;border-bottom:1px solid #eef1f5"><span class="text-[#6b7280]">' + k + '</span><span style="white-space:pre-line">' + v + '</span></div>' : ''; };
    var pm = function (d) { return X('requests.effortWithPm', { days: d, pm: (d / 21.7).toFixed(1) }); }, eff = (r.roles || []).reduce(function (s, x) { return s + x[2]; }, 0);
    var h = '<div class="flex flex-wrap items-center gap-2 mb-2">' + (r.kind === 'Idea' ? tag('💡 ' + X('requests.ideaChip'), TG.y) : '') + tag(rqState(r), RQ_ST[r.state]) + '<span class="text-[#6b7280]">' + X('requests.byOn', { name: r.requester, date: fmtDate(r.on) }) + (rqWait(r) !== '—' ? ' · ' + X('requests.waitingDays', { days: daysBetween(r.on, DATA.today) }) : '') + '</span></div>';
    if (r.ask && r.state === 'Returned') h += '<div class="rounded-md bg-[#fff8e6] border border-[#f3dcb3] text-[#7a4a06] px-3 py-2 mb-2"><b>' + X('requests.reviewerAsks') + '</b> ' + esc(r.ask) + '</div>';
    if (r.decided) h += '<div class="mb-2"><b>' + X('requests.lastDecision') + '</b> ' + rqState(r.state === 'Converted' ? { state: 'Approved' } : r) + ' · ' + esc(r.decidedBy) + ' · ' + fmtDate(r.decided) + (r.comment ? ' · ' + esc(r.comment) : '') + '</div>';
    if (r.project) h += '<div class="mb-2">' + X('requests.becameProject') + ' ' + lnk(r.project + ' ' + esc(byNum(r.project).name), 'open:' + r.project) + '</div>';
    h += '<div class="rounded-md border border-[#e1e5eb] dark:border-slate-700">' + row(X('requests.f.portfolio'), esc(r.portfolio)) + row(X('requests.f.problem'), esc(r.problem)) + row(X('requests.f.benefit'), esc(r.benefit)) + row(X('requests.f.scope'), esc(r.scope)) + row(X('requests.f.successMeasures'), esc(r.success)) + (r.kind === 'Idea' ? row(X('requests.colSupport'), '👍 ' + (r.support || 0)) : row(X('requests.f.urgency'), X('requests.urgency.' + r.urgency)) + row(X('requests.f.size'), X('requests.size.' + r.size))) + row(X('requests.f.neededBy'), r.needed && fmtDate(r.needed)) + row(X('requests.f.roughCost'), r.cost && fmtNum(r.cost)) + row(X('requests.f.capexOpex'), r.cost && 'Capex: ' + fmtNum(r.capex || 0) + ' · ' + X('requests.f.opexIs', { amount: fmtNum(r.cost - (r.capex || 0)) })) + row(X('requests.f.mandatory'), r.mandatory && esc(r.mandatory)) + row(X('requests.f.requestingUnit'), esc(r.unit || '')) + row(X('requests.f.benefitValue'), r.value && fmtNum(r.value) + ' · ' + bType(r.vtype)) + row(X('requests.f.strategyItem'), n && esc(n.title)) + row(X('requests.f.effortDays'), eff && pm(eff)) + row(X('requests.f.rolesNeeded'), (r.roles || []).map(function (x) { return esc(x[0]) + ' · ' + (x[1] ? esc(x[1]) : X('requests.roles.anyRole')) + ' · ' + X('requests.roles.daysN', {}, x[2]); }).join('\n')) + row(X('requests.f.funding'), r.funding && X(r.funding === 'Needs budget' ? 'requests.fund.1' : 'requests.fund.0')) + row(X('requests.f.lookAgainOn'), r.look && fmtDate(r.look)) + row(X('requests.priority'), r.priority) + '</div>';
    var A = [];
    if (rqReviewer(r)) {
      if (r.state === 'Submitted') A.push(['startReview', 0]);
      if (r.state === 'Submitted' || r.state === 'In review') A.push(['return', 1], ['park', 0], ['reject', 1], ['approve', 2]);
      if (r.state === 'Parked' || r.state === 'Rejected') A.push(['reopen', 0]);
      if (r.state === 'Approved') A.push(['convert', 2]);
    }
    if (r.requester === me() && (r.state === 'Returned' || r.state === 'Draft')) A.push(['submit', 2]);
    if (r.requester === me() && !rqClosed(r) && r.state !== 'Approved') A.unshift(['withdraw', 0]);
    if (A.some(function (a) { return a[1] === 1; })) h += '<div class="mt-3">' + ffield(X('approvals.comment'), finp('rqc'), S.f.rqerr ? X('requests.commentNeeded') : '') + '</div>';
    return dialog(r.no + ' · ' + esc(r.title), h, 760, A.map(function (a) { var l = X('requests.act.' + a[0]), act = 'rqact:' + a[0]; return a[1] === 2 ? pbtn(l, act) : btn(l, act); }).join(''));
  }
  function requestForm() {
    var f = S.f, e = f.errs || {}, idea = f.kind === 'Idea', E = function (k) { return e[k] ? X('requests.err.' + k) : ''; };
    var h = '<div class="space-y-3"><div class="text-[11.5px] text-[#6b7280]">' + X('requests.privacyNoteOpen') + '</div>' + '<div><div class="text-[11.5px] font-semibold text-[#4b5563] dark:text-slate-300 mb-0.5">' + X('requests.f.kind') + '</div><div class="flex flex-wrap gap-4">' + ['Request', 'Idea'].map(function (k) { return '<label class="inline-flex items-center gap-1.5"><input type="radio" name="rqkind" data-f="kind" data-r="1" value="' + k + '" ' + ((f.kind || 'Request') === k ? 'checked' : '') + ' class="accent-[#1a4fa0]">' + X('requests.kind.' + k) + '</label>'; }).join('') + '</div><div class="text-[11.5px] text-[#6b7280]">' + X('requests.f.kindHint') + '</div></div>' +
      ffield(X('requests.f.title'), finp('title'), E('title'), 1) + ffield(X('requests.f.problem'), farea('problem', 2, X('requests.f.problemHint')), E('problem'), 1) + ffield(X('requests.f.benefit'), farea('benefit', 2, X('requests.f.benefitHint')), E('benefit'), 1) +
      '<div class="grid grid-cols-3 gap-3">' + ffield(X('requests.f.portfolio'), fsel('portfolio', [['', XT('requests.choose')]].concat(DATA.portfolios.map(function (p) { return [p, p]; }))), E('portfolio'), 1) + (idea ? '' : ffield(X('requests.f.urgency'), fsel('urgency', [['', XT('requests.choose')]].concat(['Low', 'Medium', 'High'].map(function (k) { return [k, XT('requests.urgency.' + k)]; }))), E('urgency'), 1) + ffield(X('requests.f.size'), fsel('size', [['', XT('requests.choose')]].concat(['S', 'M', 'L'].map(function (k) { return [k, XT('requests.size.' + k)]; }))), E('size'), 1)) + '</div>' +
      (idea ? '' : '<details ' + (f.more ? 'open' : '') + '><summary class="cursor-pointer font-semibold text-[#1a4fa0]">' + X('requests.moreDetails') + '</summary><div class="space-y-3 mt-2">' + ffield(X('requests.f.scope'), farea('scope')) + ffield(X('requests.f.successMeasures'), farea('success')) + '<div class="grid grid-cols-3 gap-3">' + ffield(X('requests.f.roughCost'), finp('cost', 'number')) + ffield(X('requests.f.roughCapex'), finp('capex', 'number')) + ffield(X('requests.f.neededBy'), finp('needed', 'date')) + '</div>' + ffield(X('requests.f.strategyItem'), '<select data-f="node" class="w-full ' + INP + '">' + opts([['', XT('requests.f.strategyNone')]].concat(stData().nodes.filter(function (n) { return n.nodeType !== 'Strategy'; }).map(function (n) { return [n.id, n.title]; })), f.node || '') + '</select>') + '</div></details>') + '</div>';
    return dialog(idea ? X('requests.ideaChip') : X('requests.newTitle'), h, 720, btn(X('requests.saveDraft'), 'rqsave:Draft') + pbtn(X('requests.act.submit'), 'rqsave:Submitted'));
  }
  function rqSave(state) {
    var f = S.f, e = {}, idea = f.kind === 'Idea';
    ['title'].concat(state === 'Draft' ? [] : ['problem', 'benefit', 'portfolio'], state === 'Draft' || idea ? [] : ['urgency', 'size']).forEach(function (k) { if (!String(f[k] || '').trim()) e[k] = 1; });
    if (Object.keys(e).length) { f.errs = e; return again(); }
    var no = 'REQ-' + ('00' + (DATA.requests.length + 1)).slice(-3);
    DATA.requests.unshift({ no: no, title: f.title, kind: f.kind || 'Request', requester: me(), unit: '', portfolio: f.portfolio || DATA.portfolios[0], state: state, on: DATA.today, urgency: f.urgency || 'Medium', size: f.size || 'M', problem: f.problem, benefit: f.benefit, scope: f.scope, success: f.success, cost: +f.cost || null, capex: +f.capex || 0, needed: f.needed, node: +f.node || null, support: 0 });
    S.modal = null; S.f = {}; S.page = 'requests'; S.rqTab = idea && state !== 'Draft' ? 'ideas' : 'mine'; render(); toast(no + ' · ' + XT('requests.saved'));
  }
  function rqAct(a) {
    var r = rqBy(S.rq), c = (S.f.rqc || '').trim();
    if ((a === 'return' || a === 'reject') && !c) { S.f.rqerr = 1; return again(); }
    if (a === 'convert') { S.npVal = { name: r.title, type: r.type || DATA.projects[0].type, portfolio: r.portfolio, lead: '', sponsor: ownerOf(r.portfolio), start: DATA.today, end: r.needed || '', goal: r.benefit }; S.npReq = r.no; S.npErr = null; S.modal = 'newproj'; return again(); }
    r.state = { startReview: 'In review', 'return': 'Returned', park: 'Parked', reject: 'Rejected', approve: 'Approved', reopen: 'In review', submit: 'Submitted', withdraw: 'Withdrawn' }[a];
    if (a === 'return') r.ask = c; if (a === 'approve' || a === 'reject') { r.decided = DATA.today; r.decidedBy = me(); r.comment = c; } if (a === 'submit') r.on = DATA.today;
    S.f = {}; again(); toast(r.no + ' · ' + XT('requests.state.' + (r.state === 'In review' ? 'Inreview' : r.state)));
  }

  // ---------- priority ranking (rebuilt from PpmPriorityRanking.tsx, 1.11) ----------
  var RKOPT = ['portfolio', 'state', 'health', 'phase', 'type', 'targetEnd', 'budget', 'lead', 'sponsor'], RKDEF = ['portfolio', 'state', 'health', 'phase', 'targetEnd', 'budget', 'lead'];
  var RKW = { drag: 34, rank: 86, project: 260, portfolio: 110, state: 100, health: 90, phase: 100, type: 100, targetEnd: 96, budget: 86, lead: 130, sponsor: 130, current: 84, next: 96 };
  var RKSTATES = ['Not Started', 'Running', 'On Hold', 'Closed', 'Stopped'], RKWORD = { Critical: 0, High: 1, Medium: 2, Low: 3 };
  var RKCSS = '.rk{font-size:13px;color:#1f2430}.rk h2{margin:0;font-size:18px;font-weight:700}.rk-intro{margin:4px 0 0;font-size:12.5px;color:#5b6475;max-width:900px}.rk-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0;font-size:12.5px}.rk-bar label{display:inline-flex;align-items:center;gap:4px;cursor:pointer}.rk-mut{color:#5b6475}' +
    '.rk-btn{background:#fff;color:#1f2430;border:1px solid #e1e5eb;border-radius:6px;padding:6px 11px;font-size:12.5px;cursor:pointer;white-space:nowrap}.rk-btn:hover:not(:disabled){border-color:#1a4fa0}.rk-btn:disabled{opacity:.5;cursor:default}.rk-pri{background:#1a4fa0;color:#fff;border-color:#1a4fa0;font-weight:600}.rk-on{background:#e8f0fb;border-color:#1a4fa0;color:#1a4fa0}.rk-link{color:#1a4fa0;font-size:12px;text-decoration:underline}' +
    '.rk-note{font-size:12px;background:#f4f6f9;border-radius:6px;padding:6px 10px;margin:6px 0}.rk-ok{font-size:12.5px;color:#0e7a3a;font-weight:600;margin:6px 0}.rk-hint{font-size:11.5px;color:#5b6475;margin:8px 0 0}.rk-chip{display:inline-block;border-radius:10px;padding:1px 8px;font-size:11px;font-weight:600;background:#eef1f5;color:#5b6475}' +
    '.rk-pick{position:relative}.rk-menu{position:absolute;right:0;top:calc(100% + 4px);z-index:20;background:#fff;border:1px solid #e1e5eb;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,.12);padding:8px 12px;min-width:190px;display:flex;flex-direction:column;gap:5px}.rk-menu label{white-space:nowrap}' +
    '.rk-scroll{overflow-x:auto}.rk-t{border-collapse:collapse;table-layout:fixed;font-size:12.5px;background:#fff}.rk-t th,.rk-t td{border-bottom:1px solid #e1e5eb;padding:6px 8px;text-align:left;vertical-align:middle;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rk-t th{background:#f4f6f9;font-weight:600;position:relative}.rk-t tbody tr:hover{background:#fafbfd}.rk-t tbody tr:focus-visible{outline:2px solid #1a4fa0;outline-offset:-2px}' +
    '.rk-rz{position:absolute;top:0;right:-3px;width:7px;height:100%;cursor:col-resize;touch-action:none;z-index:2}.rk-rz:hover{background:rgba(26,79,160,.35)}.rk-h{display:inline-block;padding:8px 6px;cursor:grab;color:#9aa3b2;font-size:15px;touch-action:none;user-select:none;-webkit-user-select:none}.rk-t td.rk-hc{padding:0;text-align:center}' +
    '.rk-t tr.rk-drag{opacity:.45}.rk-t tr.rk-above td{box-shadow:inset 0 3px 0 #1a4fa0}.rk-t tr.rk-below td{box-shadow:inset 0 -3px 0 #1a4fa0}.rk-t tr.rk-cut td{border-bottom:2px dashed #c2410c}.rk-n{border:1px solid transparent;border-radius:4px;padding:0 4px;font-weight:700;min-width:22px}.rk-n:hover{border-color:#e1e5eb}.rk-in{width:48px;font-size:12.5px;border:1px solid #1a4fa0;border-radius:4px;padding:1px 3px;background:#fff}' +
    '.rk-up{color:#0e7a3a;font-size:11px;font-weight:600}.rk-dn{color:#b91c1c;font-size:11px;font-weight:600}.rk-t td.rk-p{position:relative;padding-right:22px}.rk-pl{color:#1a4fa0;max-width:100%;overflow:hidden;text-overflow:ellipsis;text-align:left;display:block}.rk-x{position:absolute;right:4px;top:6px;color:#9aa3b2;font-size:11px;visibility:hidden}.rk-x:focus-visible,tr:hover .rk-x{visibility:visible}' +
    '.rk-c{display:inline-block;border-radius:10px;padding:1px 8px;font-size:11.5px;font-weight:700}.rk-ca{background:#e7f6ec;color:#0e6b34}.rk-cb{background:#e8f0fb;color:#1a4fa0}.rk-cb2{margin-left:6px;background:#fff7ed;border:1px solid #fdba74;color:#c2410c;border-radius:4px;padding:0 5px;font-size:12px}.rk-full{position:fixed;inset:0;z-index:10001;background:#fff;padding:14px 20px;overflow:auto}.rk-full .rk-t{font-size:14px}.rk-full .rk-t td{padding-top:8px;padding-bottom:8px}';
  function rkWorst(p) { var l = ['timeline', 'budget', 'resources', 'scope'].map(function (k) { return p.rag[k]; }); return l.indexOf('Red') !== -1 ? 'Red' : l.indexOf('Yellow') !== -1 ? 'Yellow' : l.indexOf('Green') !== -1 ? 'Green' : ''; }
  function rkItem(k) {
    var p = byNum(k); if (p) return { k: k, name: p.name, pf: p.portfolio, state: p.status, cur: p.priority || '', h: p, v: { portfolio: p.portfolio, state: p.status, health: rkWorst(p), phase: p.phase, type: p.type, targetEnd: p.end, budget: totalBudget(p.financials) || '', lead: p.lead, sponsor: p.sponsor } };
    var r = rqBy(k), st = r && XT('ranking.reqState', { state: W(r.state, { Approved: 'Genehmigt', 'In review': 'In Prüfung' }[r.state] || r.state) });
    return r && { k: k, name: r.title, pf: r.portfolio, state: st, cur: r.priority || '', req: r, v: { portfolio: r.portfolio, state: st, health: '', phase: '', type: r.type || '', targetEnd: r.needed || '', budget: '', lead: '', sponsor: '' } };
  }
  function rkMay(pf) { return isPpmTeam() || getOwnedPortfolios().indexOf(pf) !== -1; }
  function rkParse(v) { var m = /^([AB])(\d+)$/.exec(v || ''); return m && { c: m[1], n: +m[2] }; }
  function rkSelection() {
    var R = S.rank, pick = function (k, pf, ok) { return rkMay(pf) && (R.added.indexOf(k) !== -1 || R.out.indexOf(k) === -1 && ok); };
    return projects().filter(function (p) { return pick(p.number, p.portfolio, inScope(p) && R.states.indexOf(p.status) !== -1); }).map(function (p) { return p.number; })
      .concat(DATA.requests.filter(function (r) { return R.added.indexOf(r.no) !== -1 && rkMay(r.portfolio); }).map(function (r) { return r.no; }));
  }
  function rkStart(l) {
    var w = function (k) { var c = rkItem(k).cur; return RKWORD[c] == null ? 9 : RKWORD[c]; };
    return l.slice().sort(function (a, b) { var x = rkParse(rkItem(a).cur), y = rkParse(rkItem(b).cur); return x && y ? x.n - y.n : x ? -1 : y ? 1 : w(a) - w(b) || (a < b ? -1 : a > b ? 1 : 0); });
  }
  function rkMerge(prev, sel) { var kept = prev.filter(function (k) { return sel.indexOf(k) !== -1; }); return kept.concat(rkStart(sel.filter(function (k) { return kept.indexOf(k) === -1; }))); }
  function rkCut0(l) { var last = -1; l.forEach(function (k, i) { var r = rkParse(rkItem(k).cur); if (r && r.c === 'A') last = i; }); return last === -1 ? l.length : last + 1; }
  function rankInit() {
    var old = S.rank && S.rank.who === me() ? S.rank : {};
    S.rank = { who: me(), out: [], added: [], states: old.states || ['Not Started', 'Running', 'On Hold'], cols: old.cols || RKDEF.slice(), w: old.w || {}, sort: [], extra: null, dirty: false };
    var R = S.rank; R.list = rkStart(rkSelection()); R.cut = rkCut0(R.list); R.sel = rkSelKey();
  }
  function rkSelKey() { return S.portfolios.slice().sort().join('|') + '#' + S.rank.states.join('|'); }
  function rkSync() {
    var R = S.rank; R.sel = rkSelKey();
    if (R.dirty) { R.list = rkMerge(R.list, rkSelection()); R.cut = Math.min(R.cut, R.list.length); } else { R.list = rkStart(rkSelection()); R.cut = rkCut0(R.list); }
  }
  function rkChange(keepSort) { var R = S.rank; R.dirty = true; R.msg = R.done = null; if (!keepSort) R.sort = []; R.cut = Math.min(R.cut, R.list.length); }
  function rkMove(from, to) { var R = S.rank, l = R.list; if (to < 0 || to >= l.length || from === to) return; l.splice(to, 0, l.splice(from, 1)[0]); rkChange(); R.undo = null; again(); }
  function rkNew(i) { return (i < S.rank.cut ? 'A' : 'B') + (i + 1); }
  function rkChanges() { return S.rank.list.map(function (k, i) { return [rkItem(k), rkNew(i)]; }).filter(function (x) { return x[0].cur !== x[1]; }); }
  function rkRoundNo(h) { var m = /^Round (\d+)$/.exec(h); return m ? +m[1] : 0; }
  function rkNext() { return 1 + Math.max.apply(null, [0].concat(S.rank.extra ? S.rank.extra.headers.map(rkRoundNo) : [])); }
  function rkAddRound() {
    var R = S.rank, n = rkNext(), x = R.extra || { headers: [], values: {} }, v = {};
    R.list.forEach(function (k, i) { v[k] = x.headers.map(function (_, j) { var q = (x.values[k] || [])[j]; return q == null ? '' : q; }).concat(i + 1); });
    R.extra = { headers: x.headers.concat('Round ' + n), values: v }; return n;
  }
  function rkLast(k) { var x = S.rank.extra, at = -1, n = 0; if (!x || !x.values[k]) return null; x.headers.forEach(function (h, i) { if (rkRoundNo(h) > n) { n = rkRoundNo(h); at = i; } }); var v = at < 0 ? NaN : parseInt(x.values[k][at], 10); return isNaN(v) ? null : { round: n, rank: v }; }
  // The sample round file: the scores of the sample data, or today's order as round 1.
  function rkSample() {
    var x = setup('scoring'), l = rkStart(rkSelection()), rows;
    if (x) {
      var last = x.headers.length - 1, sc = function (k) { return (x.values[k] || [])[last] || 0; }; l.sort(function (a, b) { return sc(b) - sc(a); });
      rows = [['Rank', 'Tier', 'Project number', 'Project name'].concat(x.headers)].concat(l.map(function (k, i) { return [i + 1, i < 10 ? 'A' : 'B', k, rkItem(k).name].concat(x.values[k] || x.headers.map(function () { return ''; })); }));
    } else rows = [['Rank', 'Tier', 'Project number', 'Project name', 'Round 1']].concat(l.map(function (k, i) { return [i + 1, i < 5 ? 'A' : 'B', k, rkItem(k).name, i + 1]; }));
    return rows.map(function (r) { return r.join('\t'); }).join('\n');
  }
  function rkCheck(text) {
    var rows = String(text || '').replace(/\r/g, '').split('\n').filter(function (l) { return l.trim(); }).map(function (l) { return l.split('\t').map(function (c) { return c.trim(); }); });
    var H = (rows[0] || []).map(function (h) { return h.toLowerCase().replace(/[#:*._\-()]/g, ' ').replace(/\s+/g, ' ').trim(); }), at = function (l) { for (var i = 0; i < H.length; i++) if (l.indexOf(H[i]) !== -1) return i; return -1; };
    var num = at(['project number', 'projekt nummer', 'projektnummer', 'project no', 'project', 'number', 'nummer']), rk = at(['rank', 'rang', 'position', 'pos']), tier = at(['tier', 'stufe', 'class', 'klasse']);
    if (rows.length < 2 || num < 0) return { ok: false };
    var skip = ['project name', 'projektname', 'name', 'portfolio', 'state', 'status', 'current priority', 'priority', 'notes', 'notizen'], ex = [], sel = rkSelection(), seen = [], c = { ok: true, unknown: [], dup: [], outside: [], found: [] }, vals = {};
    H.forEach(function (h, i) { if (h && i !== num && i !== rk && i !== tier && skip.indexOf(h) === -1) ex.push(i); });
    rows.slice(1).forEach(function (r) {
      var nr = (r[num] || '').toUpperCase(); if (!nr) return; var it = rkItem(nr);
      if (!it || !rkMay(it.pf)) { c.unknown.push(nr); return; } if (seen.indexOf(nr) !== -1) { c.dup.push(nr); return; } seen.push(nr);
      if (sel.indexOf(nr) === -1) c.outside.push(nr);
      c.found.push({ k: nr, n: rk < 0 ? NaN : +r[rk], t: tier < 0 ? '' : (r[tier] || '').toUpperCase() }); vals[nr] = ex.map(function (i) { return r[i] || ''; });
    });
    if (c.found.every(function (f) { return f.n > 0; })) c.found.sort(function (a, b) { return a.n - b.n; });
    c.missing = sel.filter(function (k) { return seen.indexOf(k) === -1; });
    c.tiers = c.found.length > 0 && c.found.every(function (f, i) { return (f.t === 'A' || f.t === 'B') && !(f.t === 'A' && i && c.found[i - 1].t === 'B'); });
    if (ex.length) c.extra = { headers: ex.map(function (i) { return rows[0][i]; }), values: vals };
    return c;
  }
  function rkUse(c, addOut) {
    var R = S.rank, l = c.found.filter(function (f) { return addOut || c.outside.indexOf(f.k) === -1; });
    if (addOut) c.outside.forEach(function (k) { R.added.push(k); R.out = R.out.filter(function (x) { return x !== k; }); });
    R.undo = R.list; R.list = l.map(function (f) { return f.k; }).concat(c.missing); rkChange();
    if (c.tiers) R.cut = l.filter(function (f) { return f.t === 'A'; }).length; if (c.extra) R.extra = c.extra;
    R.msg = XT('ranking.pasteUsed', {}, R.list.length);
  }
  function rkLoad() { rankInit(); rkUse(rkCheck(rkSample()), false); S.rank.undo = null; }
  function rkColLabel(k) { return k.slice(0, 2) === 'x:' ? esc(k.slice(2)) : { portfolio: 'Portfolio', state: W('State', 'Zustand'), health: W('Health', 'Ampel'), phase: 'Phase', type: W('Type', 'Typ'), targetEnd: W('Target end', 'Geplantes Ende'), budget: X('ranking.colBudget'), lead: W('Lead', 'Leitung'), sponsor: 'Sponsor' }[k]; }
  function rkAllCols() { return RKOPT.concat(S.rank.extra ? S.rank.extra.headers.map(function (h) { return 'x:' + h; }) : []); }
  function rkCols() { var c = S.rank.cols; return rkAllCols().filter(function (k) { return k.slice(0, 2) === 'x:' ? c.indexOf('-' + k) === -1 : c.indexOf(k) !== -1; }); }
  function rkVal(x, k) { if (k.slice(0, 2) !== 'x:') return x.v[k]; var e = S.rank.extra, v = e && (e.values[x.k] || [])[e.headers.indexOf(k.slice(2))]; return v == null ? '' : v; }
  function rkCell(x, k) {
    var v = rkVal(x, k);
    if (v === '' || v == null) return '—';
    return k === 'health' ? '<span style="color:' + { Green: '#16a34a', Yellow: '#d97706', Red: '#dc2626' }[v] + '" aria-hidden="true">●</span> <span>' + v + '</span>' : k === 'targetEnd' ? fmtDate(v) : k === 'budget' ? fmtMoney(v) : esc(v);
  }
  function rkSort(k, add) {
    var R = S.rank, old = R.sort.filter(function (x) { return x.k === k; })[0], key = { k: k, d: old && old.d === 1 ? -1 : 1 };
    if (!R.sort.length && !window.confirm(XT('ranking.sortConfirm'))) return;
    var keys = add ? R.sort.filter(function (x) { return x.k !== k; }).concat(key) : [key], before = R.undo || R.list.slice();
    R.list = R.list.map(function (n, i) { return [n, i, rkItem(n)]; }).sort(function (a, b) {
      for (var i = 0; i < keys.length; i++) { var x = rkVal(a[2], keys[i].k), y = rkVal(b[2], keys[i].k), ex = x === '' || x == null, ey = y === '' || y == null; if (ex || ey) { if (ex !== ey) return ex ? 1 : -1; continue; } var c = !isNaN(x) && !isNaN(y) ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true }); if (c) return c * keys[i].d; }
      return a[1] - b[1];
    }).map(function (a) { return a[0]; });
    rkChange(true); R.sort = keys; R.undo = before; again();
  }
  function rkB(label, act, cls, ex) { return '<button type="button" data-act="' + act + '" class="rk-btn ' + (cls || '') + '" ' + (ex || '') + '>' + label + '</button>'; }
  function rkBox(act, on, label) { return '<label><input type="checkbox" data-act="' + esc(act) + '" ' + (on ? 'checked' : '') + ' class="accent-[#1a4fa0]"> <span>' + label + '</span></label>'; }
  function renderRanking() {
    var own = getOwnedPortfolios(), ppm = isPpmTeam();
    if (!ppm && !own.length) return '<div class="rk-mut">' + X('ranking.noRights') + '</div>';
    if (!S.rank || S.rank.who !== me()) rankInit(); else if (S.rank.sel !== rkSelKey()) rkSync();
    var R = S.rank, n = R.list.length, cols = rkCols(), ch = rkChanges().length, full = R.full, wd = function (k) { return R.w[k] || RKW[k] || 100; }, keys = ['drag', 'rank', 'project'].concat(cols, ['current', 'next']);
    var h = '<style>' + RKCSS + '</style>' + (full ? '' : ppm ? renderPortfolioBar() : renderPortfolioBar('', own)) + '<section class="rk' + (full ? ' rk-full' : '') + '"><h2>' + X('ranking.title') + '</h2>';
    if (!full) {
      h += '<p class="rk-intro">' + X(ppm ? 'ranking.introPpm' : 'ranking.introOwner', { example: 'A1, A2 … B7' }) + '</p><div class="rk-bar"><span class="rk-mut">' + X('ranking.states') + '</span>' + RKSTATES.map(function (s) { return rkBox('rkstate:' + s, R.states.indexOf(s) !== -1, s); }).join('') +
        '<span class="rk-mut">' + X('ranking.count', {}, n) + (R.out.length ? ' · <button type="button" class="rk-link" data-act="rkshow">' + X('ranking.excludedN', {}, R.out.length) + '</button>' : '') + '</span></div>';
      if (R.show && R.out.length) h += '<div class="rk-bar">' + R.out.map(function (k) { return '<span class="rk-chip">' + k + ' ' + esc(rkItem(k).name) + ' <button type="button" class="rk-link" data-act="rkback:' + k + '">' + X('ranking.addBack') + '</button></span>'; }).join('') + '</div>';
    }
    h += '<div class="rk-bar">' + (full ? '' : rkB('📂 ' + X('ranking.loadDraft'), 'rkopen')) + rkB('💾 ' + X('ranking.saveRound', { round: rkNext() }), 'rkround', 'rk-pri', n ? '' : 'disabled') + rkB('✂ ' + X('ranking.cutMode'), 'rkcut', R.cutMode ? 'rk-on' : '', 'aria-pressed="' + !!R.cutMode + '"') +
      (R.undo ? rkB('↶ ' + X('ranking.undoSort'), 'rkundo') : '') + rkB(full ? '✕ ' + X('ranking.exitFocus') : '⛶ ' + X('ranking.focus'), 'rkfull') + '<span style="flex:1"></span>';
    if (!full) {
      var all = DATA.requests.filter(function (r) { return (r.state === 'Approved' || r.state === 'In review') && r.portfolio; }), offer = all.filter(function (r) { return rkMay(r.portfolio) && R.list.indexOf(r.no) === -1; }), pick = R.pick || [];
      h += R.dirty ? '<button type="button" class="rk-link" data-act="rkreset">' + X('ranking.startOver') + '</button>' : '';
      if (all.length) h += '<span class="rk-pick">' + rkB('＋ ' + X('ranking.addRequests') + ' ▾', 'rkreqs', '', 'aria-expanded="' + !!R.reqs + '"') + (R.reqs ? '<div class="rk-menu">' + (offer.length ? offer.map(function (r) { return rkBox('rkreqp:' + r.no, pick.indexOf(r.no) !== -1, r.no + ' ' + esc(r.title) + ' · ' + esc(r.portfolio) + ' · ' + esc(rkItem(r.no).state)); }).join('') + rkB(X('ranking.addChosen', { count: pick.length }), 'rkreq', '', pick.length ? '' : 'disabled') : '<div class="rk-mut">' + X('ranking.noRequests') + '</div>') + '</div>' : '') + '</span>';
      h += '<span class="rk-pick">' + rkB(X('ranking.columns', { count: cols.length }) + ' ▾', 'rkcols', '', 'aria-expanded="' + !!R.pk + '"') + (R.pk ? '<div class="rk-menu">' + rkAllCols().map(function (k) { return rkBox('rkcol:' + k, cols.indexOf(k) !== -1, rkColLabel(k)); }).join('') + '<button type="button" class="rk-link" data-act="rkcolreset">' + X('ranking.resetColumns') + '</button></div>' : '') + '</span>';
      h += rkB('✔ ' + X('ranking.apply') + (ch ? ' (' + ch + ')' : ''), 'rkapply', '', (n ? '' : 'disabled ') + 'title="' + X('ranking.applyTip') + '"');
    }
    h += '</div>' + (R.msg ? '<div class="rk-note" role="status">' + esc(R.msg) + '</div>' : '') + (R.done != null ? '<div class="rk-ok" role="status">' + X('ranking.applied', {}, R.done) + '</div>' : '');
    if (!n) return h + '<div class="rk-mut">' + X('ranking.none') + '</div></section>';
    var th = function (k, label, sortable) {
      var s = R.sort.filter(function (x) { return x.k === k; })[0];
      return '<th scope="col">' + (sortable ? '<button type="button" data-rksort="' + esc(k) + '" title="' + X('ranking.sortTip') + '" style="font-weight:600">' + label + (s ? ' ' + (s.d === 1 ? '▲' : '▼') + (R.sort.length > 1 ? R.sort.indexOf(s) + 1 : '') : '<span style="color:#9aa3b2;font-weight:400" aria-hidden="true"> ⇅</span>') + '</button>' : label) + '<span class="rk-rz" data-rkrz="' + esc(k) + '" title="' + X('ranking.resizeTip') + '"></span></th>';
    };
    h += '<div class="rk-scroll"><table class="rk-t" style="width:' + keys.reduce(function (a, k) { return a + wd(k); }, 0) + 'px"><colgroup>' + keys.map(function (k) { return '<col data-rkc="' + esc(k) + '" style="width:' + wd(k) + 'px">'; }).join('') + '</colgroup><thead><tr><th scope="col" aria-label="' + X('ranking.dragCol') + '"></th>' + th('rank', X('ranking.colRank')) + th('project', W('Project', 'Projekt')) + cols.map(function (k) { return th(k, rkColLabel(k), true); }).join('') + th('current', X('ranking.colCurrent')) + th('next', X('ranking.colNew')) + '</tr></thead><tbody data-rkbody>';
    return h + R.list.map(function (k, i) {
      var x = rkItem(k), was = rkParse(x.cur), d = was ? was.n - i - 1 : null, lr = was ? null : rkLast(k), a = i < R.cut, mv, tip;
      var ud = function (d, tip) { return '<span class="' + (d > 0 ? 'rk-up' : 'rk-dn') + '" title="' + tip + '">' + (d > 0 ? '▲' : '▼') + Math.abs(d) + '</span>'; };
      if (was) mv = d ? '<span class="rk-mut" title="' + X('ranking.colCurrent') + '">(' + x.cur + ')</span> ' + ud(d, X(d > 0 ? 'ranking.upTip' : 'ranking.downTip', { n: Math.abs(d) })) : '<span class="rk-mut">–</span>';
      else if (lr) { tip = X('ranking.roundTip', { round: lr.round }); d = lr.rank - i - 1; mv = d ? '<span class="rk-mut" title="' + tip + '">(' + lr.rank + ')</span> ' + ud(d, tip) : '<span class="rk-mut" title="' + tip + '">–</span>'; }
      else mv = '<span class="rk-chip">' + X('ranking.new') + '</span>';
      return '<tr data-rk="' + i + '" tabindex="0" aria-label="' + X('ranking.rowLabel', { rank: i + 1, project: k + ' ' + x.name }) + '"' + (i === R.cut - 1 && R.cut < n ? ' class="rk-cut"' : '') + '><td class="rk-hc"><span class="rk-h" data-rkh="' + i + '" title="' + X('ranking.dragTip') + '" aria-hidden="true">⠿</span></td><td>' +
        (R.edit === i ? '<input class="rk-in" data-rkin="' + i + '" type="number" min="1" max="' + n + '" value="' + (i + 1) + '" aria-label="' + X('ranking.moveTo') + '">' : '<button type="button" class="rk-n" data-act="rkedit:' + i + '" title="' + X('ranking.moveTo') + '">' + (i + 1) + '</button>') + ' ' + mv + '</td>' +
        '<td class="rk-p"><button type="button" class="rk-pl" data-act="' + (x.req ? 'rq:' : 'open:') + k + '">' + (x.req ? '<span class="rk-chip">' + X('ranking.reqChip') + '</span> ' : '') + '<b>' + k + '</b> ' + esc(x.name) + '</button>' + (full ? '' : '<button type="button" class="rk-x" data-act="rkout:' + i + '" title="' + X('ranking.excludeTip') + '" aria-label="' + X('ranking.excludeTip') + '">✕</button>') + '</td>' +
        cols.map(function (c) { return '<td>' + rkCell(x, c) + '</td>'; }).join('') + '<td class="rk-mut">' + esc(x.cur || '—') + '</td><td><span class="rk-c ' + (a ? 'rk-ca' : 'rk-cb') + '">' + rkNew(i) + '</span>' + (R.cutMode && i < n - 1 ? '<button type="button" class="rk-cb2" data-act="rkcuthere:' + i + '" title="' + X('ranking.cutHere', { cls: 'A' }) + '" aria-label="' + X('ranking.cutHere', { cls: 'A' }) + '">✂</button>' : '') + '</td></tr>';
    }).join('') + '</tbody></table></div>' + (full ? '' : '<p class="rk-hint">' + X('ranking.help') + '</p>') + '</section>';
  }
  function rankApplyModal() {
    var ch = rkChanges();
    return dialog(X('ranking.applyTitle', { count: S.rank.list.length }), '<p class="rk-hint" style="margin-top:0">' + (ch.length ? X('ranking.applyIntro', {}, ch.length) : X('ranking.applyNothing')) + '</p>' + (ch.length ? '<ul style="max-height:320px;overflow:auto;margin:8px 0;padding-left:18px;list-style:disc">' + ch.map(function (x) { return '<li style="margin:2px 0"><b>' + x[0].k + '</b> ' + esc(x[0].name) + ': <span class="rk-mut">' + esc(x[0].cur || '—') + '</span> → <b>' + x[1] + '</b></li>'; }).join('') + '</ul><div style="display:flex;flex-direction:column;gap:3px">' + fchk('copy', X('ranking.finalCopy')) + fchk('final', '<b>' + X('ranking.finalTick') + '</b>') + '</div>' : ''), 620,
      rkB(W('Cancel', 'Abbrechen'), 'closemodal') + rkB(X('ranking.applyN', { count: ch.length }), 'rkgo', 'rk-pri', ch.length && S.f.final ? '' : 'disabled'));
  }
  function rankOpenModal() {
    var t = S.f.rkt || '', c = S.f.rkc === t && t ? rkCheck(t) : null, li = function (x) { return '<div>• ' + x + '</div>'; }, body = '<p class="rk-hint" style="margin-top:0">' + X('ranking.pasteIntro') + '</p><div class="my-2">' + rkB('📂 ' + X('ranking.openFile'), 'rkfile') + ' <span class="rk-mut">' + W('Demo: uses a sample file.', 'Demo: verwendet eine Beispieldatei.') + '</span></div><p class="rk-hint">' + X('ranking.orPaste') + '</p><textarea data-f="rkt" data-r="1" rows="8" class="w-full ' + INP + '" style="font-family:monospace;font-size:12px" aria-label="' + X('ranking.pasteTitle') + '" placeholder="' + X('ranking.pastePlaceholder') + '">' + esc(t) + '</textarea>';
    if (c && !c.ok) body += '<div style="color:#b91c1c" role="alert">' + X('ranking.pasteNoNumber') + '</div>';
    if (c && c.ok) body += '<div class="mt-2" role="status"><div>✓ ' + X('ranking.pasteFound', {}, c.found.length - c.outside.length) + '</div>' + (c.missing.length ? li(X('ranking.pasteMissing', {}, c.missing.length) + ': ' + c.missing.join(', ')) : '') + (c.unknown.length ? li(X('ranking.pasteUnknown', {}, c.unknown.length) + ': ' + esc(c.unknown.join(', '))) : '') + (c.dup.length ? li(X('ranking.pasteDuplicates', {}, c.dup.length) + ': ' + c.dup.join(', ')) : '') + (c.outside.length ? '<div>' + fchk('rkadd', X('ranking.pasteOutside', {}, c.outside.length) + ': ' + c.outside.join(', ')) + '</div>' : '') + (c.extra ? li(X('ranking.pasteExtra', { list: c.extra.headers.join(', ') })) : '') + (c.tiers ? li(X('ranking.pasteClasses')) : '') + '</div>';
    return dialog(X('ranking.pasteTitle'), body, 820, rkB(W('Cancel', 'Abbrechen'), 'closemodal') + (c ? rkB(X('ranking.pasteUse'), 'rkuse', 'rk-pri', c.ok ? '' : 'disabled') : rkB(X('ranking.pasteCheck'), 'rkcheck', 'rk-pri', t.trim() ? '' : 'disabled')));
  }
  function rkClick(k, p) {
    var R = S.rank, v = p.slice(1).join(':'), flip = function (l, x) { var i = l.indexOf(x); if (i === -1) l.push(x); else l.splice(i, 1); };
    if (k === 'rkstate') { flip(R.states, v); R.states = RKSTATES.filter(function (s) { return R.states.indexOf(s) !== -1; }); }
    else if (k === 'rkshow') R.show = !R.show;
    else if (k === 'rkback') { R.out = R.out.filter(function (x) { return x !== v; }); if (byNum(v) ? !inScope(byNum(v)) || R.states.indexOf(byNum(v).status) === -1 : true) R.added.push(v); R.list = rkMerge(R.list, rkSelection()); rkChange(true); }
    else if (k === 'rkout') { var o = R.list.splice(+v, 1)[0]; R.out.push(o); R.added = R.added.filter(function (x) { return x !== o; }); rkChange(true); }
    else if (k === 'rkopen') { S.f = { rkadd: true }; S.modal = 'rankopen'; }
    else if (k === 'rkfile') { S.f.rkt = rkSample(); S.f.rkc = S.f.rkt; }
    else if (k === 'rkcheck') S.f.rkc = S.f.rkt;
    else if (k === 'rkuse') { rkUse(rkCheck(S.f.rkt), S.f.rkadd); S.modal = null; S.f = {}; }
    else if (k === 'rkround') { var n = rkAddRound(); rkChange(true); R.msg = XT('ranking.roundSaved', { round: n, next: n + 1 }); again(); toast(W('No file is saved in the demo.', 'In der Demo wird keine Datei gespeichert.')); return true; }
    else if (k === 'rkcut') R.cutMode = !R.cutMode;
    else if (k === 'rkcuthere') { R.cut = +v + 1; rkChange(true); }
    else if (k === 'rkundo') { R.list = rkMerge(R.undo, rkSelection()); R.undo = null; rkChange(); }
    else if (k === 'rkfull') { R.full = !R.full; R.pk = R.reqs = false; }
    else if (k === 'rkreset') { if (!window.confirm(XT('ranking.startOverConfirm'))) return true; rankInit(); }
    else if (k === 'rkreqs') { R.reqs = !R.reqs; R.pick = []; }
    else if (k === 'rkreqp') flip(R.pick, v);
    else if (k === 'rkreq') { var c = R.pick.length; R.added = R.added.concat(R.pick); R.out = R.out.filter(function (x) { return R.pick.indexOf(x) === -1; }); R.list = rkMerge(R.list, rkSelection()); rkChange(true); R.reqs = false; R.pick = []; R.msg = XT('ranking.requestsAdded', { count: c }); }
    else if (k === 'rkcols') R.pk = !R.pk;
    else if (k === 'rkcol') flip(R.cols, v.slice(0, 2) === 'x:' ? '-' + v : v);
    else if (k === 'rkcolreset') { R.cols = RKDEF.slice(); R.w = {}; R.pk = false; }
    else if (k === 'rkedit') { R.edit = +v; again(); var i = ROOT.querySelector('[data-rkin]'); if (i) { i.focus({ preventScroll: true }); i.select(); } return true; }
    else if (k === 'rkapply') { S.f = { copy: true }; S.modal = 'rankapply'; }
    else if (k === 'rkgo') { if (!S.f.final) return true; var l = rkChanges(); l.forEach(function (x) { (x[0].req || x[0].h).priority = x[1]; }); R.extra = R.undo = R.msg = null; R.sort = []; R.dirty = false; R.done = l.length; S.modal = null; S.f = {}; }
    else return false;
    return again();
  }
  function rkBind(el) {
    var q = function (e, s) { return e.target.closest ? e.target.closest(s) : null; }, commit = function (t, ok) { var R = S.rank; if (!R || R.edit == null) return; var from = R.edit, to = Math.round(+t.value) - 1; R.edit = null; if (ok && isFinite(to) && Math.max(0, Math.min(R.list.length - 1, to)) !== from) rkMove(from, Math.max(0, Math.min(R.list.length - 1, to))); else again(); };
    el.addEventListener('click', function (e) { var b = q(e, '[data-rksort]'); if (b) rkSort(b.getAttribute('data-rksort'), e.shiftKey); });
    el.addEventListener('focusout', function (e) { if (e.target.hasAttribute && e.target.hasAttribute('data-rkin')) commit(e.target, true); });
    el.addEventListener('keydown', function (e) {
      var t = e.target; if (!t.hasAttribute) return;
      if (t.hasAttribute('data-rkin')) { if (e.key === 'Enter') commit(t, true); else if (e.key === 'Escape') commit(t, false); return; }
      var r = q(e, '[data-rk]'); if (!r || !e.altKey || e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault(); var i = +r.getAttribute('data-rk'), to = i + (e.key === 'ArrowUp' ? -1 : 1); rkMove(i, to); var n = ROOT.querySelector('[data-rk="' + to + '"]'); if (n) n.focus();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && S && S.page === 'ranking' && S.rank && S.rank.full) { S.rank.full = false; again(); } });
    el.addEventListener('pointerdown', function (e) {
      var g = q(e, '[data-rkh]'), z = q(e, '[data-rkrz]'), t = g || z; if (!t) return; e.preventDefault(); try { t.setPointerCapture(e.pointerId); } catch (x) { }
      var move, up, end = function (ev) { t.removeEventListener('pointermove', move); t.removeEventListener('pointerup', end); t.removeEventListener('pointercancel', end); up(ev.type === 'pointerup'); };
      if (z) {
        var k = z.getAttribute('data-rkrz'), tb = z.closest('table'), c = Array.prototype.filter.call(tb.querySelectorAll('col'), function (x) { return x.getAttribute('data-rkc') === k; })[0], w0 = parseFloat(c.style.width), t0 = parseFloat(tb.style.width), x0 = e.clientX, w = w0;
        move = function (ev) { w = Math.max(50, Math.min(600, w0 + ev.clientX - x0)); c.style.width = w + 'px'; tb.style.width = t0 + w - w0 + 'px'; }; up = function () { S.rank.w[k] = w; };
      } else {
        var from = +g.getAttribute('data-rkh'), over = from, rows = Array.prototype.slice.call(g.closest('tbody').children), box = g.closest('.rk-full') || ROOT.querySelector('.ppm-scroll') || document.documentElement;
        rows[from].classList.add('rk-drag');
        move = function (ev) {
          var n = rows.length - 1; for (var i = 0; i < rows.length; i++) { var b = rows[i].getBoundingClientRect(); if (ev.clientY < b.top + b.height / 2) { n = i; break; } }
          rows[over].classList.remove('rk-above', 'rk-below'); over = n; if (over !== from) rows[over].classList.add(from > over ? 'rk-above' : 'rk-below');
          var r = box.getBoundingClientRect(), top = Math.max(0, r.top), bot = Math.min(window.innerHeight, r.bottom); if (ev.clientY < top + 40) box.scrollBy(0, -16); else if (ev.clientY > bot - 40) box.scrollBy(0, 16);
        };
        up = function (ok) { rows[from].classList.remove('rk-drag'); rows[over].classList.remove('rk-above', 'rk-below'); if (ok && over !== from) rkMove(from, over); };
      }
      t.addEventListener('pointermove', move); t.addEventListener('pointerup', end); t.addEventListener('pointercancel', end);
    });
  }

  // ---------- benefits ----------
  function bType(t) { return X('requests.bt.' + { 'Cost saving': 0, Revenue: 1, 'Risk reduction': 2, Compliance: 3 }[t]); }
  function bState(s) { return W(s, { Expected: 'Erwartet', Realising: 'In Realisierung', Realised: 'Realisiert', 'Not realised': 'Nicht realisiert' }[s]); }
  function bLast(b) { return b.log[0]; }
  function bReal(b) { return b.log[0] && b.log[0].money || 0; }
  function bLate(b) { return b.by < DATA.today && b.state !== 'Realised' && b.state !== 'Not realised'; }
  function bPct(b) { var l = bLast(b); return l ? Math.max(0, Math.min(100, Math.round((l.v - b.base) / (b.target - b.base) * 100))) : 0; }
  function benefitsOf(id) { var sc = [id].concat(stDesc(id)); return DATA.benefits.filter(function (b) { return sc.indexOf(b.node) !== -1; }); }
  function bSum(l) { return { e: l.reduce(function (s, b) { return s + (b.expected || 0); }, 0), r: l.reduce(function (s, b) { return s + bReal(b); }, 0) }; }
  function benefitsCard(n) {
    if (n.nodeType === 'Strategy') return '';
    var l = benefitsOf(n.id), s = bSum(l), rq = DATA.requests.filter(function (r) { return r.state === 'Approved' && r.node === n.id && r.value && !r.asBenefit; });
    var h = '<div class="' + CARD + ' mb-3"><div class="flex items-start justify-between gap-2 p-4"><div><div class="font-bold text-[13px]">' + X('benefits.title') + '</div><div class="text-[11.5px] text-[#6b7280]">' + (l.length ? X('benefits.count', {}, l.length) + ' · ' + X('benefits.sumValue', { realised: stAmt(s.r), expected: stAmt(s.e) }) : X('benefits.subtitleEmpty')) + '</div></div>' + btn('+ ' + X('benefits.add'), 'toast:Add a benefit: what is measured, the unit, today\'s value, the target and the owner.') + '</div>';
    h += l.map(function (b) {
      var m = bLast(b), ex = (S.bOpen || {})[b.id], p = byNum(b.project), num = function (v) { return String(v); };
      return '<div class="px-4 py-3 border-t border-[#eef1f5] dark:border-slate-700"><div style="display:grid;grid-template-columns:minmax(190px,1.2fr) minmax(170px,1.2fr) minmax(130px,.8fr) minmax(110px,.6fr) auto;gap:14px;align-items:center"><div>' + lnk((ex ? '▾ ' : '▸ ') + esc(b.title), 'bopen:' + b.id) + '<div class="text-[11.5px] text-[#6b7280]">' + bType(b.type) + ' · ' + esc(b.owner) + '</div>' + (p ? lnk(p.number, 'open:' + p.number) : '') + '</div>' +
        '<div><span class="text-[#6b7280]">' + num(b.base) + '</span> → <b>' + (m ? num(m.v) : '…') + '</b> → ' + num(b.target) + ' ' + esc(b.unit) + '<div class="rounded-full" style="height:7px;background:#e5e9f0;margin:4px 0" title="' + X('benefits.progress', { pct: bPct(b) + '%' }) + '"><div class="rounded-full" style="height:7px;background:#2e8b57;width:' + bPct(b) + '%"></div></div><span class="text-[11.5px] text-[#6b7280]">' + (m ? X('benefits.measuredOnShort', { date: fmtDate(m.on) }) : X('benefits.notMeasured')) + '</span></div>' +
        '<div>' + (b.expected ? X('benefits.expectedShort', { value: stAmt(b.expected) }) + (bReal(b) ? '<br><b>' + X('benefits.realisedShort', { value: stAmt(bReal(b)) }) + '</b>' : '') : '—') + '</div><div>' + tag(bState(b.state), b.state === 'Realised' ? TG.g : b.state === 'Realising' ? TG.a : TG.n) + '<div class="text-[11.5px]" style="' + (bLate(b) ? 'color:#b42318;font-weight:600' : 'color:#6b7280') + '">' + X('benefits.byDate', { date: fmtDate(b.by) }) + '</div></div><div>' + pbtn(X('benefits.measureBtn'), 'bmeas:' + b.id) + '</div></div>' +
        (b.review && p ? '<div class="text-[11.5px] text-[#6b7280] mt-1">📅 ' + X('benefits.reviewPlanned', { date: fmtDate(b.review), project: b.project, closed: fmtDate(p.closedOn) }) + '</div>' : '') +
        (ex ? '<div class="mt-2 pl-4 text-[12px]">' + (b.log.length ? b.log.map(function (x) { return '<div class="py-1">' + fmtDate(x.on) + ' · <b>' + num(x.v) + ' ' + esc(b.unit) + '</b>' + (x.money ? ' · ' + X('benefits.realisedShort', { value: stAmt(x.money) }) : '') + (x.note ? ' · ' + esc(x.note) : '') + '</div>'; }).join('') : X('benefits.noMeasurements')) + '</div>' : '') + '</div>';
    }).join('');
    if (rq.length) h += '<div class="px-4 py-3 border-t border-[#eef1f5] dark:border-slate-700"><b>' + X('benefits.fromRequests') + '</b>' + rq.map(function (r) { return '<div class="flex flex-wrap items-center gap-2 mt-1.5">' + lnk(r.no, 'rq:' + r.no) + esc(r.title) + ' · ' + X('benefits.expectedShort', { value: stAmt(r.value) }) + '<span class="ml-auto">' + btn(X('benefits.addFromRequest'), 'bfrom:' + r.no) + '</span></div>'; }).join('') + '</div>';
    return h + '</div>';
  }
  function measureModal() {
    var b = DATA.benefits.filter(function (x) { return x.id === S.bId; })[0];
    return dialog(X('benefits.measureBtn') + ' · ' + esc(b.title), '<div class="space-y-3"><div class="text-[#6b7280]">' + X('benefits.baseline') + ': ' + b.base + ' ' + esc(b.unit) + ' · ' + X('benefits.targetIs', { target: b.target + ' ' + b.unit }) + (b.expected ? ' · ' + X('benefits.expectedIs', { value: stAmt(b.expected) }) : '') + '</div><div class="grid grid-cols-2 gap-3">' + ffield(X('benefits.measuredOn'), finp('bon', 'date')) + ffield(X('benefits.value') + ' (' + esc(b.unit) + ')', finp('bv', 'number'), S.f.berr && X('benefits.err.measureEmpty')) + ffield(X('benefits.realisedValue'), finp('bm', 'number')) + ffield(X('benefits.state'), '<select data-f="bs" class="w-full ' + INP + '">' + opts(['Expected', 'Realising', 'Realised', 'Not realised'].map(function (s) { return [s, bState(s)]; }), S.f.bs) + '</select>') + '</div>' + ffield(X('benefits.comment'), finp('bn', 'text', X('benefits.commentHint'))) + '</div>', 560, btn(W('Cancel', 'Abbrechen'), 'closemodal') + pbtn(X('benefits.saveMeasurement'), 'bsave'));
  }
  function benefitCoverage() {
    var rows = stData().nodes.filter(function (n) { return n.nodeType === 'Objective'; }).map(function (n) { var l = benefitsOf(n.id); return { n: n, l: l, s: bSum(l), c: stRoll(n.id).plan }; }), max = Math.max.apply(null, [1].concat(rows.map(function (r) { return r.s.e; })));
    return '<div class="' + CARD + ' p-4 mt-3"><div class="flex justify-between gap-2"><div><div class="font-bold text-[13px]">' + X('benefits.valuePerObjective') + '</div><div class="text-[11.5px] text-[#6b7280] mb-2">' + X('benefits.valuePerObjectiveHint') + '</div></div>' + btn(X('benefits.export'), 'toast:Exports all benefits and measurements to Excel.') + '</div>' + rows.map(function (r) {
      return '<div class="grid items-center gap-3 py-1.5 text-[12.5px]" style="grid-template-columns:minmax(170px,1.2fr) 2.4fr 170px 90px">' + lnk(esc(r.n.title), 'snode:' + r.n.id) + (r.l.length ? '<div class="rounded-full" style="height:12px;background:#eceef1;overflow:hidden"><div style="height:12px;background:#b7dcc3;width:' + (r.s.e / max * 100) + '%"><div style="height:12px;background:#2e8b57;width:' + (r.s.e ? r.s.r / r.s.e * 100 : 0) + '%"></div></div></div>' : '<span class="text-[#9aa3b2]">' + X('benefits.none') + '</span>') + '<span>' + (r.s.e ? X('benefits.story.ofPerYear', { realised: stAmt(r.s.r), expected: stAmt(r.s.e) }) : '') + '</span><span class="text-[#6b7280]">' + (r.c ? X('benefits.cost', { cost: stAmt(r.c) }) : '') + '</span></div>';
    }).join('') + '</div>';
  }
  function benefitStory(roots) {
    var l = []; roots.forEach(function (r) { l = l.concat(benefitsOf(r.id)); }); if (!l.length) return '<div class="text-[#6b7280]">' + X('benefits.story.none') + '</div>';
    var s = bSum(l), late = l.filter(bLate);
    return '<p class="text-[13px] mb-2">' + X('benefits.story.summary', { realisedCount: l.filter(function (b) { return b.state === 'Realised'; }).length, realised: stAmt(s.r), expected: stAmt(s.e) }, l.length) + '</p>' + roots.map(function (r) { var x = benefitsOf(r.id), t = bSum(x); return x.length ? '<div style="display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) auto;gap:10px;align-items:center;padding:5px 0;font-size:13px"><span>' + esc(r.title) + '</span><span style="height:10px;border-radius:5px;background:#b7dcc3;overflow:hidden"><span style="display:block;height:10px;background:#2e8b57;width:' + (t.e ? t.r / t.e * 100 : 0) + '%"></span></span><span>' + X('benefits.story.ofPerYear', { realised: stAmt(t.r), expected: stAmt(t.e) }) + '</span></div>' : ''; }).join('') + late.map(function (b) { return '<div class="text-[12.5px] mt-1">' + tag(X('benefits.story.late'), TG.r) + ' ' + lnk(esc(b.title), 'snode:' + b.node) + ' · ' + esc(b.owner) + ' · ' + X('benefits.byDate', { date: fmtDate(b.by) }) + '</div>'; }).join('');
  }

  // ---------- time away, units, spreadsheet-style allocation entry ----------
  function workDays(ym) { var y = +ym.slice(0, 4), m = +ym.slice(5) - 1, n = 0, d = new Date(Date.UTC(y, m, 1)); while (d.getUTCMonth() === m) { if (d.getUTCDay() % 6) n++; d.setUTCDate(d.getUTCDate() + 1); } return n; }
  function awayDays(name, ym) { return (DATA.timeAway[name] || {})[ym] || 0; }
  function capOf(name) { return S.myCap && S.myCap[name] != null ? S.myCap[name] : setup('capacity', CAP)[name] || 100; }
  function netCap(name, ym) { return Math.round(capOf(name) * (1 - Math.min(1, awayDays(name, ym) / workDays(ym)))); }
  function inUnit(pct, ym) { if (S.unit === 'days') return Math.round(pct / 100 * workDays(ym) * 2) / 2; if (S.unit === 'hours') return Math.round(pct / 100 * workDays(ym) * 8); return Math.round(pct); }
  function showUnit(pct, ym) { var v = inUnit(pct, ym); return S.unit === 'days' ? X('units.dShort', { n: v }) : S.unit === 'hours' ? X('units.hShort', { n: v }) : v + '%'; }
  function unitSeg() { return '<span role="group" aria-label="' + X('units.showIn') + '" class="inline-flex rounded-md border border-[#d5dbe4] dark:border-slate-600 overflow-hidden text-[12px] font-semibold">' + ['pct', 'days', 'hours'].map(function (u) { return '<button type="button" data-act="unit:' + u + '" class="px-3 py-1 ' + ((S.unit || 'pct') === u ? 'bg-[#1a4fa0] text-white' : 'bg-white dark:bg-slate-800') + '">' + X('units.' + u) + '</button>'; }).join('') + '</span>'; }
  function parseUnit(txt, ym) {
    var t = String(txt).trim().replace(',', '.').replace(/[%a-zA-Z.]*$/, ''); if (t === '') return 0; var n = +t; if (isNaN(n) || n < 0) return null;
    var pct = S.unit === 'days' ? n / workDays(ym) * 100 : S.unit === 'hours' ? n / 8 / workDays(ym) * 100 : n <= 0 ? 0 : n < 3 ? 1 : Math.round(n / 5) * 5;
    return pct > 100.5 ? null : pct;
  }
  function finalMonth(p) { var r = p.statusHistory.filter(function (h) { return h.submitted; })[0]; if (!r) return ''; var d = new Date(r.month + '-01T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() - 2); return d.toISOString().slice(0, 7); }
  function dkey(p, ti, ym) { return p.number + '|' + ti + '|' + ym; }
  function draftVal(p, ti, j) { var k = dkey(p, ti, WIN[j]); return S.draft && S.draft[k] != null ? S.draft[k] : allocRow(p, p.team[ti])[j] || 0; }
  function canEditMonth(p, ym) { return live(p) && ym > finalMonth(p) && ym >= p.start.slice(0, 7) && ym <= p.end.slice(0, 7); }
  function gridCell(p, ti, j, editable) {
    var ym = WIN[j], v = draftVal(p, ti, j), k = dkey(p, ti, ym), ch = S.draft && S.draft[k] != null, lock = ym <= finalMonth(p) || ended(p), edge = ym === CUR ? ' border-l-2 border-l-[#1a4fa0]' : '';
    if (lock) return '<td class="px-0.5 py-1' + edge + '" title="' + X('allocFreeze.lockedTip') + '"><div class="text-center text-[11.5px] py-2" style="background:#eceef1;color:#6b7280">' + (v ? '🔒 ' + showUnit(v, ym) : '&nbsp;') + '</div></td>';
    if (!editable || !canEditMonth(p, ym)) return '<td class="px-0.5 py-1' + edge + '"><div class="text-center text-[11.5px] font-semibold py-2" style="' + BAND[bandCls(v / 100, v)] + '">' + (v ? showUnit(v, ym) : '&nbsp;') + '</div></td>';
    return '<td class="px-0.5 py-1' + edge + '"><input data-cell="' + esc(k) + '" inputmode="decimal" autocomplete="off" aria-label="' + X('teamGrid.cellInputLabel', { personName: p.team[ti].person, month: monthLabel(ym), unit: XT('units.' + (S.unit || 'pct')) }) + '" value="' + (v ? showUnit(v, ym) : '') + '" style="width:100%;min-width:52px;text-align:center;font-size:11.5px;font-weight:600;padding:7px 0;border:1px solid transparent;border-radius:3px;' + BAND[bandCls(v / 100, v)] + (ch ? ';box-shadow:inset 0 0 0 2px #1a4fa0' : '') + '"></td>';
  }
  function saveBar() {
    var n = S.draft ? Object.keys(S.draft).length : 0; if (!n) return '';
    var k = (S.lastCell || '').split('|'), p = byNum(k[0]), to = '';
    if (p && k[2]) { var ms = WIN.filter(function (m) { return m > k[2] && m <= p.end.slice(0, 7); }); if (ms.length) to = '<label class="inline-flex items-center gap-1.5">' + X('teamGrid.copyTo') + ' <select data-copyto="1" class="' + INP + '"><option value="">' + X('teamGrid.thisMonthOnly') + '</option>' + ms.map(function (m) { return '<option value="' + m + '">' + (m === p.end.slice(0, 7) ? X('teamGrid.copyToEnd', { month: monthLabel(m) }) : X('teamGrid.untilMonth', { month: monthLabel(m) })) + '</option>'; }).join('') + '</select></label>'; }
    return '<div class="flex flex-wrap items-center gap-3 rounded-lg px-3 py-2 mt-2 text-[12.5px]" style="background:#e8f0fc;border:1px solid #b9cbe9;color:#1f2430;position:sticky;bottom:8px"><b>' + X('teamGrid.changesCount', {}, n) + '</b>' + to + '<span class="ml-auto flex gap-2">' + btn(X('teamGrid.discard'), 'allocdrop') + pbtn(X('teamGrid.saveChanges'), 'allocsave') + '</span></div>';
  }
  function setCell(inp, txt) {
    var k = inp.getAttribute('data-cell'), a = k.split('|'), ym = a[2], v = parseUnit(txt, ym), p = byNum(a[0]);
    if (v == null) { inp.style.boxShadow = 'inset 0 0 0 2px #b91c1c'; inp.title = XT(isNaN(parseFloat(txt)) ? 'teamGrid.entryInvalid' : 'teamGrid.entryTooHigh', { max: showUnit(100, ym) }); return false; }
    S.draft = S.draft || {}; var was = allocRow(p, p.team[+a[1]])[WIN.indexOf(ym)] || 0;
    if (Math.abs(v - was) < .3) delete S.draft[k]; else S.draft[k] = v;
    inp.value = v ? showUnit(v, ym) : ''; inp.title = ''; var st = BAND[bandCls(v / 100, v)]; inp.style.background = /background:([^;]+)/.exec(st)[1]; inp.style.color = /color:([^;]+)$/.exec(st)[1]; inp.style.boxShadow = S.draft[k] != null ? 'inset 0 0 0 2px #1a4fa0' : ''; S.lastCell = k; return true;
  }
  function refreshBar() {
    var b = ROOT.querySelector('[data-savebar]'); if (b) b.innerHTML = saveBar();
    ROOT.querySelectorAll('[data-tot]').forEach(function (el) { var j = +el.getAttribute('data-tot'); el.outerHTML = totCell(j); });
  }
  function myTot(j) { return myRows(me()).reduce(function (s, r) { return s + draftVal(r.p, r.ti, j); }, 0); }
  function totCell(j) { var v = myTot(j), net = netCap(me(), WIN[j]), over = v > net + .5; return '<td data-tot="' + j + '" title="' + X('myAlloc.netTip', { net: showUnit(net, WIN[j]) }) + '" class="px-1 py-1.5 text-center font-bold" style="' + BAND[bandCls(net ? v / net : 2, v)] + '">' + (v ? showUnit(v, WIN[j]) + (over ? ' <span title="' + X('myAlloc.overTip') + '">⚠</span>' : '') : '—') + '</td>'; }
  function renderMyAlloc() {
    var who = me(), rows = myRows(who), c = WIN.indexOf(CUR), s0 = Math.max(0, Math.min(WIN.length - 6, c - 1 + (S.allocOff || 0))), idx = [0, 1, 2, 3, 4, 5].map(function (k) { return s0 + k; });
    S.myFunc = S.myFunc || {}; var fn = S.myFunc[who] || (rows[0] ? fnOf(rows[0].t.role) : setup('defaultFunction', 'PMO')), cap = capOf(who);
    var sel = function (attr, val, o, label) { return '<select data-alloc="' + attr + '" aria-label="' + esc(label) + '" class="' + INP + '">' + opts(o, val) + '</select>'; };
    var h = '<div class="' + CARD + ' p-4"><div class="flex flex-wrap items-center justify-between gap-2"><div class="font-bold text-[13px]">' + X('myAlloc.title') + '</div><div class="flex items-center gap-1.5">' + unitSeg() + btn('◀', 'allocnav:-3') + btn('Today', 'allocnav:today') + btn('▶', 'allocnav:3') + '</div></div><div class="flex flex-wrap items-center gap-4 mt-2 text-[12px]"><label class="inline-flex items-center gap-1.5">' + X('myAlloc.function') + ' ' + sel('func', fn, setup('functions', FUNCS).map(function (f) { return [f, f]; }), 'Function') + '</label><label class="inline-flex items-center gap-1.5">' + X('myAlloc.available') + ' ' + sel('cap', cap, [100, 90, 80, 70, 60, 50, 40].map(function (v) { return [v, v + '%']; }), 'Available') + '</label></div>';
    if (!rows.length) return h + '<div class="text-[#6b7280] text-[12px] mt-3">You are not on any project team. Switch the demo user (top right) to see someone with allocations.</div></div>';
    if (!S.allocOpen || !rows.some(function (r) { return r.p.number === S.allocOpen; })) { var o = rows.filter(function (r) { return live(r.p); })[0]; S.allocOpen = o && o.p.number; }
    h += '<div class="text-[11.5px] text-[#6b7280] mt-2">' + X('teamGrid.gridHint') + '</div><div class="overflow-x-auto mt-2"><table class="w-full border-collapse text-[12.5px]"><thead><tr><th class="' + TH + '">Project</th><th class="' + TH + '">' + X('myAlloc.role') + '</th>' + idx.map(function (j) { return monHead(WIN[j], false); }).join('') + '</tr></thead><tbody>' + rows.map(function (r) {
      var open = S.allocOpen === r.p.number && live(r.p), closed = !live(r.p);
      return '<tr' + (open ? ' style="background:#f5f8fd"' : '') + '><td class="' + TD + '">' + lnk(r.p.number + ' ' + esc(r.p.name), 'open:' + r.p.number + ':team') + (closed ? ' ' + tag(X('myAlloc.closedTag'), TG.n) : open ? '' : ' ' + lnk('✎', 'allocopen:' + r.p.number, 'text-[#1a4fa0]')) + '</td>' + td(esc(r.t.role)) + idx.map(function (j) { return closed ? '<td class="px-0.5 py-1" title="' + X('myAlloc.closedTip') + '"><div class="text-center text-[11.5px] py-2" style="color:#6b7280;background:repeating-linear-gradient(45deg,#eceef1,#eceef1 5px,#f7f8fa 5px,#f7f8fa 10px)">' + (draftVal(r.p, r.ti, j) ? showUnit(draftVal(r.p, r.ti, j), WIN[j]) : '&nbsp;') + '</div></td>' : gridCell(r.p, r.ti, j, open); }).join('') + '</tr>';
    }).join('') + '<tr><td class="' + TD + '" colspan="2">✈ ' + X('myAlloc.timeAway') + ' <span class="text-[11px] text-[#6b7280]">(' + X('units.days') + ')</span></td>' + idx.map(function (j) { var ym = WIN[j], d = awayDays(who, ym); return '<td class="px-0.5 py-1">' + (ym >= CUR ? '<input data-away="' + ym + '" inputmode="decimal" value="' + (d || '') + '" placeholder="—" aria-label="' + X('myAlloc.awayCellLabel', { month: monthLabel(ym) }) + '" style="width:100%;min-width:52px;text-align:center;padding:6px 0;border:1px solid #d5dbe4;border-radius:4px;background:#fff;color:#1f2430">' : '<div class="text-center text-[#6b7280]">' + (d || '—') + '</div>') + '</td>'; }).join('') + '</tr><tr><td class="' + TD + ' font-bold" colspan="2">' + X('myAlloc.total', { available: showUnit(cap, CUR) }) + '</td>' + idx.map(totCell).join('') + '</tr></tbody></table></div><div data-savebar>' + saveBar() + '</div>' + legend('<40%').replace('Over 100%', X('myAlloc.overAvailable')) + '<div class="text-[11px] text-[#6b7280]">' + X('myAlloc.timeAwayTip') + '</div></div>';
    return h;
  }
  function tabTeam(p) {
    var ed = leads(p) || ownerOf(p.portfolio) === me() || isPpmTeam(), c = WIN.indexOf(CUR), fm = finalMonth(p), over = [];
    p.team.forEach(function (t) { if (over.some(function (o) { return o[0] === t.person; })) return; var tot = myTotals(t.person); for (var j = c; j < c + 3; j++) if (live(p) && tot[j] > netCap(t.person, WIN[j]) + .5) { over.push([t.person, WIN[j], tot[j], netCap(t.person, WIN[j])]); break; } });
    return '<div class="' + CARD + ' p-4 mt-4"><div class="flex flex-wrap justify-between gap-3"><div class="font-bold text-[13px]">Project Team</div>' + (ed && live(p) ? btn('+ Add Team Member', 'toast:Add a person, their role and a starting allocation for this month.', 'border-[#1a4fa0] text-[#1a4fa0]') : '') + '</div>' +
      (over.length ? '<div class="rounded-md bg-[#fff8e6] border border-[#f3dcb3] text-[#7a4a06] px-3 py-2 my-2 text-[12.5px]"><b>⚠ ' + X('resource.overTitle', { count: over.length }) + '</b>' + over.map(function (o) { return '<div>• ' + esc(o[0]) + ': ' + tr(monthLabel(o[1])) + ' ' + showUnit(o[2], o[1]) + ' <span class="opacity-80">(' + W('available ', 'verfügbar ') + showUnit(o[3], o[1]) + ')</span></div>'; }).join('') + '</div>' : '') +
      (fm ? '<div class="text-[11.5px] text-[#6b7280] mt-1">🔒 ' + X('allocFreeze.finalNote', { month: tr(fullMonth(fm)) }) + '</div>' : '') +
      '<div class="flex flex-wrap items-center justify-between gap-2 mt-2"><div class="text-[11.5px] text-[#6b7280]">' + (ed ? X('teamGrid.gridHint') : '') + '</div><div class="flex items-center gap-1.5">' + unitSeg() + '</div></div>' + legend('<40%') +
      '<div class="overflow-x-auto"><table class="w-full border-collapse text-[12.5px]"><thead><tr><th class="' + TH + ' min-w-[170px]">Person</th>' + WIN.map(function (ym) { return monHead(ym, true); }).join('') + '</tr></thead><tbody>' + p.team.map(function (t, ti) { return '<tr><td class="' + TD + '">' + person(t.person) + '<div class="text-[10.5px] text-[#6b7280] ml-6">' + esc(t.role) + '</div><div class="text-[10.5px] italic text-[#9aa3b2] ml-6">' + fnOf(t.role) + '</div></td>' + WIN.map(function (_, j) { return gridCell(p, ti, j, ed); }).join('') + '</tr>'; }).join('') + '</tbody></table></div><div data-savebar>' + saveBar() + '</div></div>';
  }
  function awayModal() {
    var a = S.away; return dialog(X('heatmap.awayLabel', { person: a[0], month: tr(monthLabel(a[1])) }), '<p class="mb-3 text-[#6b7280]">' + X('heatmap.clickToSetAway') + '</p><div style="max-width:160px">' + ffield(X('heatmap.awayListShare'), finp('ad', 'number', '0', 'min="0" step="0.5"')) + '</div>', 460, btn(W('Cancel', 'Abbrechen'), 'closemodal') + pbtn(W('Save', 'Speichern'), 'awaysave'));
  }

  // ---------- Ask AI (copies text; nothing is sent) ----------
  function aiText() {
    var A = S.ai, f = S.f, nm = f.names, L = [], since = '2026-12-18', d = fmtDate, line = function (x) { L.push('- ' + x); };
    var facts = function (p, short) {
      var B = totalBudget(p.financials), F = p.financials;
      L.push(''); L.push('## ' + p.number + ' ' + p.name);
      line(XT('askAi.f.phase') + ': ' + p.phase + ' · ' + XT('askAi.f.state') + ': ' + p.status + ' · ' + XT('askAi.f.end') + ': ' + d(p.end));
      if (nm) line(XT('askAi.f.pl') + ': ' + p.lead + ' · ' + XT('askAi.f.sponsor') + ': ' + p.sponsor);
      line(XT('askAi.f.ratingsNow') + ': ' + XT('askAi.f.schedule') + ' ' + p.rag.timeline + ', ' + XT('askAi.f.budget') + ' ' + p.rag.budget + ', ' + XT('askAi.f.resources') + ' ' + p.rag.resources + ', ' + XT('askAi.f.scope') + ' ' + p.rag.scope);
      if (p.ragReason) line(XT('askAi.f.reasons') + ': ' + p.ragReason);
      if (f.fin && B) { line(XT('askAi.fin.budget') + ': ' + fmtNum(B) + ' · ' + XT('askAi.fin.actual') + ': ' + fmtNum(F.opexActual + F.capexActual)); if (p.yearEnd) line(XT('askAi.fin.yearEnd') + ': ' + fmtNum(p.yearEnd)); }
      var ms = p.milestones.filter(function (m) { return m.actual && m.actual >= since; }).map(function (m) { return XT('askAi.ms.completed', { name: m.name, date: d(m.actual) }); }).concat(p.milestones.filter(function (m) { return !m.actual && m.forecast <= addDaysIso(DATA.today, 45); }).map(function (m) { return m.forecast < DATA.today ? XT('askAi.ms.overdue', { name: m.name, date: d(m.forecast) }) : XT('askAi.pf.due', { name: m.name, date: d(m.forecast) }); }));
      ms.forEach(line);
      p.risks.filter(function (r) { return isOpenRisk(r) && (r.rating === 'High' || r.rating === 'Critical' || r.sponsorAttention); }).forEach(function (r) { line(XT(r.type === 'Issue' ? 'askAi.issue' : 'askAi.risk') + ' (' + r.rating + '): ' + r.title + (nm && r.owner ? ' · ' + XT('askAi.r.owner') + ' ' + r.owner : '')); });
      p.changeRequests.filter(function (c) { return c.status === 'Submitted'; }).forEach(function (c) { line(c.number + ' ' + c.title + ' · ' + c.impact); });
      if (!short && f.last) line(XT('askAi.f.achievements') + ': ' + p.achievements.replace(/\*\*/g, '').replace(/^- /, '').replace(/\n- /g, '; ').replace(/\n/g, ' '));
    };
    if (A.kind === 'changed') { L.push(XT('askAi.q.introChanged', { project: A.num }), XT('askAi.q.facts', { date: d(DATA.today) })); facts(byNum(A.num)); L.push('', XT('askAi.q.changedTask', { since: d(since) }), XT('askAi.q.changedFormat')); }
    else { var l = aiList(A.kind); L.push(A.kind === 'steering' ? XT('askAi.pf.introSteering', { count: l.length }) : XT('askAi.pf.introPortfolio', { scope: getOwnedPortfolios().join(', '), count: l.length }), XT('askAi.q.facts', { date: d(DATA.today) })); l.forEach(function (p) { facts(p, true); }); L.push('', W('Task: prepare a one-page briefing: decisions needed, what is off plan and why, what went well. Name each project by its number.', 'Aufgabe: Erstelle ein einseitiges Briefing: nötige Entscheide, was vom Plan abweicht und warum, was gut lief. Nenne jedes Projekt mit seiner Nummer.')); }
    if ((f.extra || '').trim()) L.push(XT('askAi.q.extra', { text: f.extra.trim() }));
    L.push('', XT('askAi.source', { site: DATA.tenant, date: d(DATA.today) }));
    return L.join('\n');
  }
  function aiList(kind) { var own = getOwnedPortfolios(); return projects().filter(function (p) { return live(p) && inScope(p) && (kind === 'steering' ? p.sponsor === me() : own.indexOf(p.portfolio) !== -1); }); }
  function aiModal() {
    var t = aiText(), many = S.ai.kind !== 'changed', tool = { tool: W('your AI tool', 'Ihr KI-Werkzeug') };
    return dialog('✦ ' + X('askAi.title.' + (S.ai.kind === 'portfolio' ? 'portfolio' : S.ai.kind)), '<p>' + X(many ? 'askAi.introMany' : 'askAi.intro', tool) + ' ' + X('askAi.introMail', tool) + '</p><div class="flex flex-wrap gap-4 my-3">' + fchk('names', X('askAi.tick.names')) + fchk('fin', X('askAi.tick.finance')) + (many ? '' : fchk('last', X('askAi.tick.lastReport'))) + '</div>' + ffield(X('askAi.extra'), '<input data-f="extra" data-ai="1" value="' + esc(S.f.extra || '') + '" placeholder="' + X('askAi.extraPh') + '" class="w-full ' + INP + '">') + '<div class="flex justify-between mt-3 mb-1"><b>' + X('askAi.preview') + '</b><span class="text-[#6b7280]" data-aichars>' + X('askAi.chars', { count: fmtNum(t.length) }) + '</span></div><textarea readonly rows="13" data-aitext class="w-full ' + INP + '" style="font-family:ui-monospace,Menlo,monospace;font-size:11.5px">' + esc(t) + '</textarea>', 760, btn(X('askAi.close'), 'closemodal') + pbtn('⧉ ' + X('askAi.copy'), 'aicopy'));
  }

  // ---------- closure report and certificate ----------
  function months(a, b) { return Math.max(1, Math.round(daysBetween(a, b) / 30.4)); }
  function closureModal() {
    var p = byNum(S.project), T = S.clTab || 'report', ms = p.milestones, done = ms.filter(function (m) { return m.actual; }), f = p.financials, on = p.closedOn || p.end;
    var h = tabsRow([['report', X('exportDialog.preset.closure')], ['cert', X('certificate.panelTitle')]], T, 'cltab'), page = 'background:#fff;color:#1f2430;border:1px solid #d5dbe4;box-shadow:0 6px 18px rgba(20,30,60,.12)';
    if (T === 'report') {
      var row = function (k, v) { return '<tr><td style="padding:5px 10px;border-bottom:1px solid #eef1f5;color:#6b7280;width:180px">' + k + '</td><td style="padding:5px 10px;border-bottom:1px solid #eef1f5">' + v + '</td></tr>'; }, cr = function (s) { return p.changeRequests.filter(function (c) { return c.status === s; }).length; }, sec = function (t) { return '<div style="font-weight:700;color:#1a4fa0;margin:14px 0 4px">' + t + '</div>'; };
      var bs = DATA.benefits.filter(function (b) { return b.project === p.number; }), ls = lessonsOf(p.number), as = actionsOf(p.number), onT = done.filter(function (m) { return m.actual <= m.baseline; }).length;
      h += '<div style="' + page + ';padding:22px 26px"><div style="font-size:11px;letter-spacing:.08em;color:#6b7280;font-weight:700;text-transform:uppercase">' + X('export.kind.closure') + '</div><div style="font-size:19px;font-weight:800">' + p.number + ' ' + esc(p.name) + '</div><div style="color:#6b7280">' + X('closure.closedOn', { date: fmtDate(on) }) + ' · ' + esc(p.lead) + ' · ' + esc(p.sponsor) + '</div><table style="width:100%;border-collapse:collapse;margin-top:10px;font-size:12.5px"><tbody>' +
        row(X('closure.f.planned'), fmtDate(p.start) + ' → ' + fmtDate(p.end)) + row(X('closure.f.milestones'), X('closure.msDone', {}, done.length) + ' · ' + X('closure.msOnTime', {}, onT)) + row(X('closure.f.cr'), X('closure.crApproved', {}, cr('Approved')) + ' · ' + X('closure.crRejected', {}, cr('Rejected'))) + row(X('closure.f.decisions'), p.decisions.length) + row(X('closure.f.risks'), X('closure.riskClosed', {}, p.risks.length)) + row(X('closure.f.money'), X('closure.money', { actual: fmtNum(f.opexActual + f.capexActual), budget: fmtNum(totalBudget(f)) })) + row(X('closure.f.summary'), rich(p.achievements)) + '</tbody></table>' +
        sec(X('export.sec.benefits')) + (bs.length ? bs.map(function (b) { var m = bLast(b); return '<div>• <b>' + esc(b.title) + '</b>: ' + b.base + ' → ' + (m ? m.v : '…') + ' → ' + b.target + ' ' + esc(b.unit) + ' · ' + esc(b.owner) + (b.review ? ' · ' + X('closure.reviewOn', { date: fmtDate(b.review) }) : '') + '</div>'; }).join('') : X('closure.noBenefits')) + sec(X('export.sec.lessons')) + (ls.length ? ls.map(function (l) { return '<div>• ' + tag(X('lessons.type.' + l.type), L_TYPE[l.type]) + ' ' + esc(l.text) + '</div>'; }).join('') : X('closure.noLessons')) + sec(X('export.sec.actions')) + (as.length ? as.map(function (a) { return '<div>• ' + esc(a.text) + ' · ' + esc(a.owner) + ' · ' + X('actions.st.' + a.status) + '</div>'; }).join('') : X('closure.noActions')) + '</div>';
      return dialog(X('exportDialog.title', { name: p.number + ' ' + p.name }), h, 780, btn('⤓ PDF', 'toast:Creates the closure report as PDF.') + btn('⤓ PowerPoint', 'toast:Creates the closure report as PowerPoint.') + btn('⤓ Excel', 'toast:Creates a full Excel workbook of the project.'));
    }
    var sig = function (n, r) { return '<div style="flex:1"><div style="border-bottom:1px solid #1f2430;height:34px"></div><b>' + esc(n) + '</b><div style="color:#6b7280;font-size:11.5px">' + r + '</div></div>'; };
    h += '<div style="' + page + ';padding:10px"><div style="border:2px solid #1a4fa0;padding:30px 40px;text-align:center"><div style="font-size:11px;letter-spacing:.14em;color:#6b7280;text-transform:uppercase">' + esc(DATA.tenant) + '</div><div style="font-size:26px;font-weight:800;color:#1a4fa0;margin:8px 0 16px">' + X('certificate.heading') + '</div><div>' + X('certificate.certifies') + '</div><div style="font-size:20px;font-weight:800;margin:8px 0">' + esc(p.name) + '</div><div>' + X('certificate.completedOn', { date: fmtDate(on) }) + '</div><div style="margin-top:10px">' + X('certificate.ledBy') + '</div><div style="font-size:17px;font-weight:700">' + esc(p.lead) + '</div><div style="color:#6b7280;margin-top:6px">' + X('certificate.duration', { from: fmtDate(p.start), to: fmtDate(on) }, months(p.start, on)) + '</div><div style="display:flex;gap:50px;margin-top:26px;text-align:left">' + sig(p.sponsor, X('certificate.sponsor')) + sig(p.lead, X('certificate.leader')) + '</div><div style="text-align:left;font-size:11.5px;color:#6b7280;margin-top:16px">' + X('certificate.placeDateBlank') + '</div></div></div>';
    return dialog(X('exportDialog.title', { name: p.number + ' ' + p.name }), h, 780, pbtn('⤓ ' + X('certificate.download'), 'toast:Creates the certificate as PDF, one landscape page.'));
  }

  // ---------- analytics spread, search sources ----------
  function spreadLine(list, i) {
    if (i === OUTPUT_AXIS) return ''; var v = list.map(function (p) { return [scoresFor(p)[i], p.number]; }).filter(function (x) { return x[0] != null; }).sort(function (a, b) { return a[0] - b[0]; }); if (!v.length) return '';
    var lo = v.filter(function (x) { return x[0] < 60; }).length, mid = v.filter(function (x) { return x[0] >= 60 && x[0] < 80; }).length;
    return lo + mid ? '<span style="color:' + (lo ? '#b42318' : '#b45309') + '">' + [lo ? X('analytics.spreadAct', { n: lo }) : '', mid ? X('analytics.spreadWatch', { n: mid }) : '', X('analytics.spreadLowest', { v: Math.round(v[0][0]), p: v[0][1] })].filter(Boolean).join(' · ') + '</span>' : '<span class="text-[#6b7280]">' + X('analytics.spreadAllGood') + '</span>';
  }
  function search110(q, sec, row) {
    var L = DATA.lessons.filter(function (l) { return hitTxt(q, [l.text, l.project, byNum(l.project).name]); }), A = DATA.actions.filter(function (a) { return hitTxt(q, [a.text, a.owner, a.project, byNum(a.project).name]); }), R = DATA.requests.filter(function (r) { return !rqClosed(r) && (r.state !== 'Draft' || r.requester === me()) && hitTxt(q, [r.no, r.title, r.problem, r.benefit, r.requester, r.unit]); }), C = [];
    projects().filter(archiveMatch).forEach(function (p) { p.changeRequests.forEach(function (c) { if (hitTxt(q, [c.number, c.title, p.number, p.name])) C.push([p, c]); }); });
    if (q.length < 3) L = A = R = C = [];
    return { n: L.length + A.length + R.length + C.length, h: sec('Change Requests', C.length, C.slice(0, 6).map(function (x) { return row('open:' + x[0].number + ':crs', crPill(x[1].status), x[1].number + ' - ' + esc(x[1].title), x[0].number); }).join('')) + sec(X('requests.navLabel'), R.length, R.slice(0, 6).map(function (r) { return row('rq:' + r.no, tag(rqState(r), RQ_ST[r.state]), r.no + ' - ' + esc(r.title), esc(r.requester)); }).join('')) + sec(X('lessons.sourceLabel'), L.length, L.slice(0, 6).map(function (l) { return row('notes:' + l.project + ':lessons', '💡', esc(l.text), l.project); }).join('')) + sec(X('actions.pageTitle'), A.length, A.slice(0, 6).map(function (a) { return row('notes:' + a.project + ':actions', '☑', esc(a.text), a.project + ' · ' + esc(a.owner)); }).join('')) };
  }

  // ---------- needs you: the 1.10 items ----------
  function needs110(items) {
    projects().filter(live).forEach(function (p) {
      var lim = addDaysIso(DATA.today, 7), n = actionsOf(p.number).filter(function (a) { return actOpen(a) && (a.owner === me() && a.due <= lim || leads(p) && a.due < DATA.today); }).length;
      if (n) items.push({ k: 'actionsDue', n: n, p: p });
      var l = p.lead === me() ? lessonsOf(p.number).filter(function (x) { return x.status === 'new'; }).length : 0; if (l) items.push({ k: 'lessonsToReview', n: l, p: p });
    });
    DATA.benefits.forEach(function (b) { if (b.owner === me() && bLate(b)) items.push({ k: 'benefitToMeasure', n: 1, p: byNum(b.project), node: b.node, title: b.title }); });
  }

  // ---------- events of the new screens; true = handled ----------
  function again() { S._keepScroll = true; render(); return true; }
  var MODAL110 = { notes: notesModal, request: requestModal, rqform: requestForm, rankapply: rankApplyModal, rankopen: rankOpenModal, measure: measureModal, away: awayModal, ai: aiModal, closure: closureModal, awaylist: awayListModal, rqwho: supportersModal };
  function click110(k, p, a) {
    if (k.slice(0, 2) === 'rk') return rkClick(k, p);
    var find = function (l, id) { return l.filter(function (x) { return String(x.id) === String(id); })[0]; };
    if (k === 'none') return true;
    if (k === 'notes') { openNotes(p[1], p[2]); return again(); }
    if (k === 'notestab') { S.notes.tab = p[1]; S.f = {}; return again(); }
    if (k === 'lsave') { if (!(S.f.text || '').trim()) { S.f.err = X('lessons.emptyError'); return again(); } var pj = byNum(S.notes.num); DATA.lessons.unshift({ id: Date.now(), project: pj.number, type: S.f.type || 'tip', topic: S.f.topic || 0, text: S.f.text.trim(), status: 'new', context: pj.phase + ' · ' + (TABS.filter(function (t) { return t[0] === S.tab; })[0] || TABS[0])[1].replace('&amp;', '&'), by: me(), date: DATA.today }); S.f = {}; again(); toast(XT('lessons.saved')); return true; }
    if (k === 'lrev') { S.rev = +p[1] || null; S.f = {}; return again(); }
    if (k === 'lrevsave') { var l = find(DATA.lessons, p[1]), st = S.f.rst || (l.status === 'new' ? 'accepted' : l.status), er = ''; if (st === 'action') er = newAction(l.project, true); if (st === 'na' && !(S.f.rreason || '').trim()) er = X('lessons.needReason'); if (er) { S.f.rerr = er; return again(); } l.status = st; l.reason = st === 'na' ? S.f.rreason : ''; if (S.f.rsug) l.suggested = true; S.rev = null; S.f = {}; return again(); }
    if (k === 'lshare') { var ls = find(DATA.lessons, p[1]); ls.shared = !ls.shared; return again(); }
    if (k === 'ldel') { DATA.lessons = DATA.lessons.filter(function (x) { return String(x.id) !== p[1]; }); return again(); }
    if (k === 'asave') { var e1 = newAction(S.notes.num); if (e1) S.f.err = e1; else S.f = {}; return again(); }
    if (k === 'adone') { find(DATA.actions, p[1]).status = 'done'; return again(); }
    if (k === 'gateseen') { S.gateSeen = S.gateSeen || {}; S.gateSeen[p[1]] = 1; return again(); }
    if (k === 'crok' || k === 'crno') { var kk = a.slice(5), kp = kk.split('|'), pr = byNum(kp[0]), c = pr.changeRequests.filter(function (x) { return x.number === kp[1]; })[0]; if (k === 'crno' && !(S.f['c' + kk] || '').trim()) { S.f.cerr = kk; return again(); } c.status = k === 'crok' ? 'Approved' : 'Rejected'; S.f = {}; again(); toast(XT(k === 'crok' ? 'approvals.approvedMsg' : 'approvals.rejectedMsg', { cr: c.number, project: pr.number })); return true; }
    if (k === 'rq') { S.rq = p[1]; S.f = {}; S.modal = 'request'; return again(); }
    if (k === 'rqtab') { S.rqTab = p[1]; S.f = {}; return again(); }
    if (k === 'rqnew') { S.f = {}; S.modal = 'rqform'; return again(); }
    if (k === 'rqsave') { rqSave(p[1]); return true; }
    if (k === 'rqact') { rqAct(p[1]); return true; }
    if (k === 'rqlike') { var r = rqBy(p[1]); r.liked = !r.liked; r.support = (r.support || 0) + (r.liked ? 1 : -1); return again(); }
    if (k === 'bopen') { S.bOpen = S.bOpen || {}; S.bOpen[p[1]] = !S.bOpen[p[1]]; return again(); }
    if (k === 'bmeas') { S.bId = +p[1]; var b0 = find(DATA.benefits, p[1]); S.f = { bon: DATA.today, bs: b0.state }; S.modal = 'measure'; return again(); }
    if (k === 'bsave') { var b = find(DATA.benefits, S.bId); if (S.f.bv == null || S.f.bv === '') { S.f.berr = 1; return again(); } b.log.unshift({ on: S.f.bon || DATA.today, v: +S.f.bv, money: S.f.bm ? +S.f.bm : bReal(b), note: S.f.bn || '' }); b.state = S.f.bs || b.state; S.bOpen = S.bOpen || {}; S.bOpen[b.id] = true; S.modal = null; S.f = {}; return again(); }
    if (k === 'bfrom') { var q = rqBy(p[1]); q.asBenefit = true; DATA.benefits.push({ id: 900 + DATA.benefits.length, node: q.node, title: q.title, type: q.vtype, owner: q.requester, unit: '%', base: 0, target: 100, by: q.needed || '2027-12-31', expected: q.value, project: q.project || '', state: 'Expected', log: [] }); return again(); }
    if (k === 'unit') { S.unit = p[1]; return again(); }
    if (k === 'allocopen') { S.allocOpen = p[1]; return again(); }
    if (k === 'allocdrop') { S.draft = null; return again(); }
    if (k === 'allocsave') { Object.keys(S.draft || {}).forEach(function (x) { var z = x.split('|'), t = byNum(z[0]).team[+z[1]]; t.edit = t.edit || {}; t.edit[z[2]] = S.draft[x]; }); S.draft = null; again(); toast(XT('requests.saved')); return true; }
    if (k === 'away') { S.away = [p[1], p[2]]; S.f = { ad: awayDays(p[1], p[2]) || '' }; S.modal = 'away'; return again(); }
    if (k === 'awaysave') { setAway(S.away[0], S.away[1], S.f.ad); S.modal = null; return again(); }
    if (k === 'ai') { S.ai = { kind: p[1], num: p[2] }; S.f = { names: true, fin: p[1] !== 'changed', last: true }; S.modal = 'ai'; return again(); }
    if (k === 'aicopy') { var tx = ROOT.querySelector('[data-aitext]'), ok = function () { toast(XT('askAi.copied', { tool: W('your AI tool', 'Ihr KI-Werkzeug') })); }, no = function () { tx.select(); toast(XT('askAi.copyFailed')); }; if (navigator.clipboard) navigator.clipboard.writeText(tx.value).then(ok, no); else no(); return true; }
    if (k === 'closure') { S.clTab = 'report'; S.modal = 'closure'; return again(); }
    if (k === 'cltab') { S.clTab = p[1]; return again(); }
    return false;
  }
  function setAway(n, ym, v) { var d = parseFloat(String(v).replace(',', '.')); d = isNaN(d) ? 0 : Math.max(0, Math.min(workDays(ym), Math.round(d * 2) / 2)); DATA.timeAway[n] = DATA.timeAway[n] || {}; DATA.timeAway[n][ym] = d; }
  function form110(e) { // input + change of data-f fields
    var t = e.target, k = t.getAttribute && t.getAttribute('data-f'); if (!k) return false;
    if (t.type === 'radio' && !t.checked) return true;
    var v = t.type === 'checkbox' ? t.checked : t.value, txt = t.tagName === 'TEXTAREA' || t.tagName === 'INPUT' && t.type !== 'checkbox' && t.type !== 'radio';
    if (S.f[k] === v) return true; S.f[k] = v;
    if (t.getAttribute('data-ai')) { var x = aiText(); ROOT.querySelector('[data-aitext]').value = x; ROOT.querySelector('[data-aichars]').textContent = XT('askAi.chars', { count: fmtNum(x.length) }); return true; }
    if (t.getAttribute('data-r')) { var pos = txt ? t.selectionStart : null, mod = ROOT.querySelector('[role=dialog]'), top = mod && mod.parentNode.scrollTop, det = ROOT.querySelector('details'); if (det) S.f.more = det.open; again(); var n = ROOT.querySelector('[data-f="' + k + '"]' + (t.type === 'radio' ? '[value="' + t.value + '"]' : '')); if (n) { n.focus({ preventScroll: true }); if (pos != null) n.setSelectionRange(pos, pos); } var m2 = ROOT.querySelector('[role=dialog]'); if (m2 && top) m2.parentNode.scrollTop = top; }
    return true;
  }
  function bind110(el) {
    el.addEventListener('change', function (e) {
      var t = e.target; if (!t.getAttribute) return;
      if (t.getAttribute('data-cell')) { if (setCell(t, t.value)) refreshBar(); }
      else if (t.getAttribute('data-away')) { setAway(me(), t.getAttribute('data-away'), t.value); again(); }
      else if (t.getAttribute('data-copyto') && t.value) { var a = S.lastCell.split('|'), v = S.draft[S.lastCell]; if (v == null) return; WIN.forEach(function (m) { if (m > a[2] && m <= t.value && canEditMonth(byNum(a[0]), m)) S.draft[a[0] + '|' + a[1] + '|' + m] = v; }); again(); }
    });
    var cells = function () { return Array.prototype.slice.call(el.querySelectorAll('[data-cell]')); };
    el.addEventListener('focusin', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-cell')) e.target.select(); });
    el.addEventListener('keydown', function (e) {
      var t = e.target, k = t.getAttribute && t.getAttribute('data-cell'); if (!k) return;
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); setCell(t, t.value); if (S.draft && Object.keys(S.draft).length) click110('allocsave', []); return; }
      var all = cells(), i = all.indexOf(t), n = null, a = k.split('|'), end = t.selectionStart === t.value.length, start = t.selectionEnd === 0, whole = t.selectionStart === 0 && end;
      if (e.key === 'ArrowRight' && (end || whole)) n = all[i + 1]; else if (e.key === 'ArrowLeft' && (start || whole)) n = all[i - 1];
      else if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === 'ArrowUp') { var col = all.filter(function (c) { return c.getAttribute('data-cell').split('|')[2] === a[2]; }); n = col[col.indexOf(t) + (e.key === 'ArrowUp' ? -1 : 1)]; if (!n && e.key === 'Enter') n = all[i + 1]; }
      if (n) { e.preventDefault(); n.focus(); } else if (e.key === 'Enter') t.blur();
    });
    el.addEventListener('paste', function (e) {
      var t = e.target, k = t.getAttribute && t.getAttribute('data-cell'), tx = e.clipboardData && e.clipboardData.getData('text'); if (!k || !tx || !/[\t\n]/.test(tx.trim())) return;
      e.preventDefault(); var all = cells(), keys = []; all.forEach(function (c) { var r = c.getAttribute('data-cell').split('|').slice(0, 2).join('|'); if (keys.indexOf(r) === -1) keys.push(r); });
      var a = k.split('|'), r0 = keys.indexOf(a[0] + '|' + a[1]), c0 = WIN.indexOf(a[2]);
      tx.replace(/\r/g, '').replace(/\n$/, '').split('\n').forEach(function (ln, r) { ln.split('\t').forEach(function (v, c) { var key = keys[r0 + r] + '|' + WIN[c0 + c], x = all.filter(function (q) { return q.getAttribute('data-cell') === key; })[0]; if (x) setCell(x, v); }); }); refreshBar();
    });
    rkBind(el);
  }

  // ---------- Team workload (was: Heatmap): %/days/hours, time away, net availability ----------
  function renderHeatmap() {
    var ppl = {}, off = S.hmOff || 0, first = Math.max(0, Math.min(WIN.length - 8, WIN.indexOf(CUR) - 1 + off)), idx = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return first + i; });
    projects().filter(function (p) { return inScope(p) && (p.status === 'Running' || p.status === 'Not Started'); }).forEach(function (p) { p.team.forEach(function (t) { var e = ppl[t.person] = ppl[t.person] || { role: t.role, m: WIN.map(function () { return 0; }), br: WIN.map(function () { return []; }) }; allocRow(p, t).forEach(function (v, i) { e.m[i] += v; if (v) e.br[i].push(p.number + ' ' + p.name + ' · ' + t.role + ': ' + showUnit(v, WIN[i])); }); }); });
    var names = Object.keys(ppl).filter(function (n) { return (!S.f.hf || fnOf(ppl[n].role) === S.f.hf) && (!S.myTeam || myFns().indexOf(fnOf(ppl[n].role)) !== -1); }).sort(), ed = isPpmTeam();
    var cell = function (v, c, j, tip, n) {
      var ym = WIN[j], d = n ? awayDays(n, ym) : 0, can = n && ed && ym >= CUR, edge = ym === CUR ? ' border-l-2 border-l-[#1a4fa0]' : '';
      var full = (tip || '') + (d ? '\n' + XT('heatmap.awayTip', { days: d, total: workDays(ym), pct: Math.round(d / workDays(ym) * 100) }) : '') + (can ? '\n' + XT('heatmap.clickToSetAway') : '');
      var inner = '<span>' + (v ? showUnit(v, ym) + (v > c + .5 ? ' ⚠' : '') : '&nbsp;') + '</span>' + (d ? '<span style="display:block;font-size:10px;font-weight:600">✈ ' + X('heatmap.awayShort', { days: d }) + '</span>' : ''), st = 'display:block;width:100%;min-height:36px;text-align:center;font-size:11.5px;font-weight:600;padding:' + (d ? '3px' : '9px') + ' 0;' + BAND[bandCls(c ? v / c : v ? 2 : 0, v)];
      return '<td class="px-0.5 py-0.5' + edge + '">' + (can ? '<button type="button" data-act="away:' + esc(n) + ':' + ym + '" title="' + esc(full) + '" style="' + st + '">' + inner + '</button>' : '<div title="' + esc(full) + '" style="' + st + '">' + inner + '</div>') + '</td>';
    };
    var personRow = function (n) { var e = ppl[n]; return '<tr><td class="' + TD + '">' + person(n) + '<div class="text-[10.5px] text-[#6b7280] ml-6">' + fnOf(e.role) + ' · ' + '<span title="' + X('heatmap.capacityTip') + '">' + X('heatmap.capacityPct', { pct: capOf(n) }) + '</span>' + '</div></td>' + idx.map(function (j) { return cell(e.m[j], netCap(n, WIN[j]), j, n + ' · ' + monthLabel(WIN[j]) + ': ' + showUnit(e.m[j], WIN[j]) + '\n' + e.br[j].join('\n'), n); }).join('') + '</tr>'; };
    var group = S.hmGroup !== false, body = '';
    if (group) {
      var fns = {}; names.forEach(function (n) { (fns[fnOf(ppl[n].role)] = fns[fnOf(ppl[n].role)] || []).push(n); });
      Object.keys(fns).sort().forEach(function (fn) {
        var l = fns[fn];
        body += '<tr><td colspan="' + (idx.length + 1) + '" class="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[.06em] text-[#6b7280] bg-[#f7f8fa] dark:bg-slate-700/40">▾ ' + fn + ' (' + l.length + ')' + (setup('managers', MANAGERS)[fn] ? '<span style="margin-left:12px;font-weight:600;text-transform:none;letter-spacing:0">' + X('heatmap.managerIs', { name: setup('managers', MANAGERS)[fn] }) + '</span>' : '') + '</td></tr>' + l.map(personRow).join('') + '<tr class="bg-[#f7f8fa] dark:bg-slate-700/40"><td class="' + TD + ' font-bold text-[11.5px]">' + fn + W(' subtotal', ': Zwischentotal') + '</td>' + idx.map(function (j) { return cell(l.reduce(function (s, n) { return s + ppl[n].m[j]; }, 0), l.reduce(function (s, n) { return s + netCap(n, WIN[j]); }, 0), j, ''); }).join('') + '</tr>';
      });
    } else body = names.map(personRow).join('');
    return renderPortfolioBar() + '<div class="flex flex-wrap items-start justify-between gap-3 mt-1"><div>' + pageTitle(X('workload.nameTeam'), X('heatmap.subtitleShort')) + '</div><div class="flex flex-wrap items-center gap-1.5">' + unitSeg() + btn('◀', 'hmnav:-3') + btn('Today', 'hmnav:0') + btn('▶', 'hmnav:3') + (myFns().length ? (S.myTeam ? pbtn : btn)('👥 ' + X('heatmap.myTeam'), 'myteam') : '') + btn('✈ ' + X('heatmap.awayListButton'), 'awaylist') + btn('⬇ Export to Excel', 'toast:Exports the current view with the per-project breakdown.') + '</div></div>' +
      '<div class="flex flex-wrap items-center gap-3 text-[12px] mt-2">' + fsel('hf', [['', W('All functions', 'Alle Funktionen')]].concat(setup('functions', FUNCS).map(function (f) { return [f, f]; })), 'Function') + '<label class="inline-flex items-center gap-1.5"><input type="checkbox" data-act="hmgroup" ' + (group ? 'checked' : '') + ' class="accent-[#1a4fa0]">Group by Function (with subtotals)</label></div>' + legend('<40% of capacity') +
      '<div class="' + CARD + ' overflow-x-auto"><table class="w-full border-collapse text-[12.5px]"><thead><tr><th class="' + TH + ' min-w-[170px]">Person</th>' + idx.map(function (j) { return monHead(WIN[j], false); }).join('') + '</tr></thead><tbody>' + body + '</tbody></table></div>';
  }
  function awayListModal() {
    var rows = []; Object.keys(DATA.timeAway).forEach(function (n) { Object.keys(DATA.timeAway[n]).forEach(function (m) { var d = DATA.timeAway[n][m]; if (d && (m >= CUR || S.f.past)) rows.push([m, n, d]); }); }); rows.sort(function (a, b) { return a[0] + a[1] < b[0] + b[1] ? -1 : 1; });
    var fn = function (n) { var r = ''; projects().forEach(function (p) { p.team.forEach(function (t) { if (t.person === n) r = fnOf(t.role); }); }); return r; };
    return dialog(X('heatmap.awayListTitle'), '<div class="mb-2">' + fchk('past', X('heatmap.awayListPast')) + '</div><table class="w-full border-collapse">' + thead([X('heatmap.awayListMonth'), X('heatmap.awayListPerson'), X('heatmap.awayListFunction'), X('heatmap.awayListShare')]) + '<tbody>' + rows.map(function (r) { return '<tr>' + td(monthLabel(r[0])) + td(esc(r[1])) + td(fn(r[1])) + td(X('heatmap.awayOfDays', { days: r[2], total: workDays(r[0]) })) + '</tr>'; }).join('') + '</tbody></table><p class="text-[11.5px] text-[#6b7280] mt-2">' + X('heatmap.awayListNote') + '</p>', 620, btn(W('Close', 'Schliessen'), 'closemodal'));
  }

  // ---------- render + events ----------
  function render() {
    var body = { allProjects: renderAllProjects, myProjects: renderMyProjects, myPortfolio: renderMyPortfolio, search: renderSearch, project: renderProject, milestones: renderMilestones, risks: renderRisks, approvals: renderApprovals, requests: renderRequests, lessons: renderLessons, ranking: renderRanking, analytics: renderAnalytics, heatmap: renderHeatmap, strategy: renderStrategy }[S.page] || renderMyProjects;
    var scroll = ROOT.querySelector('.ppm-scroll'), st = scroll ? scroll.scrollTop : 0;
    var focusKey = document.activeElement && ROOT.contains(document.activeElement) ? document.activeElement.getAttribute('data-input') : null;
    ROOT.innerHTML = renderChrome('<div class="pt-2">' + renderTopNav() + body() + '</div>');
    translateTree(ROOT);
    var sc = ROOT.querySelector('.ppm-scroll'); if (sc && S._keepScroll) sc.scrollTop = st; S._keepScroll = false;
    if (focusKey) { var el = ROOT.querySelector('[data-input="' + focusKey + '"]'); if (el) { el.focus(); var v = el.value; if (el.setSelectionRange) el.setSelectionRange(v.length, v.length); } }
  }
  function toast(msg) { var t = ROOT.querySelector('[data-toast]'); if (!t) return; t.textContent = 'Demo · ' + tr(msg); t.style.opacity = '1'; clearTimeout(toast._t); toast._t = setTimeout(function () { t.style.opacity = '0'; }, 2600); }
  function switchPersona(name) {
    var p = (DATA.personas || []).filter(function (x) { return x.name === name; })[0];
    if (!p) return;
    S.f = {}; S.modal = null; S.rqTab = null; S.draft = null; S.allocOpen = null; DATA.currentUser = { name: p.name, initials: p.initials, role: p.role };
    if (S.page === 'myPortfolio' && !isPortfolioManager()) {
      S.page = 'myProjects';
    }
    S.portfolios = [];
    S._keepScroll = false;
    toast('Switched demo user to ' + p.name + ' (' + p.label + ')');
    render();
  }
  function go(page, num, tab) {
    if (page === 'myPortfolio' && !isPortfolioManager()) {
      page = 'myProjects';
    }
    if (page !== 'project') S.flip = null;
    S.page = page; S.f = {}; S.reportsOpen = S.newOpen = S.badgeOpen = false; if (page !== 'heatmap') S.myTeam = false; S.userMenuOpen = false; S.modal = null;
    if (num) { S.project = num; S.tab = tab || 'overview'; S.riskCell = null; }
    if (page !== 'project') S.overviewTab = 'overview';
    if (page === 'strategy' && S.stView === 'detail' && !num) { S.stView = 'map'; S.stNode = null; }
    render();
  }
  function onClick(e) {
    var t = e.target.closest('[data-act]');
    if (!t || !ROOT.contains(t)) {
      if (e.target.closest('[data-menu]')) return;
      if (S.newOpen || S.badgeOpen) { S.newOpen = S.badgeOpen = false; render(); }
      if (S.reportsOpen || S.userMenuOpen) {
        S.reportsOpen = false;
        S.userMenuOpen = false;
        render();
      }
      return;
    }
    var a = t.getAttribute('data-act'), p = a.split(':'), k = p[0];
    if (t.tagName === 'A') e.preventDefault();
    if (k === 'overlay' && e.target !== t) return;
    if (k === 'closemodal' || k === 'overlay') { S.modal = null; if (['myProjects', 'project', 'strategy'].indexOf(S.page) !== -1) S.f = {}; S._keepScroll = true; render(); return; }
    if (click111(k, p, a) || click110(k, p, a)) return;
    if (k === 'hmnav') { S.hmOff = +p[1] ? (S.hmOff || 0) + +p[1] : 0; S.hmOff = Math.max(-4, Math.min(3, S.hmOff)); return again(); }
    if (k === 'awaylist') { S.modal = 'awaylist'; return again(); }
    if (k === 'go') return go(p[1]);
    if (k === 'open') { S.flip = null; return go('project', p[1], p[2]); }
    if (k === 'flipstart') { var fl = (t.getAttribute('data-nums') || '').split('|').filter(Boolean); if (!fl.length) return; S.flip = { list: fl, i: 0, from: S.page }; return go('project', fl[0], 'overview'); }
    if (k === 'flip') { return flipTo(S.flip ? S.flip.i + (+p[1]) : 0); }
    if (k === 'flipend') { return flipEnd(); }
    if (k === 'tab') { S.tab = p[1]; S.riskCell = null; S._keepScroll = true; return render(); }
    if (k === 'hview') { S.histView = p[1]; S._keepScroll = true; return render(); }
    if (k === 'hmgroup') { S.hmGroup = S.hmGroup === false; S._keepScroll = true; return render(); }
    if (k === 'otab') { S.overviewTab = p[1]; S._keepScroll = true; return render(); }
    if (k === 'expand') { e.stopPropagation(); S.expanded[p[1]] = !S.expanded[p[1]]; S._keepScroll = true; return render(); }
    if (k === 'view') { S.view = p[1]; S._keepScroll = true; return render(); }
    if (k === 'reports') { S.reportsOpen = !S.reportsOpen; S.userMenuOpen = false; S._keepScroll = true; return render(); }
    if (k === 'toggle-user-menu') { S.userMenuOpen = !S.userMenuOpen; S.reportsOpen = false; S.newOpen = S.badgeOpen = false; S._keepScroll = true; return render(); }
    if (k === 'org') return switchOrg(p[1]);
    if (k === 'guide') { S.modal = 'guide'; S.userMenuOpen = S.newOpen = S.badgeOpen = S.reportsOpen = false; S._keepScroll = true; return render(); }
    if (k === 'gd') return guideGo(+p[1]);
    if (k === 'set-persona') { S.userMenuOpen = false; return switchPersona(p[1]); }
    if (k === 'zoom') { var z = +p[1]; S.zoom = z === 0 ? 100 : Math.max(90, Math.min(150, S.zoom + z)); S._keepScroll = true; return render(); }
    if (k === 'about') { S.modal = 'about'; S._keepScroll = true; return render(); }
    if (k === 'healthmodal') { S.modal = 'health'; S._keepScroll = true; return render(); }
    if (k === 'riskatt') { S.riskAttention = !S.riskAttention; S.riskCell = null; S._keepScroll = true; return render(); }
    if (k === 'cell') { S.riskCell = p[1] === 'clear' ? null : [p[1], p[2]]; S._keepScroll = true; return render(); }
    if (k === 'needsall') { S.needsAll = !S.needsAll; S._keepScroll = true; return render(); }
    if (k === 'toggle-closed-pf') { S.showClosedPf = !S.showClosedPf; S._keepScroll = true; return render(); }
    if (k === 'sort') { var cs = S.sort[p[1]] || {}; S.sort[p[1]] = cs.k !== p[2] ? { k: p[2], d: 1 } : cs.d > 0 ? { k: p[2], d: -1 } : {}; S._keepScroll = true; return render(); }
    if (k === 'present') { return startPresent(byNum(S.project) || projects()[0]); }
    if (k === 'presentpf') { S.reportsOpen = false; render(); return startPresentPortfolio(); }
    if (k === 'toggle-closed-my') { S.showClosedMyProjects = !S.showClosedMyProjects; S._keepScroll = true; return render(); }
    if (k === 'pf') {
      var v = a.slice(3);
      if (v === '*') S.portfolios = []; else { var i = S.portfolios.indexOf(v); if (i === -1) S.portfolios.push(v); else S.portfolios.splice(i, 1); if (S.portfolios.length === DATA.portfolios.length) S.portfolios = []; }
      S._keepScroll = true; return render();
    }
    if (k === 'sview') { S.stView = p[1]; S.stNode = null; if (S.page !== 'strategy') return go('strategy'); return render(); }
    if (k === 'snode') { S.modal = null; S.f = {}; S.page = 'strategy'; S.stView = 'detail'; S.stNode = +p[1]; return render(); }
    if (k === 'smine') { S.stMine = !S.stMine; S._keepScroll = true; return render(); }
    if (k === 'sreset') { S.stType = 'all'; S.stStrategy = ''; S.stPortfolio = ''; S.stAssess = ''; S.stMine = false; S._keepScroll = true; return render(); }
    if (k === 'fby') { S.flowBy = p[1]; S._keepScroll = true; return render(); }
    if (k === 'fsec') { S.flowSec = !S.flowSec; S._keepScroll = true; return render(); }
    if (k === 'fexpand') { S.flowCollapsed = []; S.flowFocus = null; S._keepScroll = true; return render(); }
    if (k === 'fcoll') { e.stopPropagation(); var fid = +p[1], fi = S.flowCollapsed.indexOf(fid); if (fi === -1) S.flowCollapsed.push(fid); else S.flowCollapsed.splice(fi, 1); S.flowFocus = null; S._keepScroll = true; return render(); }
    if (k === 'ffocus') { S.flowFocus = p[1] && S.flowFocus !== p[1] ? p[1] : null; S._keepScroll = true; return render(); }
    if (k === 'sblk') { var bi = S.storyClosed.indexOf(p[1]); if (bi === -1) S.storyClosed.push(p[1]); else S.storyClosed.splice(bi, 1); S._keepScroll = true; return render(); }
    if (k === 'stype') { S.stType = p[1]; S._keepScroll = true; return render(); }
    if (k === 'stoggle') { var sid = +p[1], si = S.stCollapsed.indexOf(sid); if (si === -1) S.stCollapsed.push(sid); else S.stCollapsed.splice(si, 1); S._keepScroll = true; return render(); }
    if (k === 'sexpand') { S.stCollapsed = []; S._keepScroll = true; return render(); }
    if (k === 'scollapse') { S.stCollapsed = DATA.strategy.nodes.filter(function (n) { return n.nodeType !== 'Initiative'; }).map(function (n) { return n.id; }); S._keepScroll = true; return render(); }
    if (k === 'mytab') { S.myTab = p[1]; S.page = 'myProjects'; S._keepScroll = false; return render(); }
    if (k === 'seen') { markSeen(p[1], p[2]); S._keepScroll = true; return render(); }
    if (k === 'allocnav') { S.allocOff = p[1] === 'today' ? 0 : Math.max(-5, Math.min(6, (S.allocOff || 0) + (+p[1]))); S._keepScroll = true; return render(); }
    if (k === 'newproj') { S.modal = 'newproj'; S.npErr = null; S.npVal = null; S.npReq = null; S._keepScroll = true; return render(); }
    if (k === 'npsave') { return saveNewProject(); }
    if (k === 'npfocus') { var fe = ROOT.querySelector('#np-' + p[1]); if (fe) fe.focus(); return; }
    if (k === 'fullscreen') { return toggleFullScreen(); }
    if (k === 'toast') { e.stopPropagation(); return toast(a.slice(6)); }
  }
  function onInput(e) {
    var k = e.target.getAttribute && e.target.getAttribute('data-input'); if (!k) return;
    S[k] = e.target.value; S._keepScroll = true; render();
  }
  function onOver(e) {
    var t = e.target.closest && e.target.closest('[data-health]'), pop = ROOT.querySelector('[data-pop]');
    if (!pop) return;
    if (!t) { pop.classList.add('hidden'); return; }
    var p = byNum(t.getAttribute('data-health')); if (!p) return;
    pop.innerHTML = popContent(p); translateTree(pop); pop.classList.remove('hidden');
    var r = t.getBoundingClientRect(), R = ROOT.firstChild.getBoundingClientRect(), W = 360, H = pop.offsetHeight;
    var x = Math.min(r.left - R.left + 24, R.width - W - 10), y = r.top - R.top - 10;
    if (y + H > R.height - 10) y = Math.max(10, R.height - H - 10);
    pop.style.left = Math.max(10, x) + 'px'; pop.style.top = y + 'px';
  }
  // Company / public body: two datasets, one demo. Shown only when the second dataset is loaded.
  var COMPANY = null;
  function isPublic() { return !!COMPANY && DATA !== COMPANY; }
  function orgSwitch() {
    if (!window.PPM_DEMO_DATA_PUBLIC) return '';
    var de = S.lang === 'de', pub = isPublic();
    var b = function (k, label, on) { return '<button type="button" data-act="org:' + k + '" aria-pressed="' + on + '" style="padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;white-space:nowrap;' + (on ? 'background:#fff;color:#0b4f8a' : 'background:transparent;color:#fff') + '">' + label + '</button>'; };
    return '<style>@media(max-width:640px){.ppm-demo :has(>.ppm-org)>b,.ppm-demo :has(>.ppm-org)>.opacity-40{display:none}.ppm-org button{padding:3px 7px!important}}</style><div class="ppm-org" role="group" aria-label="' + (de ? 'Beispieldaten' : 'Sample data') + '" title="' + (de ? 'Beispieldaten wechseln: Unternehmen oder Gemeinde' : 'Switch the sample data: a company or a town') + '" style="display:inline-flex;flex:none;gap:2px;padding:2px;border-radius:999px;background:rgba(0,0,0,.22)">' + b('company', de ? 'Unternehmen' : 'Company', !pub) + b('public', de ? 'Öffentliche Hand' : 'Public body', pub) + '</div>';
  }
  // Each entry: question, answer (EN), question, answer (DE), start(). Say only what 1.11 does.
  var GUIDE = [
    ['Choose and decide', 'Auswählen und entscheiden'],
    ['How do we decide what comes first?', 'Score projects in Excel with your own criteria and weights. Open the sheet in the ranking: the scores come along, and you agree on the final order.', 'Wie entscheiden wir, was zuerst kommt?', 'Bewerten Sie Projekte in Excel mit eigenen Kriterien und Gewichten. Öffnen Sie das Blatt in der Rangliste: Die Punkte kommen mit, und Sie einigen sich auf die Reihenfolge.', function () { go('ranking'); rkLoad(); render(); }],
    ['Do we want it, and can we do it?', 'A request states the problem and the benefit. It can also name the cost, the people needed and the goal it supports. An approved request can be turned into a project.', 'Wollen wir es, und können wir es?', 'Ein Antrag nennt Problem und Nutzen. Auch Kosten, nötige Personen und das Ziel lassen sich angeben. Ein genehmigter Antrag lässt sich in ein Projekt umwandeln.', function () { S.rqTab = 'all'; go('requests'); S.rq = 'REQ-008'; S.modal = 'request'; render(); }],
    ['Which projects serve the goals of council?', 'Goals, projects and money in one picture. Projects without a goal are listed too.', 'Welche Projekte dienen den Zielen des Rats?', 'Ziele, Projekte und Geld in einem Bild. Auch Projekte ohne Ziel sind aufgeführt.', function () { S.stView = 'map'; go('strategy'); }],
    ['Who decided what, and why?', 'The decision log keeps the options, the reason and the date, also for decisions of council.', 'Wer hat was entschieden, und warum?', 'Das Entscheidungsprotokoll hält Optionen, Grund und Datum fest, auch für Beschlüsse des Rats.', function () { go('project', 'PW-104', 'decisions'); }],
    ['Plan and run projects', 'Projekte planen und führen'],
    ['Small and complex projects', 'Each project type has its own phases. This small project has three, a construction project has five.', 'Kleine und komplexe Projekte', 'Jede Projektart hat eigene Phasen. Dieses kleine Projekt hat drei, ein Bauprojekt hat fünf.', function () { go('project', 'PR-206', 'milestones'); }],
    ['PRINCE2', 'Stages as phases, with a gate before each stage. The decision at a gate can be recorded with its conditions.', 'PRINCE2', 'Etappen als Phasen, mit einem Gate vor jeder Etappe. Der Entscheid am Gate lässt sich mit Auflagen festhalten.', function () { go('project', 'IT-403', 'milestones'); }],
    ['Scrum', 'Releases are milestones. Management sees releases, budget, people and risks; the backlog stays in the tool of the team.', 'Scrum', 'Releases sind Meilensteine. Die Leitung sieht Releases, Budget, Personen und Risiken; das Backlog bleibt im Werkzeug des Teams.', function () { go('project', 'IT-404', 'milestones'); }],
    ['Dates: day, month or quarter', 'A near date is exact. A far date can be a month or a quarter until you know more.', 'Termine: Tag, Monat oder Quartal', 'Ein naher Termin ist genau. Ein ferner Termin kann ein Monat oder Quartal sein, bis mehr bekannt ist.', function () { go('project', 'CS-701', 'milestones'); }],
    ['Money, people and risks', 'Geld, Personen und Risiken'],
    ['Are we within the budget?', 'Budget, spending so far and the expected final cost, split into capital and operating money.', 'Sind wir im Budget?', 'Budget, bisherige Ausgaben und erwartete Endkosten, getrennt nach Investition und Betrieb.', function () { go('project', 'PW-104', 'financials'); }],
    ['Who has too much work?', 'All bookings of each person by month, in percent, days or hours.', 'Wer hat zu viel Arbeit?', 'Alle Buchungen jeder Person pro Monat, in Prozent, Tagen oder Stunden.', function () { go('heatmap'); }],
    ['Which risks need attention?', 'The risks and issues of all projects in one list and one matrix.', 'Welche Risiken brauchen Aufmerksamkeit?', 'Risiken und Probleme aller Projekte in einer Liste und einer Matrix.', function () { go('risks'); }],
    ['IT and data', 'IT und Daten'],
    ['Who may see and change what?', 'Everyone with access to the site can read all projects, so only staff should have access. In the app, editing can be limited by role. Change the person at the top right to compare.', 'Wer darf was sehen und ändern?', 'Alle mit Zugang zur Site können alle Projekte lesen. Deshalb sollten nur Mitarbeitende Zugang haben. In der App lässt sich das Bearbeiten nach Rolle begrenzen. Wechseln Sie oben rechts die Person.', function () { go('allProjects'); S.userMenuOpen = true; render(); }],
    ['Where is our data, and how do we leave?', 'In SharePoint lists in your own Microsoft 365. Nothing is sent to us. If you stop, the lists stay with you, and you can still read and export them.', 'Wo sind unsere Daten, und wie steigen wir aus?', 'In SharePoint-Listen in Ihrem eigenen Microsoft 365. Nichts wird an uns gesendet. Wenn Sie aufhören, bleiben die Listen bei Ihnen, lesbar und exportierbar.', null]
  ];
  function guideButton() { return isPublic() && !S.modal ? '<button type="button" data-act="guide" style="position:absolute;right:14px;bottom:14px;z-index:30;border-radius:999px;background:#0b4f8a;color:#fff;font-weight:600;font-size:12.5px;padding:8px 14px;box-shadow:0 4px 14px rgba(20,30,60,.28)">' + W('What matters to you?', 'Was ist Ihnen wichtig?') + '</button>' : ''; }
  function guideModal() {
    var d = S.lang === 'de' ? 2 : 0;
    return dialog(W('What matters to you?', 'Was ist Ihnen wichtig?'), '<p class="text-[#6b7280] mb-2">' + W('Questions that public bodies often ask. Choose one to see the screen. This guide belongs to the demo, not to the app. The town and its people are fictional.', 'Fragen, die öffentliche Stellen oft stellen. Wählen Sie eine, um die Seite zu sehen. Diese Hilfe gehört zur Demo, nicht zur App. Die Stadt und ihre Personen sind erfunden.') + '</p>' + GUIDE.map(function (g, i) {
      if (g.length === 2) return '<div style="font-size:11px;font-weight:700;color:#6b7280;margin:12px 0 4px">' + g[d ? 1 : 0] + '</div>';
      var body = '<b style="display:block;font-size:13px' + (g[4] ? ';color:#1a4fa0' : '') + '">' + g[d] + (g[4] ? ' →' : '') + '</b><span class="text-[#4b5563] dark:text-slate-300">' + g[d + 1] + '</span>', st = 'display:block;width:100%;text-align:left;padding:8px 10px;margin-bottom:6px;border-radius:8px;border:1px solid #dfe4ec';
      return g[4] ? '<button type="button" data-act="gd:' + i + '" style="' + st + '">' + body + '</button>' : '<div style="' + st + '">' + body + '</div>';
    }).join(''), 720, btn(W('Close', 'Schliessen'), 'closemodal'));
  }
  function guideGo(i) {
    var a = (DATA.personas || [])[0]; if (!isPpmTeam() && a) DATA.currentUser = { name: a.name, initials: a.initials, role: a.role };
    S.portfolios = []; S.query = ''; S.draft = null; S.modal = null; GUIDE[i][4](); var sc = ROOT.querySelector('.ppm-scroll'); if (sc) sc.scrollTop = 0; return true;
  }
  function switchOrg(k) {
    if ((k === 'public') === isPublic()) return true;
    var lang = S.lang, page = S.page, zoom = S.zoom, unit = S.unit;
    DATA = k === 'public' ? window.PPM_DEMO_DATA_PUBLIC : COMPANY;
    S = freshState(); S.lang = lang; S.zoom = zoom; S.unit = unit; S.searchQ = setup('search', S.searchQ); prep191(); ST_COMMENTS = DATA.strategy && DATA.strategy.comments || [];
    S.project = DATA.projects[0].number; S.page = page === 'project' || page === 'myPortfolio' && !isPortfolioManager() ? 'myProjects' : page;
    render(); var sc = ROOT.querySelector('.ppm-scroll'); if (sc) sc.scrollTop = 0;
    var f = ROOT.querySelector('[data-act="org:' + k + '"]'); if (f) f.focus();
    return true;
  }
  function mount(el, opts) {
    COMPANY = window.PPM_DEMO_DATA;
    var org = (opts && opts.org) || el.getAttribute('data-org') || (/[?&]org=public\b/.test(location.search) ? 'public' : '');
    DATA = org === 'public' && window.PPM_DEMO_DATA_PUBLIC ? window.PPM_DEMO_DATA_PUBLIC : COMPANY;
    if (!DATA) { el.innerHTML = '<div style="padding:16px;font:13px sans-serif;color:#b91c1c">PPM demo: window.PPM_DEMO_DATA not found. Load ppm-demo-data.js first.</div>'; return; }
    ROOT = el; S = freshState(); S.searchQ = setup('search', S.searchQ); if (el.getAttribute('data-lang') === 'de') S.lang = 'de'; prep191(); ST_COMMENTS = DATA.strategy && DATA.strategy.comments || [];
    // v1.9.1 -- a few utility classes the precompiled site CSS doesn't have.
    if (!document.getElementById('ppm-demo-191-css')) { var st = document.createElement('style'); st.id = 'ppm-demo-191-css'; st.textContent = '.ppm-demo{container-type:inline-size}@container (max-width:1120px){.ppm-srch input{display:none}.ppm-srch{padding:0 6px!important}}@media(max-width:640px){.ppm-demo .ppm-scroll [data-menu]{max-width:78vw}}.ppm-demo .bg-\\[\\#fff8e6\\]{background-color:#fff8e6}.ppm-demo .border-\\[\\#c7d3e8\\]{border-color:#c7d3e8}.ppm-demo .pb-2\\.5{padding-bottom:.625rem}.ppm-demo .rounded-none{border-radius:0}.ppm-demo .text-\\[\\#7a4a06\\]{color:#7a4a06}.ppm-demo .underline{text-decoration:underline}.ppm-demo .whitespace-pre-line{white-space:pre-line}.ppm-demo .ppm-ul{list-style:disc;padding-left:1.15rem;margin:2px 0}.ppm-demo .ppm-closed{background:#fff!important;border:1px solid #6b7280;color:#4b5563}.dark .ppm-demo .ppm-closed{background:#1e293b!important;border-color:#94a3b8;color:#cbd5e1}.ppm-demo .ppm-gss{display:grid;gap:10px}@media (min-width:1024px){.ppm-demo .ppm-gss{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}}.ppm-demo .normal-case{text-transform:none}.ppm-demo .tracking-normal{letter-spacing:0}.ppm-demo .tabular-nums{font-variant-numeric:tabular-nums}.ppm-demo .opacity-40{opacity:.4}@media (min-width:768px){.ppm-demo .md\\:grid-cols-\\[1\\.15fr_1fr\\]{grid-template-columns:1.15fr 1fr}}'; document.head.appendChild(st); }
    OPTS = Object.assign({ chrome: el.getAttribute('data-chrome') || 'sharepoint', height: el.getAttribute('data-height') || 760 }, opts || {});
    S.page = OPTS.page || el.getAttribute('data-page') || 'myProjects';
    S.project = OPTS.project || el.getAttribute('data-project') || DATA.projects[0].number;
    S.tab = OPTS.tab || el.getAttribute('data-tab') || 'overview';
    if (OPTS.portfolios) S.portfolios = OPTS.portfolios;
    if (OPTS.modal) S.modal = OPTS.modal;
    if (OPTS.view) S.view = OPTS.view;
    if (OPTS.analyticsProject) S.analyticsProject = OPTS.analyticsProject;
    if (OPTS.overviewTab) S.overviewTab = OPTS.overviewTab;
    if (!el._ppmBound) {
      el.addEventListener('click', onClick);
      el.addEventListener('input', function (e) { if (npClear(e.target) || form110(e)) return; if (e.target.tagName === 'INPUT' && e.target.type !== 'checkbox') onInput(e); });
      el.addEventListener('change', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-alloc')) return onAlloc(e.target); if (form110(e)) return; if (e.target.tagName === 'SELECT') onInput(e); });
      bind110(el); bind111(el);
      document.addEventListener('keydown', onKey);
      el.addEventListener('mouseover', onOver); el.addEventListener('focusin', onOver);
      el.addEventListener('mouseleave', function () { var pop = ROOT.querySelector('[data-pop]'); if (pop) pop.classList.add('hidden'); });
      el._ppmBound = true;
    }
    render();
  }

  window.PPMCompassDemo = { mount: mount, go: go, showHealth: function (num) { var el = ROOT.querySelector('[data-health="' + num + '"]'); if (el) onOver({ target: el }); } };
  function auto() { var el = document.getElementById('ppm-compass-demo') || document.querySelector('[data-ppm-demo]'); if (el) mount(el); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
})();
