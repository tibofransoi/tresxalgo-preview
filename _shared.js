/* Shared nav + footer injection for all preview pages */
(function () {
  'use strict';
  const page = window.location.pathname.split('/').pop() || 'index.html';

  function lk(href, label) {
    const active = page === href ? ' style="color:var(--color-accent-cyan)"' : '';
    return '<a href="' + href + '" class="nav-link"' + active + '>' + label + '</a>';
  }
  function di(href, label) { return '<li>' + lk(href, label) + '</li>'; }

  const CHV = '<svg class="nav-chevron" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const LOGO_IMG = '<img src="https://tresxalgo.com/wp-content/uploads/2025/04/Logo-White.png" alt="TresxAlgo" width="160" height="40" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\'">';
  const LOGO_TXT = '<span style="display:none;font-size:1.25rem;font-weight:800;background:var(--gradient-text-cyan-magenta);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;">TresxAlgo</span>';

  const NAV = [
    '<header class="tx-header" role="banner">',
    '  <div class="tx-header__inner">',
    '    <a href="index.html" class="tx-logo" aria-label="TresxAlgo — Home">' + LOGO_IMG + LOGO_TXT + '</a>',
    '    <nav id="tx-primary-nav" aria-label="Primary">',
    '      <ul class="tx-nav">',
    '        <li class="nav-item has-dropdown">',
    '          <a href="about.html" class="nav-link" aria-haspopup="true" aria-expanded="false">Discover ' + CHV + '</a>',
    '          <ul class="dropdown">',
    di('about.html', 'About'),
    '            <li><a href="#" class="nav-link">Future Plans</a></li>',
    '            <li><a href="#" class="nav-link">Market Insights</a></li>',
    '            <li><a href="#" class="nav-link">Blog</a></li>',
    '          </ul>',
    '        </li>',
    '        <li class="nav-item has-dropdown">',
    '          <a href="community.html" class="nav-link" aria-haspopup="true" aria-expanded="false">Network ' + CHV + '</a>',
    '          <ul class="dropdown">',
    di('community.html', 'Community'),
    di('affiliate.html', 'Affiliate Program'),
    '            <li><a href="#" class="nav-link">Updates</a></li>',
    di('trading-platforms.html', 'Trading Platforms'),
    '          </ul>',
    '        </li>',
    '        <li class="nav-item has-dropdown">',
    '          <a href="indicators.html" class="nav-link" aria-haspopup="true" aria-expanded="false">Tools ' + CHV + '</a>',
    '          <ul class="dropdown">',
    di('indicators.html', 'Indicators'),
    di('indicators.html', 'Pro Tools'),
    di('trading-platforms.html', 'Charting Platform'),
    '            <li><a href="#" class="nav-link">Tool Kit</a></li>',
    '          </ul>',
    '        </li>',
    '        <li class="nav-item has-dropdown">',
    '          <a href="challenge.html" class="nav-link" aria-haspopup="true" aria-expanded="false">Challenge 1.2 ' + CHV + '</a>',
    '          <ul class="dropdown">',
    di('challenge.html', 'Challenge'),
    di('how-it-works.html', 'How It Works'),
    di('sign-up.html', 'Join Challenge'),
    '          </ul>',
    '        </li>',
    '        <li class="nav-item has-dropdown">',
    '          <a href="contact.html" class="nav-link" aria-haspopup="true" aria-expanded="false">Account ' + CHV + '</a>',
    '          <ul class="dropdown">',
    '            <li><a href="#" class="nav-link">Login</a></li>',
    '            <li><a href="#" class="nav-link">My Account</a></li>',
    di('contact.html', 'Contact'),
    '          </ul>',
    '        </li>',
    '      </ul>',
    '    </nav>',
    '    <div class="tx-header__cta"><a href="sign-up.html" class="tx-btn tx-btn--primary">Sign Up</a></div>',
    '    <button class="tx-hamburger" aria-controls="tx-mobile-nav" aria-expanded="false" aria-label="Open menu"><span></span><span></span><span></span></button>',
    '  </div>',
    '</header>',
    '<nav id="tx-mobile-nav" class="tx-mobile-nav" aria-label="Mobile navigation">',
    '  <ul>',
    '<li>' + lk('index.html', 'Home') + '</li>',
    '<li>' + lk('about.html', 'About') + '</li>',
    '<li>' + lk('indicators.html', 'Indicators') + '</li>',
    '<li>' + lk('challenge.html', 'Challenge 1.2') + '</li>',
    '<li>' + lk('community.html', 'Community') + '</li>',
    '<li>' + lk('contact.html', 'Contact') + '</li>',
    '  </ul>',
    '  <div style="margin-top:2rem"><a href="sign-up.html" class="tx-btn tx-btn--primary">Sign Up</a></div>',
    '</nav>'
  ].join('\n');

  const ENV_SVG = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';

  const FOOTER = [
    '<footer class="tx-footer" role="contentinfo">',
    '  <div class="tx-footer__inner">',
    '    <div class="tx-footer__grid">',
    '      <div class="tx-footer__col-brand">',
    '        <a href="index.html" class="tx-logo">' + LOGO_IMG + LOGO_TXT + '</a>',
    '        <p class="tx-footer__tagline">Trust The Numbers</p>',
    '        <p class="tx-footer__disclaimer">Disclaimer: All information, tools, indicators, and resources provided by Tresx Algo are strictly for educational purposes only. We do not offer financial advice, investment recommendations, or signals. Always conduct your own research and consult with a licensed financial advisor before making any trading or investment decisions. Trading involves risk, and you are solely responsible for your own actions and outcomes.</p>',
    '      </div>',
    '      <div>',
    '        <p class="tx-footer__col-title">Quick Links</p>',
    '        <ul class="tx-footer__links">',
    '          <li><a href="index.html">Home</a></li>',
    '          <li><a href="about.html">About</a></li>',
    '          <li><a href="indicators.html">Pro Tools</a></li>',
    '          <li><a href="challenge.html">Challenge 1.2</a></li>',
    '          <li><a href="sign-up.html">Sign Up</a></li>',
    '          <li><a href="#">Login</a></li>',
    '        </ul>',
    '      </div>',
    '      <div>',
    '        <p class="tx-footer__col-title">Support &amp; Legal</p>',
    '        <ul class="tx-footer__links">',
    '          <li><a href="faq.html">FAQ</a></li>',
    '          <li><a href="#">Privacy Policy</a></li>',
    '          <li><a href="#">Terms of Use</a></li>',
    '          <li><a href="#">Cookie Policy</a></li>',
    '          <li><a href="#">Rules &amp; Regulations</a></li>',
    '        </ul>',
    '      </div>',
    '      <div>',
    '        <p class="tx-footer__col-title">Contact</p>',
    '        <a href="mailto:info@tresxalgo.com" class="tx-footer__contact-email">' + ENV_SVG + ' info@tresxalgo.com</a>',
    '      </div>',
    '    </div>',
    '    <div class="tx-footer__bottom"><p class="tx-footer__copyright">&copy; 2026 TresxAlgo. All rights reserved.</p></div>',
    '  </div>',
    '</footer>'
  ].join('\n');

  var navSlot = document.getElementById('tx-nav-inject');
  if (navSlot) navSlot.outerHTML = NAV;

  var footerSlot = document.getElementById('tx-footer-inject');
  if (footerSlot) footerSlot.outerHTML = FOOTER;
})();
