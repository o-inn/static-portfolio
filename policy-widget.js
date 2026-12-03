/* simplyplain policy widget for sullie.dev. Self-hosted and cookieless. */
(() => {
  const pages = (document.currentScript.getAttribute('data-pages') || '')
    .split(',').map(path => path.trim()).filter(Boolean);
  const normalize = path => path.replace(/\/+$/, '') || '/';
  if (pages.length && !pages.some(path => normalize(path) === normalize(location.pathname))) return;

  const policies = [
    {
      title: 'Privacy',
      items: [
        'We never sell your data.',
        'Shared only with providers who help run our service.',
        'Email me to request access or deletion.',
        'Analytics can include pages visited, device information and approximate country. GitHub Pages logs IP addresses for security.',
        'If you email me, I receive your email address and any name you include.',
        'Privacy questions? Contact sullie.dev@proton.me.'
      ]
    },
    {
      title: 'Cookies',
      url: '/cookies/',
      items: [
        'Cloudflare analytics uses no cookies.',
        'Manage Cloudflare in Privacy preferences.',
        'Your browser remembers your choice using local storage.',
        'The homepage also requests a separate analytics script outside the Cloudflare preference.'
      ]
    }
  ];
  const host = document.createElement('div');
  host.setAttribute('data-policy-widget', '');
  document.body.append(host);
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `
    <style>
      *{box-sizing:border-box}
      .widget{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:999;display:flex;flex-direction:column;align-items:flex-end;gap:12px;font:14px/1.45 system-ui,sans-serif;color:#1d1a16}
      [hidden]{display:none!important}
      button{font:inherit;cursor:pointer}
      :focus-visible{outline:2px solid #1d1a16;outline-offset:3px}
      .launcher{display:flex;align-items:center;gap:8px;background:#1d1a16;color:#fff;border:0;border-radius:16px;padding:11px 17px;font-weight:700;box-shadow:0 6px 20px -6px #0006}
      .panel{display:flex;flex-direction:column;width:min(420px,calc(100vw - 40px));max-height:min(660px,calc(100dvh - 100px));background:white;border:1px solid #e6e5e0;border-radius:16px;box-shadow:0 24px 60px -20px #0005;overflow:hidden}
      header{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 18px 12px}
      h2{margin:0;font-size:22px}p{margin:4px 0 0;color:#5f5f5a}
      .close{border:1px solid #e6e5e0;border-radius:50%;width:32px;height:32px;background:#f7f7f4;font-size:20px}
      .tabs{display:flex;gap:6px;padding:0 18px 12px}
      [role=tab]{border:1px solid #e6e5e0;border-radius:999px;padding:5px 11px;background:white;color:#1d1a16}
      [aria-selected=true]{background:#eeece8;font-weight:700}
      .content{padding:2px 18px 16px;overflow:auto}
      ul{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:8px}
      li{border:1px solid #e6e5e0;border-radius:12px;padding:10px 12px}
      a{color:inherit;text-underline-offset:3px}
      footer{margin:0 14px 14px;padding:10px 12px;background:#f7f7f4;border-radius:12px;color:#5f5f5a;font-size:11.5px}
      footer a{display:inline-block;margin-top:5px}
      @media(max-width:480px){.widget{right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px))}.panel{width:calc(100vw - 24px)}}
    </style>
    <div class="widget">
      <section class="panel" id="policy-panel" role="dialog" aria-labelledby="policy-heading" hidden>
        <header><div><h2 id="policy-heading"></h2><p id="policy-subheading"></p></div><button class="close" type="button" aria-label="Close policy summary">×</button></header>
        <div class="tabs" role="tablist" aria-label="Policy categories">
          <button type="button" role="tab" id="privacy-tab" aria-controls="policy-content">Privacy</button>
          <button type="button" role="tab" id="cookies-tab" aria-controls="policy-content">Cookies</button>
        </div>
        <div class="content" id="policy-content" role="tabpanel" tabindex="0"></div>
        <footer>This summary is provided by the website operator. It has not been independently verified and does not replace the full policies, which always take precedence.<br><a href="https://getplainly.app" target="_blank" rel="noopener noreferrer">Powered by simplyplain</a></footer>
      </section>
      <button class="launcher" type="button" aria-expanded="false" aria-controls="policy-panel">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
        Policies
      </button>
    </div>`;

  const launcher = root.querySelector('.launcher');
  const panel = root.querySelector('.panel');
  const tabs = [...root.querySelectorAll('[role=tab]')];
  const content = root.querySelector('.content');
  let selected = 0;

  function select(index) {
    selected = index;
    const policy = policies[index];
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    root.querySelector('#policy-heading').textContent = policy.title;
    root.querySelector('#policy-subheading').textContent = policy.title + ' at a glance for Sullie';
    content.setAttribute('aria-labelledby', tabs[index].id);
    const list = document.createElement('ul');
    for (const text of policy.items) {
      const item = document.createElement('li');
      item.textContent = text;
      list.append(item);
    }
    content.replaceChildren(list);
    if (policy.url) {
      const link = document.createElement('a');
      link.href = policy.url;
      link.textContent = 'Read the full cookie policy';
      content.append(link);
    }
  }

  function toggle(open) {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    (open ? tabs[selected] : launcher).focus();
  }

  launcher.addEventListener('click', () => toggle(panel.hidden));
  root.querySelector('.close').addEventListener('click', () => toggle(false));
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const next = (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
      select(next);
      tabs[next].focus();
    });
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) toggle(false);
  });

  const banner = document.getElementById('analytics-banner');
  if (banner) {
    const syncBanner = () => {
      if (!banner.hidden && !panel.hidden) panel.hidden = true;
      host.hidden = !banner.hidden;
      launcher.setAttribute('aria-expanded', String(!panel.hidden));
    };
    new MutationObserver(syncBanner).observe(banner, { attributes: true, attributeFilter: ['hidden'] });
    syncBanner();
  }
  select(0);
})();
