/* Desktop Fit Mode controls — desktop pointer devices only. */
(function () {
  'use strict';
  if (!window.matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)').matches) return;

  const exam = document.getElementById('exam');
  if (!exam || document.getElementById('desktopQuestionBadge')) return;

  const css = document.createElement('style');
  css.id = 'desktop-fit-mode-controls-v1';
  css.textContent = `
    #questionNavigator { display:none!important; }
    @media (min-width:900px) and (hover:hover) and (pointer:fine) {
      body.pdf-focus #desktopQuestionBadge {
        position:fixed; z-index:5001; top:5px; left:8px;
        display:flex; align-items:center; justify-content:center; gap:12px;
        min-width:146px; height:38px; padding:3px 15px;
        border:1px solid #60a5fa; border-radius:11px;
        background:linear-gradient(135deg,#0754c7,#123a91);
        color:#fff; box-shadow:0 4px 16px #003b9c55;
        font:800 23px/1 system-ui,sans-serif; font-variant-numeric:tabular-nums;
        user-select:none; -webkit-user-select:none; pointer-events:none;
      }
      body.pdf-focus #desktopQuestionBadge .dq-number { color:#fff; }
      body.pdf-focus #desktopQuestionBadge .dq-divider { width:2px; height:25px; border-radius:2px; background:#9fc7ff; }
      body.pdf-focus #desktopQuestionBadge .dq-answer { color:#ffdf58; }
      body.pdf-focus #desktopQuestionToggle {
        position:fixed; z-index:5002; top:4px; right:8px;
        display:none; align-items:center; justify-content:center;
        width:42px; height:38px; padding:0;
        border:1px solid #f4c84c; border-radius:10px;
        background:linear-gradient(145deg,#125bd4,#073b9d);
        color:#fff; font-size:25px; font-weight:900; line-height:1;
        box-shadow:0 4px 14px #003b9c55; cursor:pointer;
        user-select:none; -webkit-user-select:none;
      }
      body.pdf-focus #desktopQuestionToggle { display:flex; }
      body.pdf-focus #exam .exam-timer-dock {
        left:164px!important; right:132px!important; top:0!important;
        height:46px!important; justify-content:center!important;
        background:linear-gradient(90deg,#111827,#172b50)!important;
        border-bottom:1px solid #294b7a!important;
      }
      body.pdf-focus #exam .exam-timer-dock .timer { font-size:15px!important; min-width:88px!important; }
      body.pdf-focus #exam>.panel:nth-child(3) { top:46px!important; bottom:86px!important; }
      body.pdf-focus #exam>.panel:nth-child(4) {
        height:86px!important; min-height:86px!important;
        padding:8px 126px!important; overflow:visible!important;
        display:flex!important; flex-direction:row!important;
        align-items:center!important; justify-content:center!important;
        background:linear-gradient(110deg,#101d42,#092b62)!important;
        border-top:2px solid #2469c7!important; box-shadow:0 -5px 18px #071b3a22!important;
      }
      body.pdf-focus #exam #choices {
        display:flex!important; flex:1 1 auto!important; align-items:center!important;
        justify-content:center!important; flex-wrap:nowrap!important; gap:9px!important;
        width:100%!important; max-width:720px!important; margin:0!important; padding:0!important;
      }
      body.pdf-focus #exam #choices #choiceQuestionNumber,
      body.pdf-focus #exam #choices #flagQuestion { display:none!important; }
      body.pdf-focus #exam #choices .choice {
        flex:1 1 0!important; width:auto!important; max-width:88px!important;
        min-width:42px!important; height:52px!important; min-height:52px!important;
        padding:4px!important; margin:0!important;
        border:2px solid #4c82ce!important; border-radius:11px!important;
        background:linear-gradient(145deg,#174d9b,#0d3674)!important;
        color:#fff!important; font-size:22px!important; font-weight:850!important;
        box-shadow:0 3px 10px #001a4933!important;
        user-select:none!important; -webkit-user-select:none!important;
      }
      body.pdf-focus #exam #choices .choice.selected {
        border:2px solid #ffe05a!important;
        background:linear-gradient(145deg,#ffe56b,#f4b900)!important;
        color:#10244b!important; box-shadow:0 0 0 3px #ffdf5a44,0 4px 12px #001a4944!important;
      }
      body.pdf-focus #exam>.panel:nth-child(4) .actions {
        position:absolute!important; inset:0!important; display:block!important;
        margin:0!important; padding:0!important; pointer-events:none!important;
      }
      body.pdf-focus #exam>.panel:nth-child(4) .actions>div { display:contents!important; }
      body.pdf-focus #exam #prevBtn,
      body.pdf-focus #exam #nextBtn {
        position:absolute!important; top:14px!important;
        width:108px!important; height:56px!important; min-height:56px!important;
        padding:6px 9px!important; border:1px solid #6ba7ff!important;
        border-radius:14px!important; background:linear-gradient(145deg,#164e9d,#0a3475)!important;
        color:#fff!important; font-size:15px!important; font-weight:800!important;
        box-shadow:0 4px 12px #001a4944!important; pointer-events:auto!important;
        user-select:none!important; -webkit-user-select:none!important;
      }
      body.pdf-focus #exam #prevBtn { left:10px!important; }
      body.pdf-focus #exam #nextBtn {
        right:10px!important; background:linear-gradient(145deg,#0878f9,#0750c6)!important;
        border:1px solid #7db8ff!important;
      }
      body.pdf-focus #exam #clearBtn { display:none!important; }
      body.pdf-focus #questionNavigator[open] {
        display:block!important; position:fixed!important; z-index:6000!important;
        top:50px!important; right:12px!important; left:auto!important; bottom:auto!important;
        width:min(430px,46vw)!important; max-height:68dvh!important; overflow:auto!important;
        padding:10px!important; border:1px solid #7db8ff!important; border-radius:14px!important;
        background:#fff!important; color:#14213d!important; box-shadow:0 12px 36px #001b4d55!important;
        user-select:none!important; -webkit-user-select:none!important;
      }
      body.pdf-focus #questionNavigator[open]>summary {
        padding:8px 10px!important; margin:0 0 8px!important; border-radius:8px!important;
        background:#123c83!important; color:#fff!important; font-size:15px!important;
        user-select:none!important; -webkit-user-select:none!important;
      }
      body.pdf-focus #questionNavigator[open] #questionGrid {
        display:grid!important; grid-template-columns:repeat(8,minmax(0,1fr))!important;
        gap:6px!important; max-height:54dvh!important; overflow:auto!important;
      }
      body.pdf-focus #questionNavigator[open] #questionGrid .qnum {
        min-height:36px!important; height:auto!important; padding:5px 2px!important;
        border:1px solid #c7d5e8!important; border-radius:8px!important;
        background:#f2f6fc!important; color:#15233a!important; font-size:14px!important;
        font-weight:750!important; user-select:none!important; -webkit-user-select:none!important;
        -webkit-touch-callout:none!important;
      }
      body.pdf-focus #questionNavigator[open] #questionGrid .qnum.done {
        background:#e2f6e9!important; border-color:#8bd1a5!important; color:#126238!important;
      }
      body.pdf-focus #questionNavigator[open] #questionGrid .qnum.current {
        outline:3px solid #1266e8!important; background:#1765df!important; color:#fff!important;
      }
      body.pdf-focus #questionNavigator[open] #questionGrid .qnum.flagged {
        box-shadow:inset 0 0 0 2px #e4a11b!important;
      }
    }`;
  document.head.appendChild(css);

  const badge = document.createElement('div');
  badge.id = 'desktopQuestionBadge';
  badge.setAttribute('aria-live', 'polite');
  badge.setAttribute('aria-label', 'Current question and selected answer');
  badge.innerHTML = '<span class="dq-number">01</span><span class="dq-divider"></span><span class="dq-answer">—</span>';
  document.body.appendChild(badge);

  const toggle = document.createElement('button');
  toggle.id = 'desktopQuestionToggle';
  toggle.type = 'button';
  toggle.textContent = '▾';
  toggle.title = 'Open question navigator';
  toggle.setAttribute('aria-label', toggle.title);
  toggle.setAttribute('aria-expanded', 'false');
  document.body.appendChild(toggle);

  const nav = document.getElementById('questionNavigator');
  const grid = document.getElementById('questionGrid');
  if (nav && nav.parentElement !== document.body) document.body.appendChild(nav);

  const numberNode = badge.querySelector('.dq-number');
  const answerNode = badge.querySelector('.dq-answer');
  function syncBadge() {
    try {
      const q = Number(state.current || 1);
      numberNode.textContent = String(q).padStart(2, '0');
      answerNode.textContent = (state.answers && state.answers[q]) || '—';
    } catch (_) {}
  }

  toggle.addEventListener('click', function () {
    if (!nav) return;
    nav.open = !nav.open;
    toggle.setAttribute('aria-expanded', String(nav.open));
    toggle.textContent = nav.open ? '▴' : '▾';
    toggle.title = nav.open ? 'Close question navigator' : 'Open question navigator';
    toggle.setAttribute('aria-label', toggle.title);
  });

  if (nav) {
    nav.addEventListener('toggle', function () {
      toggle.setAttribute('aria-expanded', String(nav.open));
      toggle.textContent = nav.open ? '▴' : '▾';
      toggle.title = nav.open ? 'Close question navigator' : 'Open question navigator';
    });
    nav.addEventListener('click', function (event) {
      if (event.target && event.target.closest && event.target.closest('.qnum')) {
        window.setTimeout(function () { nav.open = false; }, 0);
      }
    });
  }

  const choices = document.getElementById('choices');
  if (choices && window.MutationObserver) {
    new MutationObserver(syncBadge).observe(choices, { childList:true, subtree:true, attributes:true });
  }
  const currentLabel = document.getElementById('currentLabel');
  if (currentLabel && window.MutationObserver) {
    new MutationObserver(syncBadge).observe(currentLabel, { childList:true, characterData:true, subtree:true });
  }
  syncBadge();

  let lastNavigationClick = 0;
  ['prevBtn', 'nextBtn'].forEach(function (id) {
    const button = document.getElementById(id);
    if (!button) return;
    button.addEventListener('click', function (event) {
      const now = Date.now();
      if (now - lastNavigationClick < 220) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      lastNavigationClick = now;
    }, true);
  });

  if (grid) {
    grid.addEventListener('mousedown', function (event) {
      if (event.detail > 1) event.preventDefault();
    });
    grid.addEventListener('dragstart', function (event) { event.preventDefault(); });
    grid.addEventListener('contextmenu', function (event) {
      if (event.target && event.target.closest && event.target.closest('.qnum')) event.preventDefault();
    });
  }
})();