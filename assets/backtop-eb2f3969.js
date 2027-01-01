(function () {
  'use strict';
  if (window.__ltxBackTop) return;
  window.__ltxBackTop = true;
  var THRESHOLD = 320;
  var btn = null;
  var raf = 0;
  var css = ''
    + '.ltx-backtop{position:fixed;right:20px;bottom:calc(28px + env(safe-area-inset-bottom, 0px));z-index:34;'
    + 'width:46px;height:46px;padding:0;display:flex;align-items:center;justify-content:center;border-radius:50%;'
    + 'border:1px solid var(--line-strong,#3a3d48);background:var(--panel,#17181d);color:var(--text,#e8e8ec);'
    + 'box-shadow:var(--shadow-md,0 8px 24px rgba(0,0,0,.45));cursor:pointer;'
    + 'opacity:0;visibility:hidden;pointer-events:none;transform:translateY(10px) scale(.96);'
    + 'transition:opacity .18s ease,transform .18s ease,visibility 0s .18s,border-color .15s,color .15s,background .15s;'
    + '-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}'
    + '.ltx-backtop.show{opacity:1;visibility:visible;pointer-events:auto;transform:none;'
    + 'transition:opacity .18s ease,transform .18s ease,visibility 0s,border-color .15s,color .15s,background .15s}'
    + '.ltx-backtop:hover{border-color:var(--accent,#ff5c7a);color:var(--accent,#ff5c7a)}'
    + '.ltx-backtop:active{transform:scale(.94)}'
    + '.ltx-backtop:focus-visible{outline:2px solid var(--accent,#ff5c7a);outline-offset:2px}'
    + '.ltx-backtop svg{display:block;width:22px;height:22px}'
    + 'html[data-theme="light"] .ltx-backtop{background:#fff;border-color:#c9cfdc;color:#181a20;box-shadow:0 10px 28px rgba(15,23,42,.14)}'
    + '@media(max-width:760px){.ltx-backtop{right:14px;bottom:calc(84px + env(safe-area-inset-bottom, 0px));width:44px;height:44px}}';

  function isListPage() {
    try {
      if (document.documentElement.getAttribute('data-route') === 'detail') return false;
      var p = location.pathname || '/';
      if (/^\/(movie|playlist)(\/|$)/i.test(p)) return false;
      if (/^\/v2playlist(\.html)?$/i.test(p) || /^\/collect(\.html)?$/i.test(p)) return false;
      return !!document.querySelector('.card, .v2card, .ssr-grid');
    } catch (e) { return false; }
  }

  function mount() {
    if (btn) return btn;
    if (!document.body) return null;
    if (!document.getElementById('ltx-backtop-style')) {
      var st = document.createElement('style');
      st.id = 'ltx-backtop-style';
      st.textContent = css;
      (document.head || document.documentElement).appendChild(st);
    }
    btn = document.createElement('button');
    btn.id = 'ltx-backtop';
    btn.type = 'button';
    btn.className = 'ltx-backtop';
    btn.title = '返回顶部';
    btn.setAttribute('aria-label', '返回顶部');
    btn.setAttribute('aria-hidden', 'true');
    btn.tabIndex = -1;
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';
    btn.addEventListener('click', function () {
      var reduce = false;
      try { reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
      try { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
    });
    document.body.appendChild(btn);
    return btn;
  }

  function update() {
    raf = 0;
    if (!document.body) return;
    if (!isListPage()) {
      if (btn) {
        btn.classList.remove('show');
        btn.setAttribute('aria-hidden', 'true');
        btn.tabIndex = -1;
      }
      return;
    }
    var b = mount();
    if (!b) return;
    var y = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    var show = y > THRESHOLD;
    if (show) {
      var bottom = '';
      try {
        var resume = document.querySelector('.resume');
        if (resume) {
          var r = resume.getBoundingClientRect();
          if (r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight) {
            bottom = Math.max(24, Math.round(window.innerHeight - r.top + 12)) + 'px';
          }
        }
      } catch (e) {}
      b.style.bottom = bottom;
    } else {
      b.style.bottom = '';
    }
    b.classList.toggle('show', show);
    b.setAttribute('aria-hidden', show ? 'false' : 'true');
    b.tabIndex = show ? 0 : -1;
  }

  function schedule() {
    if (!raf) raf = window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('popstate', schedule);
  window.addEventListener('hashchange', schedule);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  else schedule();
  setTimeout(schedule, 600);
  setTimeout(schedule, 1800);
  setTimeout(schedule, 3500);
})();
