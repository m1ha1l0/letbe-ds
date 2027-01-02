/**
 * lb-chat-composer-popover.js — letbe-ds compact composer in a popover
 *
 * Loaded as a separate <script> after lb-chat.js. Self-registers the
 * `LB.openComposerPopover()` factory. Ships ONE exported function;
 * no auto-init selector. Composer popover is summoned imperatively,
 * normally in response to a selection event from another component
 * (LB.Timeline's lb-timeline-selection, a text-selection range on a
 * canvas surface, etc.).
 *
 *   LB.openComposerPopover(opts)
 *     opts.anchor          required — Element | DOMRect | {x,y,width,height}
 *                          target rect to anchor to (viewport coords)
 *     opts.placement       'bottom' | 'top'  (default 'bottom')
 *     opts.contextChip     optional — {label, kind} appended as a chip
 *     opts.prefill         optional — initial textarea value
 *     opts.tools           optional — same array as composer.setTools()
 *     opts.models          optional — same array as composer.setModels()
 *     opts.currentModel    optional — model id from opts.models
 *     opts.commands        optional — array passed through to
 *                          composer.registerCommand() one by one
 *     opts.placeholder     optional — textarea placeholder override
 *     opts.onSubmit        optional — function(value, context) →
 *                          if returns false the popover stays open
 *     opts.onClose         optional — function() called when dismissed
 *     opts.autoCloseOnSubmit  default true; if false the consumer
 *                          owns dismissal via .close()
 *
 *   Returns { el, composer, close() }.
 *
 * Per the pluggable-engine rule, this module does NOT:
 *   - know what moves inside your own engine: the popover follows an
 *     Element anchor, and a rect (a text selection, a region) moves with
 *     the element it lies on as the page or an area scrolls. When a canvas
 *     or an editor pans by itself, call handle.reposition(rect).
 *   - own dismissal semantics — outside-click + Esc + Tab-out are
 *     baked in; anything else is consumer territory.
 *
 * Per the no-fork rule, this module consumes:
 *   - LB.Composer                                  the composer engine
 *   - .lb-popover                                  surface chrome
 *   - .lb-composer + .lb-composer__row             markup
 *   - .lb-icon-btn (primary send, secondary stop)  buttons
 *
 * No bespoke surface, no bespoke composer skin.
 */

(function () {
  'use strict';

  if (typeof window === 'undefined' || !window.LB) {
    console.error('[lb-chat-composer-popover] LB is not defined — load js/lb.js + js/components/lb-chat.js first');
    return;
  }

  const LB = window.LB;
  const L = LB.labels.text, Lh = LB.labels.html; // words: see LABELS in js/lb.js
  LB.labels.add({
    askSelection: 'Ask about this selection…', composeSelection: 'Compose message about selection',
    send: 'Send', stop: 'Stop',
  });

  if (!LB.Composer) {
    console.error('[lb-chat-composer-popover] LB.Composer is not defined — load js/components/lb-chat.js first');
    return;
  }

  // Single per-document popover. Calling openComposerPopover again
  // closes any existing one — same semantics as a one-instance modal.
  let _active = null;

  function rectFromAnchor(anchor) {
    if (!anchor) return null;
    if (anchor instanceof Element) return anchor.getBoundingClientRect();
    // DOMRect or {x,y,width,height}
    const x = anchor.x ?? anchor.left ?? 0;
    const y = anchor.y ?? anchor.top  ?? 0;
    const w = anchor.width  ?? 0;
    const h = anchor.height ?? 0;
    return {
      x, y, width: w, height: h,
      top: y, left: x, right: x + w, bottom: y + h,
    };
  }

  // v between lo and hi; lo wins when there is no room for both.
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi));

  // A rect as an anchor of its own, so it moves as an element would: held
  // to what it lies on, the smallest element around all of it, or the
  // scroll area it is in (a selection across two messages).
  function anchorOn(rect, surface) {
    const de = document.documentElement;
    const x = clamp((rect.left + rect.right) / 2, 0, de.clientWidth - 1);
    const y = clamp((rect.top + rect.bottom) / 2, 0, de.clientHeight - 1);
    let host = document.elementsFromPoint(x, y).find((el) => !surface.contains(el));
    if (!host) return null;
    const holds = (b) => b.left <= rect.left + 1 && b.right >= rect.right - 1 && b.top <= rect.top + 1 && b.bottom >= rect.bottom - 1;
    const scrolls = (el) => /auto|scroll/.test(getComputedStyle(el).overflow);
    while (host.parentElement && !scrolls(host) && !holds(host.getBoundingClientRect())) host = host.parentElement;
    // The page's own scroll already moves <html>; an inner area stays put
    // while its content moves.
    const scrollX = () => (host === de ? 0 : host.scrollLeft);
    const scrollY = () => (host === de ? 0 : host.scrollTop);
    const from = host.getBoundingClientRect();
    const dx = rect.left - from.left + scrollX();
    const dy = rect.top - from.top + scrollY();
    const width = Math.max(1, rect.right - rect.left);
    const height = Math.max(1, rect.bottom - rect.top);
    return {
      parentElement: host,
      get isConnected() { return host.isConnected; },
      getBoundingClientRect() {
        const now = host.getBoundingClientRect();
        if (!now.width && !now.height) return now; // hidden
        const left = now.left + dx - scrollX();
        const top = now.top + dy - scrollY();
        return { left, top, width, height, right: left + width, bottom: top + height };
      },
      addEventListener: (...args) => host.addEventListener(...args),
      removeEventListener: (...args) => host.removeEventListener(...args),
    };
  }

  // The canonical composer markup, compacted: chips row + input row +
  // footer (tools + model). Footer only present when tools/models are
  // configured — left empty otherwise so the popover stays slim.
  function buildComposerMarkup(opts) {
    const placeholder = opts.placeholder || L('askSelection');
    let html = ''
      + '<div class="lb-composer lb-composer--popover" data-lb-composer>'
      +   '<div class="lb-composer__chips lb-composer__chips--empty" data-lb-composer-chips></div>'
      +   '<div class="lb-composer__row">'
      +     '<textarea data-lb-composer-input placeholder="' + escapeAttr(placeholder) + '" rows="1"></textarea>'
      +     '<div class="lb-composer__actions">'
      +       '<button type="button" class="lb-icon-btn lb-icon-btn--primary lb-icon-btn--small" data-lb-composer-send aria-label="' + Lh('send') + '"><span data-lb-icon="send" aria-hidden="true"></span></button>'
      +       '<button type="button" class="lb-icon-btn lb-icon-btn--secondary lb-icon-btn--small" data-lb-composer-stop aria-label="' + Lh('stop') + '" hidden><span data-lb-icon="square-rounded" aria-hidden="true"></span></button>'
      +     '</div>'
      +   '</div>';
    // Footer only present if we have tools or models.
    const hasFooter = (opts.tools && opts.tools.length) || (opts.models && opts.models.length);
    if (hasFooter) {
      html += ''
      +   '<div class="lb-composer__footer">'
      +     '<div class="lb-composer__tools" data-lb-composer-tools></div>'
      +     '<div class="lb-composer__model" data-lb-composer-model></div>'
      +   '</div>';
    }
    html += '</div>';
    return html;
  }

  function escapeAttr(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  }

  function openComposerPopover(opts) {
    opts = opts || {};
    // Close any existing popover first — one-at-a-time.
    if (_active) { _active.close(); _active = null; }

    const anchorRect = rectFromAnchor(opts.anchor);
    if (!anchorRect) {
      console.warn('[lb-chat-composer-popover] no anchor provided');
      return null;
    }

    // Surface: a .lb-popover mounted on the body, fixed, in the top layer
    // where the browser has it (the same approach as the ConvList kebab).
    const surface = document.createElement('div');
    surface.className = 'lb-popover lb-composer-popover-surface';
    surface.setAttribute('role', 'dialog');
    surface.setAttribute('aria-modal', 'false');
    surface.setAttribute('aria-label', opts.ariaLabel || L('composeSelection'));
    surface.style.position = 'fixed';

    // Build the inner composer.
    surface.innerHTML = buildComposerMarkup(opts);
    if (window.LB && window.LB.inheritMotion) window.LB.inheritMotion(surface, opts.anchor instanceof Element ? opts.anchor : null);
    document.body.appendChild(surface);
    if (typeof surface.showPopover === 'function') {
      surface.setAttribute('popover', 'manual');
      surface.showPopover();
    }

    // Wire LB.Composer onto the freshly-injected node, plus icon swap.
    const composerEl = surface.querySelector('[data-lb-composer]');
    if (LB.init)      LB.init(surface);
    if (LB.initIcons) LB.initIcons(surface);
    const composer = composerEl && composerEl._lbComposer;

    // Optional configuration — tools / models / commands / prefill /
    // context chip. All consumed via the public Composer API.
    if (composer) {
      if (Array.isArray(opts.tools) && opts.tools.length)   composer.setTools(opts.tools);
      if (Array.isArray(opts.models) && opts.models.length) composer.setModels(opts.models, opts.currentModel);
      if (Array.isArray(opts.commands)) opts.commands.forEach((c) => composer.registerCommand(c));
      if (opts.prefill != null)        composer.setValue(opts.prefill);
      if (opts.contextChip) {
        composer.addChip({
          id: opts.contextChip.id || 'ctx',
          label: opts.contextChip.label,
          kind: opts.contextChip.kind || 'context',
          removable: opts.contextChip.removable !== false,
          data: opts.contextChip.data || null,
        });
      }
    }

    // ── Placement ──
    // Centred under the anchor ('bottom', the default) or over it ('top'),
    // on the other side when only that one has room. It keeps the side it
    // is on for as long as it fits, so it doesn't jump while someone types.
    const placement = opts.placement === 'top' ? 'top' : 'bottom';
    let anchor, rect, area, side, seen, stopFollow;

    // An anchor that scrolled out of sight counts as sitting at the edge
    // it went past: a popover with text in it waits there. One that is
    // hidden or gone keeps its last place.
    function readAnchor() {
      if (!anchor) return;
      const r = anchor.getBoundingClientRect();
      seen = r.width || r.height ? 'here' : 'gone';
      if (seen === 'gone') return;
      const c = area = LB.floating.clipRect(anchor);
      rect = {
        left: clamp(r.left, c.left, c.right), right: clamp(r.right, c.left, c.right),
        top: clamp(r.top, c.top, c.bottom), bottom: clamp(r.bottom, c.top, c.bottom),
      };
      if (r.bottom <= c.top || r.top >= c.bottom || r.right <= c.left || r.left >= c.right) seen = 'away';
    }

    // No text and nothing attached: nothing to lose.
    function isEmpty() {
      if (!composer) return false;
      const own = opts.contextChip ? opts.contextChip.id || 'ctx' : null;
      return !composer.getValue().trim() && composer.getChips().every((c) => c.id === own);
    }

    // The anchor scrolled out of sight: an empty popover closes, as a menu
    // does. Not when the window got smaller under it (a phone's keyboard
    // opening): place() has run on that resize, so it was 'away' before.
    function lost() {
      const before = seen;
      place();
      if (before === 'here' && seen === 'away' && isEmpty()) handle.close();
    }

    function place() {
      readAnchor();
      const gap = 8;
      const margin = 8;
      const vw = document.documentElement.clientWidth;
      const vh = document.documentElement.clientHeight;
      const scrolled = surface.scrollTop;
      surface.style.maxHeight = surface.style.overflowY = '';
      if (surface.offsetHeight > vh - 2 * margin) {
        surface.style.maxHeight = (vh - 2 * margin) + 'px';
        surface.style.overflowY = 'auto';
        surface.scrollTop = scrolled;
      }
      const w = surface.offsetWidth;
      const h = surface.offsetHeight;
      const room = { top: rect.top - gap - margin, bottom: vh - margin - gap - rect.bottom };
      const other = side === 'top' ? 'bottom' : 'top';
      if (h > room[side] && room[other] > room[side]) side = other;
      const top = side === 'top' ? rect.top - gap - h : rect.bottom + gap;
      const left = (rect.left + rect.right) / 2 - w / 2;
      // Inside the anchor's own column when it fits there, so it doesn't
      // cover the sidebar next to it (as LB.Popover).
      const [lo, hi] = area && area.right - area.left - 2 * margin >= w ? [area.left, area.right] : [0, vw];
      surface.style.top  = clamp(top, margin, vh - margin - h) + 'px';
      surface.style.left = clamp(left, lo + margin, hi - margin - w) + 'px';
    }

    function hold(newAnchor, newRect) {
      if (stopFollow) stopFollow();
      anchor = newAnchor instanceof Element ? newAnchor : anchorOn(newRect, surface);
      rect = newRect;
      area = null;
      side = placement;
      place();
      stopFollow = anchor ? LB.floating.follow(anchor, surface, place, lost) : null;
    }

    hold(opts.anchor, anchorRect);
    // Before the next paint, so it grows away from the anchor as lines are
    // typed and never over it.
    const grown = typeof ResizeObserver === 'function' ? new ResizeObserver(place) : null;
    if (grown) grown.observe(surface);
    window.addEventListener('resize', place);
    // Focus the textarea so the user can immediately type.
    requestAnimationFrame(() => { if (composer && surface.isConnected) composer.focus(); });

    // ── Dismissal: outside-click, Esc, Tab-out ──
    const onSubmit = (e) => {
      const value = e.detail && e.detail.value;
      const ctx = {
        contextChip: opts.contextChip || null,
        anchorRect,
        model: composer ? composer.getModel?.() : null,
      };
      let keepOpen = false;
      if (typeof opts.onSubmit === 'function') {
        keepOpen = opts.onSubmit(value, ctx) === false;
      }
      if (!keepOpen && opts.autoCloseOnSubmit !== false) {
        handle.close();
      } else {
        composer.clear();
        composer.setState('idle');
      }
    };

    composerEl.addEventListener('lb-composer-submit', onSubmit);

    const outsideHandler = (e) => {
      if (!surface.contains(e.target)) handle.close();
    };
    const keyHandler = (e) => {
      // defaultPrevented: Esc closed the command list inside the composer.
      if (e.key === 'Escape' && !e.defaultPrevented) {
        e.preventDefault();
        handle.close();
      }
    };

    // Defer attaching the outside handler so the event that opened us
    // (typically a pointerup or click on the anchor) doesn't trip it.
    setTimeout(() => {
      if (!surface.isConnected) return;
      document.addEventListener('pointerdown', outsideHandler, true);
      document.addEventListener('keydown', keyHandler);
    }, 0);

    const handle = {
      el: surface,
      composer,
      close() {
        if (!surface.isConnected) return;
        if (stopFollow) stopFollow();
        if (grown) grown.disconnect();
        window.removeEventListener('resize', place);
        document.removeEventListener('pointerdown', outsideHandler, true);
        document.removeEventListener('keydown', keyHandler);
        composerEl.removeEventListener('lb-composer-submit', onSubmit);
        surface.remove();
        if (_active === handle) _active = null;
        if (typeof opts.onClose === 'function') opts.onClose();
      },
      reposition(newAnchor) {
        const newRect = rectFromAnchor(newAnchor);
        if (newRect) hold(newAnchor, newRect);
      },
    };

    _active = handle;
    return handle;
  }

  // ─── PUBLIC API ───────────────────────────────────────────
  // No LB.register — this is summoned imperatively, not auto-init.
  LB.openComposerPopover = openComposerPopover;
})();
