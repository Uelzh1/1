/* 智慧山工院 · UI kit: sheets, toasts, pickers */
(function (global) {
  'use strict';

  var S = global.SGY.store;
  var ui = {};
  var overlayRoot = null;
  var toastRoot = null;

  function esc(value) {
    return String(value === undefined || value === null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  ui.esc = esc;

  ui.init = function () {
    overlayRoot = document.getElementById('overlay-root');
    toastRoot = document.getElementById('toast-root');
  };

  /* ---------------- toast ---------------- */
  ui.toast = function (message, type, duration) {
    if (!toastRoot) return;
    var el = document.createElement('div');
    el.className = 'toast' + (type ? ' is-' + type : '');
    el.textContent = message;
    toastRoot.appendChild(el);
    var ms = duration || 2200;
    setTimeout(function () {
      el.classList.add('is-out');
      setTimeout(function () { el.remove(); }, 220);
    }, ms);
  };

  ui.haptic = function () {
    try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) { /* noop */ }
  };

  /* ---------------- sheet ---------------- */
  var activeClose = null;

  function sheet(opts) {
    opts = opts || {};
    /* only one sheet at a time */
    if (activeClose) activeClose(null);
    return new Promise(function (resolve) {
      var mask = document.createElement('div');
      mask.className = 'sheet-mask';
      var wrap = document.createElement('div');
      wrap.className = 'sheet-wrap';
      wrap.setAttribute('role', 'dialog');
      wrap.setAttribute('aria-modal', 'true');

      var buttonsHtml = '';
      if (opts.buttons && opts.buttons.length) {
        buttonsHtml = '<div class="sheet-foot">' + opts.buttons.map(function (b, i) {
          var cls = 'sheet-btn' + (b.primary ? ' is-primary' : '') + (b.danger ? ' is-danger' : '');
          return '<button type="button" class="' + cls + '" data-btn="' + i + '">' + esc(b.label) + '</button>';
        }).join('') + '</div>';
      }

      wrap.innerHTML =
        '<div class="sheet-grabber"></div>' +
        (opts.title ? '<div class="sheet-head">' + esc(opts.title) + '</div>' : '') +
        '<div class="sheet-body">' + (opts.html || '') + '</div>' +
        buttonsHtml;

      overlayRoot.appendChild(mask);
      overlayRoot.appendChild(wrap);

      var closed = false;
      var api = {
        body: wrap.querySelector('.sheet-body'),
        root: wrap,
        close: function (value) { finish(value); }
      };

      function finish(value) {
        if (closed) return;
        closed = true;
        if (activeClose === finish) activeClose = null;
        wrap.classList.add('is-closing');
        mask.style.animation = 'fadeIn .18s ease reverse forwards';
        setTimeout(function () {
          wrap.remove();
          mask.remove();
        }, 200);
        resolve(value === undefined ? null : value);
      }

      activeClose = finish;

      mask.addEventListener('click', function () { finish(null); });

      if (opts.buttons) {
        Array.prototype.forEach.call(wrap.querySelectorAll('[data-btn]'), function (btn) {
          var spec = opts.buttons[+btn.getAttribute('data-btn')];
          btn.addEventListener('click', function () {
            if (spec.onClick) {
              var r = spec.onClick(api);
              if (r === false) return;
              if (r && typeof r.then === 'function') {
                r.then(function (v) {
                  if (v === false) return;
                  finish(v === true ? null : v);
                });
                return;
              }
              if (r === true || r === undefined) { finish(spec.value === undefined ? null : spec.value); return; }
              finish(r);
              return;
            }
            finish(spec.value === undefined ? null : spec.value);
          });
        });
      }

      if (opts.onMount) opts.onMount(api);
    });
  }
  ui.sheet = sheet;

  ui.closeSheets = function () {
    if (!activeClose) return;
    var fn = activeClose;
    activeClose = null;
    fn(null);
  };

  /* ---------------- confirm / alert ---------------- */
  ui.confirm = function (o) {
    o = o || {};
    return sheet({
      title: o.title || '提示',
      html: '<p class="sheet-note" style="text-align:center;padding:2px 10px 16px;font-size:14px;color:#5b6270;line-height:22px">' + esc(o.message || '') + '</p>',
      buttons: [
        { label: o.cancelText || '取消', value: false },
        { label: o.okText || '确定', primary: !o.danger, danger: !!o.danger, value: true }
      ]
    }).then(function (v) { return v === true; });
  };

  ui.alert = function (o) {
    o = o || {};
    return sheet({
      title: o.title || '提示',
      html: '<p class="sheet-note" style="text-align:center;padding:2px 10px 16px;font-size:14px;color:#5b6270;line-height:22px">' + esc(o.message || '') + '</p>',
      buttons: [{ label: o.okText || '知道了', primary: true, value: true }]
    });
  };

  /* ---------------- action list ---------------- */
  ui.actions = function (o) {
    o = o || {};
    var items = o.items || [];
    var html = '<div class="sheet-group">' + items.map(function (item, i) {
      return '<button type="button" class="sheet-row' + (item.danger ? ' is-danger' : '') + '" data-act="' + i + '">' +
        (item.icon ? global.SGY.icons.svg(item.icon) : '') +
        '<span>' + esc(item.label) + '</span></button>';
    }).join('') + '</div>' +
      (o.note ? '<p class="sheet-note">' + esc(o.note) + '</p>' : '');

    return sheet({
      title: o.title || '请选择',
      html: html,
      onMount: function (api) {
        Array.prototype.forEach.call(api.body.querySelectorAll('[data-act]'), function (el) {
          el.addEventListener('click', function () {
            var item = items[+el.getAttribute('data-act')];
            api.close(item.value === undefined ? item.label : item.value);
          });
        });
      }
    });
  };

  /* ---------------- text input ---------------- */
  ui.input = function (o) {
    o = o || {};
    var value = o.value === undefined || o.value === null ? '' : String(o.value);
    var html = o.multiline
      ? '<textarea class="field-textarea" id="ui-field" maxlength="' + (o.maxlength || 500) + '" placeholder="' + esc(o.placeholder || '') + '">' + esc(value) + '</textarea>'
      : '<input class="form-input" id="ui-field" type="' + (o.type || 'text') + '" value="' + esc(value) + '" placeholder="' + esc(o.placeholder || '') + '" maxlength="' + (o.maxlength || 60) + '">';

    return sheet({
      title: o.title || '编辑',
      html: '<div style="padding:6px 2px 2px">' + html + '</div>' +
        (o.hint ? '<p class="sheet-note">' + esc(o.hint) + '</p>' : ''),
      buttons: [
        { label: '取消', value: null },
        {
          label: '保存', primary: true,
          onClick: function (api) {
            var el = api.body.querySelector('#ui-field');
            var v = el ? el.value.trim() : '';
            if (o.required && !v) { ui.toast('内容不能为空', 'error'); return false; }
            if (o.validate) {
              var msg = o.validate(v);
              if (msg) { ui.toast(msg, 'error'); return false; }
            }
            return v;
          }
        }
      ],
      onMount: function (api) {
        var el = api.body.querySelector('#ui-field');
        if (el) { try { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } catch (e) {} }
      }
    });
  };

  /* ---------------- choice list ---------------- */
  ui.choice = function (o) {
    o = o || {};
    var options = o.options || [];
    var current = o.value;
    var html = '<div class="sheet-group">' + options.map(function (opt, i) {
      var label = typeof opt === 'string' ? opt : opt.label;
      var value = typeof opt === 'string' ? opt : opt.value;
      var on = String(value) === String(current);
      return '<button type="button" class="sheet-row" data-choice="' + i + '">' +
        '<span style="flex:1">' + esc(label) + '</span>' +
        (on ? '<span style="color:#4a7cf5;font-size:14px">✓</span>' : '') +
        '</button>';
    }).join('') + '</div>';

    return sheet({
      title: o.title || '请选择',
      html: html,
      onMount: function (api) {
        Array.prototype.forEach.call(api.body.querySelectorAll('[data-choice]'), function (el) {
          el.addEventListener('click', function () {
            var opt = options[+el.getAttribute('data-choice')];
            api.close(typeof opt === 'string' ? opt : opt.value);
          });
        });
      }
    });
  };

  /* ---------------- date & time ---------------- */
  ui.pickDateTime = function (o) {
    o = o || {};
    var value = o.value || S.isoLocal(new Date());
    var datePart = value.slice(0, 10);
    var timePart = value.slice(11, 16);
    var secPart = value.slice(17, 19);
    var withSeconds = !!o.seconds;
    var pad2 = function (n) { n = parseInt(n, 10) || 0; return (n < 10 ? '0' : '') + n; };
    var secOptions = function (cur) {
      cur = pad2(cur || 0);
      var out = '';
      for (var i = 0; i < 60; i++) {
        var v = pad2(i);
        out += '<option value="' + v + '"' + (v === cur ? ' selected' : '') + '>' + v + '</option>';
      }
      return out;
    };
    var html =
      '<div class="picker-body">' +
      '<div class="picker-quick">' +
      '<button type="button" data-quick="now">现在</button>' +
      '<button type="button" data-quick="today">今天</button>' +
      '<button type="button" data-quick="tomorrow">明天</button>' +
      '</div>' +
      '<label class="picker-field"><span>日期</span><input type="date" id="pk-date" value="' + datePart + '"></label>' +
      '<label class="picker-field"><span>时间</span><input type="time" id="pk-time" value="' + timePart + '"></label>' +
      (withSeconds ? '<label class="picker-field"><span>秒</span><select id="pk-sec">' + secOptions(secPart) + '</select></label>' : '') +
      '<p class="sheet-note">点击日期或时间可使用系统滚轮选择；时间为 24 小时制' + (withSeconds ? '，秒可单独填写（0-59）' : '') + '。</p>' +
      '</div>';

    return sheet({
      title: o.title || '选择时间',
      html: html,
      buttons: [
        { label: '取消', value: null },
        {
          label: '确定', primary: true,
          onClick: function (api) {
            var d = api.body.querySelector('#pk-date').value;
            var t = api.body.querySelector('#pk-time').value;
            if (!d || !t) { ui.toast('请选择完整的日期和时间', 'error'); return false; }
            if (!withSeconds) return d + 'T' + t;
            var secEl = api.body.querySelector('#pk-sec');
            var sec = secEl ? secEl.value : '00';
            return d + 'T' + t + ':' + pad2(sec);
          }
        }
      ],
      onMount: function (api) {
        var dateEl = api.body.querySelector('#pk-date');
        var timeEl = api.body.querySelector('#pk-time');
        var secEl = api.body.querySelector('#pk-sec');
        Array.prototype.forEach.call(api.body.querySelectorAll('[data-quick]'), function (btn) {
          btn.addEventListener('click', function () {
            var now = new Date();
            var q = btn.getAttribute('data-quick');
            if (q === 'tomorrow') now.setDate(now.getDate() + 1);
            var iso = S.isoLocal(now);
            dateEl.value = iso.slice(0, 10);
            if (q === 'now') {
              timeEl.value = iso.slice(11, 16);
              if (secEl) secEl.value = iso.slice(17, 19);
            }
          });
        });
      }
    });
  };

  ui.rules = function () {
    var rules = global.SGY.data.leaveRules;
    return sheet({
      title: '请假须知',
      html: '<div class="sheet-group" style="padding:14px 16px">' +
        '<ol style="padding-left:18px;list-style:decimal;color:#5b6270;font-size:13px;line-height:22px">' +
        rules.map(function (r) { return '<li style="margin-bottom:8px">' + esc(r) + '</li>'; }).join('') +
        '</ol></div>',
      buttons: [{ label: '我知道了', primary: true, value: true }]
    });
  };

  global.SGY = global.SGY || {};
  global.SGY.ui = ui;
})(window);
