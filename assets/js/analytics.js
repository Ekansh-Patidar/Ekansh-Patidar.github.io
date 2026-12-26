/**
 * analytics.js — privacy-light, cookieless page and click counts via GoatCounter.
 *
 * To turn it on:
 *   1. Create a free account at https://www.goatcounter.com/ and pick a code,
 *      e.g. "ekansh" gives you ekansh.goatcounter.com
 *   2. Put that code below. Leave it empty to keep analytics off.
 *
 * What it records: page views, plus clicks on case-study links and outbound
 * links (GitHub, demos, Drive, resume, LinkedIn...), as GoatCounter "events".
 * No cookies, no personal data. user-tracker.js is separate and stays local.
 */
const GOATCOUNTER_CODE = ''; // [ADD] your GoatCounter code

(function () {
  if (!GOATCOUNTER_CODE) return;

  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  document.head.appendChild(s);

  // Count clicks on links that leave the page or open a case study.
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || !window.goatcounter || !window.goatcounter.count) return;
    const href = a.getAttribute('href');
    const isCaseStudy = /(^|\/)p\/[\w-]+\.html/.test(href);
    const isOutbound = a.host && a.host !== window.location.host;
    if (!isCaseStudy && !isOutbound) return;
    window.goatcounter.count({
      path: `click: ${isCaseStudy ? href : a.host + a.pathname}`,
      title: (a.textContent || '').trim().slice(0, 80),
      event: true,
    });
  });
})();
