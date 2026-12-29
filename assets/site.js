/* Agents & Agency · shared behavior
   Menu, reveals, count-ups, motion and agent switches, inline video, copy buttons,
   the writing rotator, the portrait quotes, and the unprompted agent. No dependencies. */
(function () {
  'use strict';
  var d = document, html = d.documentElement, w = window;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function sess(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function motionOn() { return html.getAttribute('data-motion') !== 'off'; }
  var AA = w.AA = w.AA || {};
  AA.motionOn = motionOn;

  /* ---------- Old anchors that moved to their own pages ---------- */
  var moved = { '#writing': 'writing.html', '#network': 'research.html', '#media': 'speaking.html', '#about': 'about.html', '#contact': 'contact.html', '#lab': 'lab.html' };
  if (/(^|\/)(index\.html)?$/.test(location.pathname) && moved[location.hash]) location.replace(moved[location.hash]);
  if (/\/about(\.html)?$/.test(location.pathname) && location.hash === '#contact') location.replace('contact.html');

  /* ---------- Header ---------- */
  var mast = $('.masthead'), nav = $('#nav'), tog = $('.menu-toggle');
  if (tog && nav) {
    tog.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      tog.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); tog.setAttribute('aria-expanded', 'false'); }); });
  }
  if (mast) {
    var darkSel = mast.getAttribute('data-dark-until'), darkEl = darkSel && $(darkSel);
    var onScroll = function () {
      mast.classList.toggle('scrolled', w.scrollY > 8);
      if (darkEl) mast.classList.toggle('on-dark', darkEl.getBoundingClientRect().bottom > mast.offsetHeight);
    };
    w.addEventListener('scroll', onScroll, { passive: true });
    w.addEventListener('resize', onScroll);
    onScroll();
  }

  /* ---------- Reveal on scroll, count-ups, timelines ----------
     Nothing is hidden and no number changes until a person scrolls. Crawlers, screenshot
     tools, and AI agents that never scroll get the finished page with the real figures. */
  function countUp(el) {
    var end = parseFloat(el.getAttribute('data-count')), dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    var pre = el.getAttribute('data-pre') || '', suf = el.getAttribute('data-suf') || '', comma = el.hasAttribute('data-comma');
    var done = el.textContent, t0 = null, dur = 1400;
    function fmt(v) {
      var s = v.toFixed(dec);
      if (comma) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return pre + s + suf;
    }
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = k < 1 ? fmt(end * e) : done;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var blocks = $$('[data-reveal],[data-observe]'), counts = $$('[data-count]');
  if ('IntersectionObserver' in w && motionOn() && (blocks.length || counts.length)) {
    var showIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); showIO.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    var countIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { countIO.unobserve(e.target); countUp(e.target); } });
    });
    var pending = [], ticking = false;
    /* Backup for fast jumps and anchor links: show anything that has scrolled into view. */
    var sweep = function () {
      ticking = false;
      var vh = w.innerHeight;
      pending = pending.filter(function (el) {
        if (el.classList.contains('is-in')) return false;
        if (el.getBoundingClientRect().top < vh * 0.96) { el.classList.add('is-in'); return false; }
        return true;
      });
      if (!pending.length) { w.removeEventListener('scroll', onSweep); w.removeEventListener('resize', onSweep); }
    };
    var onSweep = function () { if (!ticking) { ticking = true; requestAnimationFrame(sweep); } };
    var arm = function () {
      w.removeEventListener('scroll', arm);
      var vh = w.innerHeight, below = function (el) { return el.getBoundingClientRect().top >= vh; };
      pending = blocks.filter(below);
      pending.forEach(function (el) { el.classList.add('armed'); showIO.observe(el); });
      counts.filter(below).forEach(function (el) { countIO.observe(el); });
      w.addEventListener('scroll', onSweep, { passive: true });
      w.addEventListener('resize', onSweep);
    };
    w.addEventListener('scroll', arm, { passive: true });
  }

  /* ---------- Switches: motion and agent ---------- */
  function setSvgMotion() {
    $$('svg').forEach(function (s) {
      if (!s.querySelector('animate,animateMotion,animateTransform')) return;
      try { motionOn() ? s.unpauseAnimations() : s.pauseAnimations(); } catch (e) {}
    });
  }
  function paintToggles() {
    $$('[data-toggle]').forEach(function (b) {
      var k = b.getAttribute('data-toggle');
      var on = html.getAttribute('data-' + k) !== 'off';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      var lab = b.querySelector('b');
      if (lab) lab.textContent = on ? 'on' : 'off';
    });
  }
  function setSwitch(k, on) {
    html.setAttribute('data-' + k, on ? 'on' : 'off');
    store('aa-' + k, on ? 'on' : 'off');
    paintToggles();
    if (k === 'motion') setSvgMotion();
    if (k === 'agent') { if (!on) Agent.dismiss(true); Agent.tally(); }
  }
  $$('[data-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-toggle');
      setSwitch(k, html.getAttribute('data-' + k) === 'off');
    });
  });
  paintToggles(); setSvgMotion();
  AA.setSwitch = setSwitch;

  /* ---------- The unprompted agent ----------
     It offers to do something you didn't ask for. You decide.
     One offer at a time, at most once per visit each, never mid-scroll. */
  var Agent = (function () {
    var log = {}; try { log = JSON.parse(sess('aa-agent-log') || '{}'); } catch (e) {}
    log.offers = log.offers || 0; log.yes = log.yes || 0; log.no = log.no || 0; log.seen = log.seen || {};
    var el = null, cur = null, lastScroll = 0, lastClose = 0, typing = null, hideTimer = null;
    w.addEventListener('scroll', function () { lastScroll = Date.now(); }, { passive: true });
    function on() { return html.getAttribute('data-agent') !== 'off'; }
    function save() { sess('aa-agent-log', JSON.stringify(log)); tally(); }
    function tally() {
      var t = $('#agentTally'); if (!t) return;
      if (!on()) { t.innerHTML = 'The agent is off.'; return; }
      if (!log.offers) { t.innerHTML = 'It hasn\'t offered anything yet.'; return; }
      t.innerHTML = 'So far it has made <b>' + log.offers + '</b> ' + (log.offers === 1 ? 'offer' : 'offers') +
        '. You said yes to <b>' + log.yes + '</b> and no to <b>' + log.no + '</b>.';
    }
    function build() {
      el = d.createElement('div');
      el.className = 'agent-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.innerHTML = '<div class="agent-head"><span class="pulse" aria-hidden="true"></span><span>agent</span><span class="unp">unprompted</span>' +
        '<button class="x" type="button" aria-label="Dismiss">&times;</button></div>' +
        '<p class="agent-msg"></p><div class="agent-acts"><button type="button" class="yes"></button><button type="button" class="no"></button></div>' +
        '<button type="button" class="agent-off">Turn the agent off</button>';
      d.body.appendChild(el);
      $('.x', el).addEventListener('click', function () { close('ignored'); });
      $('.yes', el).addEventListener('click', function () { close('yes'); });
      $('.no', el).addEventListener('click', function () { close('no'); });
      $('.agent-off', el).addEventListener('click', function () { close('ignored'); setSwitch('agent', false); });
    }
    function type(node, text) {
      clearInterval(typing);
      if (!motionOn()) { node.textContent = text; return; }
      var i = 0; node.textContent = '';
      typing = setInterval(function () {
        i += 2; node.textContent = text.slice(0, i);
        if (i >= text.length) { clearInterval(typing); node.textContent = text; }
      }, 22);
    }
    function show(o) {
      if (!el) build();
      cur = o;
      log.offers++; log.seen[o.id] = 1; save();
      $('.yes', el).textContent = o.yes || 'Do it';
      $('.no', el).textContent = o.no || 'No thanks';
      el.style.display = 'block';
      requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('show'); }); });
      type($('.agent-msg', el), o.msg);
      if (o.target) focus(o.target);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(function () { if (cur === o) close('ignored'); }, 16000);
    }
    function focus(t) {
      t = typeof t === 'string' ? $(t) : t; if (!t) return;
      t.classList.add('agent-focus');
      setTimeout(function () { t.classList.remove('agent-focus'); }, 4500);
    }
    function close(how) {
      if (!cur) return;
      var o = cur; cur = null; lastClose = Date.now();
      clearTimeout(hideTimer); clearInterval(typing);
      if (how === 'yes') { log.yes++; try { o.onYes && o.onYes(); } catch (e) {} }
      if (how === 'no') { log.no++; try { o.onNo && o.onNo(); } catch (e) {} }
      save();
      el.classList.remove('show');
      setTimeout(function () { if (!cur && el) el.style.display = 'none'; }, 420);
    }
    function dismiss(silent) { if (cur) close('ignored'); }
    function visible(t) {
      if (!t) return true;
      var r = t.getBoundingClientRect(), vh = w.innerHeight;
      var shown = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      return shown > Math.min(r.height, vh) * 0.4;
    }
    /* when({id, after, inView, dwell, test, msg, yes, no, onYes, onNo, target}) */
    function when(o) {
      if (log.seen[o.id]) return;
      var start = Date.now(), seenSince = 0, t = o.inView && (typeof o.inView === 'string' ? $(o.inView) : o.inView);
      if (o.inView && !t) return;
      var iv = setInterval(function () {
        if (log.seen[o.id]) { clearInterval(iv); return; }
        if (!on() || cur || d.hidden) return;
        var now = Date.now();
        if (now - start < (o.after || 0)) return;
        if (t) {
          if (visible(t)) { if (!seenSince) seenSince = now; } else { seenSince = 0; return; }
          if (now - seenSince < (o.dwell || 2500)) return;
        }
        if (now - lastScroll < 1100 || now - lastClose < 15000) return;
        if (o.test && !o.test()) return;
        clearInterval(iv);
        show(o);
      }, 400);
    }
    tally();
    return { when: when, dismiss: dismiss, tally: tally, focus: focus, on: on, declined: function () { return log.no; } };
  })();
  AA.agent = Agent;

  /* ---------- Inline video ---------- */
  function playInline(a) {
    var id = a.getAttribute('data-yt'); if (!id) return;
    var box = d.createElement('div');
    box.className = a.className + ' playing';
    box.innerHTML = a.innerHTML;
    a.parentNode.replaceChild(box, a);
    var th = $('.thumb', box);
    var f = d.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1';
    f.title = ($('b', box) || {}).textContent || 'Video';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    th.appendChild(f);
    var img = $('img', th); if (img) img.style.opacity = '0';
  }
  $$('a[data-yt]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
      e.preventDefault(); playInline(a);
    });
  });
  AA.playInline = function (sel) { var a = $(sel); if (a && a.hasAttribute('data-yt')) playInline(a); };

  /* ---------- Copy buttons ---------- */
  $$('[data-copy],[data-copy-from]').forEach(function (b) {
    b.addEventListener('click', function () {
      var from = b.getAttribute('data-copy-from'), src = from && $(from);
      var ps = src ? $$('p', src) : [];
      var txt = src ? (ps.length ? ps : [src]).map(function (p) { return p.textContent.replace(/\s+/g, ' ').trim(); }).join('\n\n') : b.getAttribute('data-copy'), label = b.textContent;
      function ok() { b.textContent = src ? 'Copied' : 'Link copied'; b.classList.add('done'); setTimeout(function () { b.textContent = label; b.classList.remove('done'); }, 2200); }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt).then(ok, function () { w.prompt('Copy this:', txt); }); }
      else { w.prompt('Copy this:', txt); }
    });
  });

  /* ---------- Selected writing rotator ----------
     Advances when the active segment's fill animation ends, so it never runs with motion off.
     Pauses on hover, on keyboard focus, when scrolled away, and with the pause button. */
  $$('[data-rotator]').forEach(function (root) {
    var slides = $$('.slide', root), segs = $$('.rseg', root), stage = $('.rot-stage', root);
    var pauseBtn = $('.rot-pause', root), count = $('.rot-count', root), n = slides.length, cur = 0, paused = false;
    function show(i, fromUser) {
      cur = (i + n) % n;
      slides.forEach(function (s, k) {
        var on = k === cur;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', on ? 'false' : 'true');
        if ('inert' in s) s.inert = !on;
      });
      segs.forEach(function (b, k) {
        b.classList.toggle('done', k < cur);
        b.classList.remove('active');
        if (k === cur) { void b.offsetWidth; b.classList.add('active'); b.setAttribute('aria-current', 'true'); }
        else b.removeAttribute('aria-current');
      });
      if (count) count.textContent = (cur + 1) + ' / ' + n;
      if (fromUser) stage.setAttribute('aria-live', 'polite');
    }
    function setPaused(p) {
      paused = p;
      root.classList.toggle('is-paused', p);
      pauseBtn.setAttribute('aria-pressed', p ? 'true' : 'false');
      pauseBtn.setAttribute('aria-label', p ? 'Resume the rotation' : 'Pause the rotation');
      stage.setAttribute('aria-live', p ? 'polite' : 'off');
    }
    segs.forEach(function (b, k) {
      b.addEventListener('click', function () { show(k, true); });
      $('.fill', b).addEventListener('animationend', function () { if (b.classList.contains('active')) show(cur + 1); });
    });
    $('.rot-prev', root).addEventListener('click', function () { show(cur - 1, true); });
    $('.rot-next', root).addEventListener('click', function () { show(cur + 1, true); });
    pauseBtn.addEventListener('click', function () { setPaused(!paused); });
    root.addEventListener('mouseenter', function () { root.classList.add('is-hover'); });
    root.addEventListener('mouseleave', function () { root.classList.remove('is-hover'); });
    root.addEventListener('focusin', function (e) { if (e.target.matches && e.target.matches(':focus-visible')) root.classList.add('is-focus'); });
    root.addEventListener('focusout', function (e) { if (!root.contains(e.relatedTarget)) root.classList.remove('is-focus'); });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1, true); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1, true); }
    });
    var x0 = null, y0 = null;
    stage.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') return; x0 = e.clientX; y0 = e.clientY; });
    stage.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(cur + (dx < 0 ? 1 : -1), true);
    });
    stage.addEventListener('pointercancel', function () { x0 = null; });
    if ('IntersectionObserver' in w) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { root.classList.toggle('is-offscreen', !e.isIntersecting); }); }, { threshold: 0.25 }).observe(root);
    }
    d.addEventListener('visibilitychange', function () { root.classList.toggle('is-hidden-tab', d.hidden); });
    show(0);
    root._rot = { show: show, current: function () { return cur; }, pause: setPaused };
  });

  /* ---------- Quotes under the home portrait ----------
     A new quote every nine seconds. Waits on hover, on keyboard focus, and off screen.
     The pause button stops it, and it never moves for visitors who turn off motion. */
  (function () {
    var link = $('.qrot'), nav = $('.qnav'); if (!link || !nav) return;
    var items = $$('li', link), n = items.length, i = 0, hold = false, seen = true, paused = false, last = Date.now();
    var count = $('.qcount', nav), pause = $('.qpause', nav);
    function show(k) {
      i = (k + n) % n; last = Date.now();
      items.forEach(function (li, j) { li.classList.toggle('on', j === i); li.setAttribute('aria-hidden', j === i ? 'false' : 'true'); });
      if (count) count.textContent = (i + 1) + ' / ' + n;
    }
    show(0);
    $('.qprev', nav).addEventListener('click', function () { show(i - 1); });
    $('.qnext', nav).addEventListener('click', function () { show(i + 1); });
    if (pause) pause.addEventListener('click', function () {
      paused = !paused; last = Date.now();
      pause.setAttribute('aria-pressed', paused ? 'true' : 'false');
      pause.setAttribute('aria-label', paused ? 'Resume the quotes' : 'Pause the quotes');
    });
    link.addEventListener('mouseenter', function () { hold = true; });
    link.addEventListener('mouseleave', function () { hold = false; });
    link.addEventListener('focus', function () { hold = true; });
    link.addEventListener('blur', function () { hold = false; });
    if ('IntersectionObserver' in w) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; }).observe(link);
    if (motionOn()) setInterval(function () { if (!paused && !hold && seen && !d.hidden && Date.now() - last >= 9000) show(i + 1); }, 1000);
  })();

  /* ---------- Contact ----------
     My email address is not written in any page, which keeps it away from spam bots.
     Each button on the contact page opens a message with a subject and a few questions,
     then shows the address in case the visitor's email program didn't open. */
  var ASK = {
    training: ['AI training', ['Organization', 'Who would be there, and about how many', 'What you would like covered', 'Possible dates', 'In person or online', 'How long', 'Budget']],
    philanthropy: ['AI for our foundation or nonprofit', ['Organization', 'Who would be there, and about how many', 'How your staff use AI now, if they do', 'What you would like covered', 'Possible dates', 'In person or online', 'Budget']],
    panel: ['Moderating a panel', ['Event and host', 'Date and place', 'Topic', 'Who is on the panel so far', 'Budget']],
    talk: ['Speaking request', ['Event and host', 'Date and place', 'Audience, and about how many', 'Topic you have in mind', 'How long', 'Budget']],
    press: ['Interview request', ['Outlet or show', 'Topic', 'Deadline or date', 'Phone, video, or in person']],
    other: ['', []]
  };
  $$('[data-mail]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = ASK[b.getAttribute('data-mail')] || ASK.other, box = $('#mailbox'); if (!box) return;
      var to = ['derek', 'agentsandagency.com'].join(String.fromCharCode(64));
      var body = 'Hi Derek,\r\n\r\n' + t[1].map(function (q) { return q + ':\r\n'; }).join('\r\n');
      var tail = (t[0] ? 'subject=' + encodeURIComponent(t[0]) + '&' : '') + 'body=' + encodeURIComponent(body);
      box.innerHTML = '<p>If nothing opened, you can write to me here:</p><p class="addr"><a class="to"></a>' +
        '<button type="button" class="copy">Copy address</button><a class="gm" target="_blank" rel="noopener">Open in Gmail</a></p>';
      box.classList.add('on');
      var link = $('.to', box), gm = $('.gm', box), cp = $('.copy', box);
      link.textContent = to; link.href = 'mail' + 'to:' + to + '?' + tail;
      gm.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) + (t[0] ? '&su=' + encodeURIComponent(t[0]) : '') + '&body=' + encodeURIComponent(body);
      cp.addEventListener('click', function () {
        function ok() { cp.textContent = 'Copied'; cp.classList.add('done'); }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(to).then(ok, function () { w.prompt('Copy this:', to); });
        else w.prompt('Copy this:', to);
      });
      link.click();
      if (box.getBoundingClientRect().bottom > w.innerHeight) box.scrollIntoView({ block: 'center', behavior: motionOn() ? 'smooth' : 'auto' });
    });
  });

  /* ---------- Footer year ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
