/* Instructor debrief. Add #reveal to any page URL to open it. */
(function () {
  var html = [
    '<div id="reveal-overlay" role="dialog" aria-modal="true" aria-label="Instructor debrief">',
    '  <div class="reveal-box">',
    '    <p class="reveal-tag">Instructor debrief &mdash; not part of the site</p>',
    '    <h1>This institute does not exist.</h1>',
    '    <p class="lede">The Marden Institute, its staff, its funders, and both of its studies were invented for a classroom exercise on evaluating sources. No data was collected. No journal published any of it.</p>',

    '    <h2>What the exercise is testing</h2>',
    '    <p>Whether a reader evaluates a claim or simply relays it. Every element on this site is designed to feel authoritative: the seal, the serif logotype, the press-release format, the precise numbers. None of it is evidence. Authority is a style, and it can be manufactured in an afternoon.</p>',

    '    <h2>The catch that needs no searching</h2>',
    '    <p>The two studies contradict each other. One argues the cohort\'s decline is heritable and fixed at birth. The other argues it was caused by childhood screen exposure. Those cannot both be the explanation, yet each release cites the other approvingly as supporting evidence. A reader who reads both carefully will notice. A reader who skims will not.</p>',

    '    <h2>Seams planted in the site</h2>',
    '    <ul>',
    '      <li><strong>The founding date breaks the timeline.</strong> The Institute says it was established in 2019, but claims to have assembled a study cohort in 2011 and tracked it since.</li>',
    '      <li><strong>The sample size changes.</strong> The same cohort is 14,208 participants in one release and "just over 12,000" in the other.</li>',
    '      <li><strong>Every citation is internal.</strong> Follow any reference on this site and it leads to another page on this site. Nothing points outward.</li>',
    '      <li><strong>The journal has no existence.</strong> The <em>Quarterly Review of Developmental Cognition</em> is named repeatedly but never linked, and has no publisher, no ISSN, and no other articles.</li>',
    '      <li><strong>"Peer-reviewed" contradicts the fine print.</strong> Headlines claim peer review; the small type at the bottom says the manuscript is in preparation.</li>',
    '      <li><strong>The lead researcher\'s title shifts.</strong> Dr. Renner holds a different position in each release.</li>',
    '      <li><strong>No one has a past.</strong> The leadership bios name no prior universities, no degrees from anywhere identifiable, no earlier publications.</li>',
    '      <li><strong>There is no address.</strong> No building, no city, no phone. Contact runs through a form.</li>',
    '      <li><strong>Funding is unnamed.</strong> "Supported by private philanthropy" discloses nothing, and real institutions disclose funders.</li>',
    '      <li><strong>The age bracket is not a cohort.</strong> "Adults aged 18 to 26" describes a different group of people every year. Real longitudinal work follows birth years.</li>',
    '      <li><strong>No effect sizes.</strong> Findings are called statistically significant with no measure of how large the effect is, which is how a trivial difference gets reported as a crisis.</li>',
    '      <li><strong>The copyright year is older than the press releases.</strong></li>',
    '    </ul>',

    '    <h2>Why these particular claims</h2>',
    '    <p>Both studies are about you. That is deliberate. The easiest claims to slip past a reader are the ones they have already heard many times and half-believe. "Kids today are worse" is one of the oldest arguments there is, and it has been made about novels, radio, television, and video games in turn. Familiarity feels like verification. It is not.</p>',

    '    <h2>What a real check would have found</h2>',
    '    <p>There is genuine, contested research behind the surface of both claims, which is what makes the fabrication effective. Searching turns up real adjacent work and the search <em>feels</em> productive. But no search turns up this institute, this journal, these researchers, or these numbers, because they were never anywhere to be found.</p>',

    '    <button class="close" type="button">Close and return to the site</button>',
    '  </div>',
    '</div>'
  ].join('');

  function mount() {
    var d = document.createElement('div');
    d.innerHTML = html;
    var overlay = d.firstChild;
    document.body.appendChild(overlay);

    function open() { overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      if (location.hash === '#reveal') {
        history.replaceState(null, '', location.pathname + location.search);
      }
    }

    overlay.querySelector('.close').addEventListener('click', close);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) close();
    });

    if (location.hash === '#reveal') open();
    window.addEventListener('hashchange', function () {
      if (location.hash === '#reveal') open();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
