/* Desktop Fit Mode controls — desktop pointer devices only. */
(function () {
  'use strict';

  if (!window.matchMedia(
    '(min-width: 900px) and (hover: hover) and (pointer: fine)'
  ).matches) return;

  const exam = document.getElementById('exam');
  if (!exam || document.getElementById('desktopQuestionBadge')) return;

  const css = document.createElement('style');
  css.id = 'desktop-fit-mode-controls-v2';

  css.textContent = `
  @media (min-width:900px) and (hover:hover) and (pointer:fine) {

    body.pdf-focus #desktopQuestionBadge {
      position:fixed!important;
      z-index:5001!important;
      top:4px!important;
      left:8px!important;
      display:flex!important;
      flex-direction:column!important;
      justify-content:center!important;
      gap:5px!important;
      min-width:170px!important;
      padding:8px 14px!important;
      border:1px solid #60a5fa!important;
      border-radius:10px!important;
      background:linear-gradient(135deg,#0754c7,#123a91)!important;
      color:white!important;
      box-shadow:0 4px 16px #003b9c55!important;
      font:800 20px/1.2 system-ui,sans-serif!important;
      font-variant-numeric:tabular-nums!important;
      pointer-events:none!important;
    }

    #desktopQuestionBadge .dq-row {
      display:flex;
      align-items:center;
      gap:12px;
      white-space:nowrap;
    }

    #desktopQuestionBadge .dq-number {
      min-width:34px;
      font-size:21px;
      color:white;
    }

    #desktopQuestionBadge .dq-answer {
      color:#ffdf58;
      min-width:18px;
      text-align:center;
    }

    #desktopQuestionBadge .dq-row.previous {
      opacity:.78;
      font-size:18px;
    }

    body.pdf-focus #desktopQuestionToggle {
      position:fixed!important;
      z-index:6002!important;
      top:4px!important;
      right:105px!important;
      display:flex!important;
      align-items:center!important;
      justify-content:center!important;
      width:42px!important;
      height:38px!important;
      padding:0!important;
      border:1px solid #f4c84c!important;
      border-radius:10px!important;
      background:linear-gradient(145deg,#125bd4,#073b9d)!important;
      color:white!important;
      font-size:25px!important;
      font-weight:900!important;
      cursor:pointer!important;
    }

    body.pdf-focus #exam .exam-timer-dock {
      left:164px!important;
      right:155px!important;
      top:0!important;
      height:46px!important;
      justify-content:center!important;
      background:linear-gradient(90deg,#111827,#172b50)!important;
      border-bottom:1px solid #294b7a!important;
    }

    body.pdf-focus #exam .exam-timer-dock .timer {
      font-size:15px!important;
      min-width:88px!important;
    }

    body.pdf-focus #exam>.panel:nth-child(3) {
      top:46px!important;
      bottom:142px!important;
    }

    body.pdf-focus #exam>.panel:nth-child(4) {
      position:fixed!important;
      z-index:80!important;
      left:0!important;
      right:0!important;
      bottom:42px!important;
      height:100px!important;
      min-height:100px!important;
      box-sizing:border-box!important;
      padding:8px!important;
      overflow:visible!important;
      display:flex!important;
      align-items:center!important;
      justify-content:center!important;
      background:linear-gradient(110deg,#101d42,#092b62)!important;
      border-top:2px solid #2469c7!important;
    }

    body.pdf-focus #exam #currentLabel {
      display:none!important;
    }

    body.pdf-focus #exam #choices {
      display:flex!important;
      position:relative!important;
      flex:0 1 500px!important;
      align-items:center!important;
      justify-content:center!important;
      flex-wrap:nowrap!important;
      gap:12px!important;
      width:auto!important;
      max-width:500px!important;
      margin:0!important;
      padding:0!important;
    }

    body.pdf-focus #exam #choices #choiceQuestionNumber {
      display:none!important;
    }

    body.pdf-focus #exam #choices #flagQuestion {
      display:flex!important;
      flex:0 0 40px!important;
      width:40px!important;
      min-width:40px!important;
      height:40px!important;
      min-height:40px!important;
      padding:0!important;
      margin:0 4px 0 0!important;
      align-items:center!important;
      justify-content:center!important;
      font-size:22px!important;
      line-height:1!important;
      position:relative!important;
      z-index:2!important;
    }

    body.pdf-focus #exam #choices .choice {
      flex:0 0 68px!important;
      width:68px!important;
      max-width:68px!important;
      min-width:68px!important;
      height:68px!important;
      min-height:68px!important;
      box-sizing:border-box!important;
      padding:4px!important;
      margin:0!important;
      border:2px solid #4c82ce!important;
      border-radius:11px!important;
      background:linear-gradient(145deg,#174d9b,#0d3674)!important;
      color:white!important;
      font-size:22px!important;
      font-weight:850!important;
    }

    body.pdf-focus #exam #choices .choice.selected {
      border:2px solid #ffe05a!important;
      background:linear-gradient(145deg,#ffe56b,#f4b900)!important;
      color:#10244b!important;
    }

    body.pdf-focus #exam>.panel:nth-child(4) .actions {
      position:absolute!important;
      inset:0!important;
      display:block!important;
      margin:0!important;
      padding:0!important;
      pointer-events:none!important;
    }

    body.pdf-focus #exam>.panel:nth-child(4) .actions>div {
      display:contents!important;
    }

    body.pdf-focus #exam #prevBtn,
    body.pdf-focus #exam #nextBtn {
      position:absolute!important;
      top:24px!important;
      width:94px!important;
      height:52px!important;
      min-height:52px!important;
      padding:5px!important;
      border:1px solid #6ba7ff!important;
      border-radius:12px!important;
      background:linear-gradient(145deg,#164e9d,#0a3475)!important;
      color:white!important;
      font-size:14px!important;
      font-weight:800!important;
      pointer-events:auto!important;
    }

    body.pdf-focus #exam #prevBtn {
      left:calc(50% - 360px)!important;
    }

    body.pdf-focus #exam #nextBtn {
      right:calc(50% - 360px)!important;
      background:linear-gradient(145deg,#0878f9,#0750c6)!important;
    }

    body.pdf-focus #exam #finishBtn {
      position:absolute!important;
      right:10px!important;
      bottom:7px!important;
      width:130px!important;
      height:34px!important;
      min-height:34px!important;
      margin:0!important;
      padding:5px 8px!important;
      border-radius:9px!important;
      font-size:13px!important;
      font-weight:850!important;
      pointer-events:auto!important;
    }

    body.pdf-focus #exam #clearBtn {
      display:none!important;
    }

    body.pdf-focus #questionNavigator:not([open]) {
      display:none!important;
    }

    body.pdf-focus #questionNavigator[open] {
      display:block!important;
      position:fixed!important;
      z-index:6001!important;
      top:50px!important;
      right:12px!important;
      left:auto!important;
      bottom:auto!important;
      width:min(430px,46vw)!important;
      max-height:68dvh!important;
      overflow:auto!important;
      padding:10px!important;
      border:1px solid #7db8ff!important;
      border-radius:14px!important;
      background:white!important;
      color:#14213d!important;
      box-shadow:0 12px 36px #001b4d55!important;
    }

    body.pdf-focus #questionNavigator[open]>summary {
      padding:8px 10px!important;
      margin-bottom:8px!important;
      border-radius:8px!important;
      background:#123c83!important;
      color:white!important;
      cursor:pointer!important;
    }

    body.pdf-focus #questionNavigator[open] #questionGrid {
      display:grid!important;
      grid-template-columns:repeat(8,minmax(0,1fr))!important;
      gap:6px!important;
      max-height:54dvh!important;
      overflow:auto!important;
    }

    body.pdf-focus #questionNavigator[open] .qnum {
      min-height:36px!important;
      padding:5px 2px!important;
      border:1px solid #c7d5e8!important;
      border-radius:8px!important;
      background:#f2f6fc!important;
      color:#15233a!important;
      font-size:14px!important;
      font-weight:750!important;
    }

    body.pdf-focus #questionNavigator[open] .qnum.done {
      background:#e2f6e9!important;
      border-color:#8bd1a5!important;
      color:#126238!important;
    }

    body.pdf-focus #questionNavigator[open] .qnum.current {
      outline:3px solid #1266e8!important;
      background:#1765df!important;
      color:white!important;
    }

    body.pdf-focus #questionNavigator[open] .qnum.flagged {
      box-shadow:inset 0 0 0 2px #e4a11b!important;
    }
  }`;

  document.head.appendChild(css);

  const badge = document.createElement('div');
  badge.id = 'desktopQuestionBadge';
  badge.setAttribute('aria-live', 'polite');
  badge.innerHTML =
    '<div class="dq-row previous"><span class="dq-number">--</span><span class="dq-answer">—</span></div>' +
    '<div class="dq-row current"><span class="dq-number">01</span><span class="dq-answer">—</span></div>';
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
  if (nav && nav.parentElement !== document.body) {
    document.body.appendChild(nav);
  }
  const previousNumber = badge.querySelector('.previous .dq-number');
  const previousAnswer = badge.querySelector('.previous .dq-answer');
  const currentNumber = badge.querySelector('.current .dq-number');
  const currentAnswer = badge.querySelector('.current .dq-answer');

  function syncBadge() {
    try {
      const q = Number(state.current || 1);
      const answers = state.answers || {};

      previousNumber.textContent =
        q > 1 ? String(q - 1).padStart(2, '0') : '--';

      previousAnswer.textContent =
        q > 1 ? (answers[q - 1] || '—') : '—';

      currentNumber.textContent = String(q).padStart(2, '0');
      currentAnswer.textContent = answers[q] || '—';
    } catch (_) {}
  }

  function syncToggle() {
    if (!nav) return;
    toggle.setAttribute('aria-expanded', String(nav.open));
    toggle.textContent = nav.open ? '▴' : '▾';
    toggle.title = nav.open
      ? 'Close question navigator'
      : 'Open question navigator';
    toggle.setAttribute('aria-label', toggle.title);
  }

  toggle.addEventListener('click', function () {
    if (!nav) return;
    nav.open = !nav.open;
    syncToggle();
  });

  if (nav) {
    nav.addEventListener('toggle', syncToggle);

    nav.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('.qnum')) {
        window.setTimeout(function () {
          nav.open = false;
          syncToggle();
        }, 0);
      }
    });
  }

  const choices = document.getElementById('choices');
  const currentLabel = document.getElementById('currentLabel');

  if (window.MutationObserver && choices) {
    new MutationObserver(syncBadge).observe(choices, {
      childList:true,
      subtree:true,
      attributes:true
    });
  }

  if (window.MutationObserver && currentLabel) {
    new MutationObserver(syncBadge).observe(currentLabel, {
      childList:true,
      characterData:true,
      subtree:true
    });
  }

  syncBadge();
  syncToggle();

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
})();
