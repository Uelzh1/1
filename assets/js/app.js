/* 智慧山工院 · app bootstrap, hash router, action wiring */
(function (global) {
  'use strict';

  var S = global.SGY.store;
  var D = global.SGY.data;
  var I = global.SGY.icons;
  var U = global.SGY.ui;
  var P = global.SGY.pages;
  var SG = global.SGY.sgy;
  var esc = U.esc;

  var app = {};
  var screenEl, tabbarEl, webviewEl;
  var currentPath = '';
  var currentView = '';      /* 'screen' | 'webview' | 'login' */
  var navIndex = 0;
  var pathByIndex = {};
  var lastNonSgy = 'apps';
  var webviewOpen = false;
  var lastFormKey = null;
  var lastCancelKey = null;

  /* ---------------- routing helpers ---------------- */
  function cleanPath(p) {
    return String(p || '').replace(/^#\/?/, '').replace(/\/+$/, '');
  }

  function hashFor(path) { return '#/' + path; }

  function parentPath(path) {
    if (path === 'profile' || path === 'settings') return 'mine';
    if (path === 'notices') return 'home';
    if (path.indexOf('notice/') === 0) return 'notices';
    if (path.indexOf('app/') === 0) return 'apps';
    if (path === 'sgy') return app.lastNonSgy || 'apps';
    if (path === 'sgy/leave') return 'sgy';
    if (path.indexOf('sgy/leave/') === 0) return 'sgy/leave';
    if (path === 'sgy/new' || path.indexOf('sgy/edit/') === 0) return 'sgy/leave';
    if (path.indexOf('sgy/cancel/') === 0) return 'sgy/leave';
    if (path === 'sgy/messages') return 'sgy';
    return 'home';
  }

  function isSgyPath(path) { return path === 'sgy' || path.indexOf('sgy/') === 0; }

  function routeFor(path) {
    if (path === '' || path === 'home') return { tab: 'home', html: P.home() };
    if (path === 'apps') return { tab: 'apps', html: P.apps() };
    if (path === 'contacts') return { tab: 'contacts', html: P.contacts() };
    if (path === 'mine') return { tab: 'mine', html: P.mine() };
    if (path === 'profile') return { html: P.profile() };
    if (path === 'settings') return { html: P.settings() };
    if (path === 'notices') return { html: P.notices() };
    if (path.indexOf('notice/') === 0) return { html: P.notice(path.slice(7)) };
    if (path.indexOf('app/') === 0) return { html: P.placeholder(path.slice(4)) };
    return { tab: 'home', html: P.home() };
  }

  function sgyRoute(path) {
    if (path === 'sgy') return SG.dashboard();
    if (path === 'sgy/leave') return SG.list();
    if (path === 'sgy/messages') { S.markAllRead(); return SG.messages(); }
    if (path === 'sgy/new') {
      if (lastFormKey !== 'new') { SG.newDraft(); lastFormKey = 'new'; }
      return SG.form();
    }
    if (path.indexOf('sgy/edit/') === 0) {
      var eid = path.slice(9);
      var key = 'edit:' + eid;
      if (lastFormKey !== key) { SG.editDraft(eid); lastFormKey = key; }
      return SG.form();
    }
    if (path.indexOf('sgy/cancel/') === 0) {
      var cid = path.slice(11);
      if (lastCancelKey !== cid) { SG.cancelDraftFor(cid); lastCancelKey = cid; }
      return SG.cancelForm(cid);
    }
    if (path.indexOf('sgy/leave/') === 0) {
      return SG.detail(path.slice(10));
    }
    return SG.dashboard();
  }

  /* ---------------- mount ---------------- */
  function mountScreen(path, view, isRerender) {
    var sc = isRerender ? screenEl.scrollTop : 0;
    var r = routeFor(path);
    screenEl.innerHTML = r.html;
    screenEl.classList.toggle('pad-tab', !!r.tab);
    screenEl.classList.toggle('is-home', r.tab === 'home');
    screenEl.classList.toggle('rerender', !!isRerender);
    if (r.tab) {
      tabbarEl.innerHTML = P.tabbar(r.tab);
      tabbarEl.hidden = false;
    } else {
      tabbarEl.innerHTML = '';
      tabbarEl.hidden = true;
    }
    screenEl.hidden = false;
    screenEl.removeAttribute('aria-hidden');
    screenEl.scrollTop = sc;
    currentView = 'screen';
  }

  function hideWebview() {
    if (!webviewOpen) return;
    webviewOpen = false;
    webviewEl.classList.add('is-leaving');
    setTimeout(function () {
      if (!webviewOpen) {
        webviewEl.hidden = true;
        webviewEl.innerHTML = '';
        webviewEl.classList.remove('is-leaving');
      }
    }, 240);
  }

  function showWebview() {
    webviewEl.hidden = false;
    screenEl.setAttribute('aria-hidden', 'true');
    tabbarEl.hidden = true;
    if (!webviewOpen) {
      webviewOpen = true;
      webviewEl.classList.add('is-entering');
      setTimeout(function () { webviewEl.classList.remove('is-entering'); }, 300);
    }
  }

  function mountWebview(path, isRerender) {
    var oldScroll = 0;
    if (isRerender) {
      var oldScroller = webviewEl.querySelector('.sgy-scroll');
      if (oldScroller) oldScroll = oldScroller.scrollTop;
    }
    showWebview();
    webviewEl.innerHTML = sgyRoute(path);
    webviewEl.classList.toggle('rerender', !!isRerender);
    var scroller = webviewEl.querySelector('.sgy-scroll');
    if (scroller) scroller.scrollTop = oldScroll;
    currentView = 'webview';
  }

  function mountLogin() {
    hideWebview();
    screenEl.innerHTML = P.login();
    screenEl.classList.remove('pad-tab');
    screenEl.hidden = false;
    screenEl.scrollTop = 0;
    tabbarEl.hidden = true;
    currentView = 'login';
  }

  function render(path, isRerender) {
    path = cleanPath(path);
    if (!isRerender) U.closeSheets();
    if (!S.session().loggedIn) { mountLogin(); currentPath = path; return; }
    if (isSgyPath(path)) {
      if (path !== 'sgy/new' && path.indexOf('sgy/edit/') !== 0) lastFormKey = null;
      if (path.indexOf('sgy/cancel/') !== 0) lastCancelKey = null;
      mountWebview(path, isRerender);
    } else {
      hideWebview();
      lastNonSgy = path === 'profile' || path === 'settings' || path.indexOf('notice') === 0 || path.indexOf('app/') === 0
        ? lastNonSgy
        : path;
      mountScreen(path, 'screen', isRerender);
    }
    currentPath = path;
  }

  function navigate(path, opts) {
    opts = opts || {};
    path = cleanPath(path);
    if (opts.replace) {
      pathByIndex[navIndex] = path;
      history.replaceState({ i: navIndex }, '', hashFor(path));
      render(path, false);
      return;
    }
    var next = navIndex + 1;
    history.pushState({ i: next }, '', hashFor(path));
    navIndex = next;
    pathByIndex[navIndex] = path;
    render(path, false);
  }

  function back() {
    if (navIndex > 0) {
      history.back();
      return;
    }
    navigate(parentPath(currentPath), { replace: true });
  }

  function forward() {
    history.forward();
  }

  function closeWebview() {
    var target = pathByIndex[navIndex - 1];
    if (navIndex > 0 && target && !isSgyPath(target)) {
      history.back();
      return;
    }
    navigate(lastNonSgy || 'apps', { replace: true });
  }

  app.navigate = navigate;
  app.back = back;
  app.refresh = function () { render(currentPath, true); };
  app.refreshIfVisible = function () {
    if (currentView === 'webview' && isSgyPath(currentPath)) render(currentPath, true);
  };
  app.lastNonSgy = function () { return lastNonSgy; };
  app.currentPath = function () { return currentPath; };

  /* ---------------- install hint (iOS add-to-home-screen) ---------------- */
  app.isStandalone = function () {
    try {
      return (window.navigator.standalone === true) || window.matchMedia('(display-mode: standalone)').matches;
    } catch (e) {
      return false;
    }
  };
  app.showInstallHint = function () {
    try {
      return !app.isStandalone() && localStorage.getItem('sgy.installDismissed') !== '1';
    } catch (e) {
      return false;
    }
  };
  app.dismissInstallHint = function () {
    try { localStorage.setItem('sgy.installDismissed', '1'); } catch (e) { /* noop */ }
    var el = document.getElementById('install-tip');
    if (el) {
      el.style.opacity = '0';
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
    }
  };

  /* ---------------- actions ---------------- */
  function toast(msg, type) { U.toast(msg, type); }

  function openApp(id) {
    var a = D.apps[id];
    if (!a) return;
    if (a.route === 'sgy') { navigate('sgy'); return; }
    if (a.route === 'notices') { navigate('notices'); return; }
    navigate('app/' + id);
  }

  function editFavorites() {
    var all = [];
    D.groups.forEach(function (g) { g.apps.forEach(function (a) { all.push(a); }); });
    var html = '<p class="sheet-title-sm">选择要显示在「常用应用」中的服务（最多 8 个）</p>' +
      '<div class="sheet-group">' + all.map(function (a, i) {
        var on = S.isFavorite(a.id);
        return '<button type="button" class="sheet-row" data-fav="' + a.id + '">' +
          '<span class="app-icon tone-' + a.tone + '" style="width:28px;height:28px">' + I.svg(a.icon, { size: 15 }) + '</span>' +
          '<span style="flex:1">' + esc(a.name) + '</span>' +
          '<span class="fav-check" style="font-size:14px;color:#4a7cf5">' + (on ? '✓' : '') + '</span></button>';
      }).join('') + '</div>';

    U.sheet({
      title: '编辑常用应用',
      html: html,
      buttons: [{ label: '完成', primary: true, value: true }],
      onMount: function (api) {
        Array.prototype.forEach.call(api.body.querySelectorAll('[data-fav]'), function (row) {
          row.addEventListener('click', function () {
            var id = row.getAttribute('data-fav');
            if (!S.isFavorite(id) && S.favorites().length >= 8) { U.toast('最多选择 8 个常用应用', 'error'); return; }
            S.toggleFavorite(id);
            var check = row.querySelector('.fav-check');
            check.textContent = S.isFavorite(id) ? '✓' : '';
            U.haptic();
          });
        });
      }
    }).then(function () {
      if (currentPath === 'apps') render('apps', true);
    });
  }

  function contactSheet(el) {
    var name = el.getAttribute('data-name');
    var role = el.getAttribute('data-role');
    var phone = el.getAttribute('data-phone');
    var tel = el.getAttribute('data-tel');
    U.actions({
      title: name + ' · ' + role,
      items: [
        { label: '拨打电话 ' + phone, value: 'call', icon: 'phone' },
        { label: '复制号码', value: 'copy', icon: 'copy' },
        { label: '发送短信', value: 'sms', icon: 'message' }
      ],
      note: '演示号码，请勿真实拨打'
    }).then(function (v) {
      if (!v) return;
      if (v === 'call') { location.href = 'tel:' + tel; }
      if (v === 'sms') { location.href = 'sms:' + tel; }
      if (v === 'copy') copyText(phone);
    });
  }

  function copyText(text) {
    var done = function () { U.toast('已复制：' + text, 'success'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
      return;
    }
    fallbackCopy(text);
    done();
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* noop */ }
    ta.remove();
  }

  function changePassword() {
    U.sheet({
      title: '修改密码',
      html: '<div style="padding:4px 2px">' +
        '<input class="form-input" id="pw-old" type="password" placeholder="原密码" autocomplete="off">' +
        '<input class="form-input" id="pw-new" type="password" placeholder="新密码（至少 6 位）" autocomplete="off">' +
        '<input class="form-input" id="pw-new2" type="password" placeholder="确认新密码" autocomplete="off">' +
        '</div><p class="sheet-note">演示环境不会保存或上传任何密码。</p>',
      buttons: [
        { label: '取消', value: null },
        {
          label: '确定', primary: true,
          onClick: function (api) {
            var a = api.body.querySelector('#pw-old').value;
            var b = api.body.querySelector('#pw-new').value;
            var c = api.body.querySelector('#pw-new2').value;
            if (!a) { U.toast('请输入原密码', 'error'); return false; }
            if (b.length < 6) { U.toast('新密码至少 6 位', 'error'); return false; }
            if (b !== c) { U.toast('两次输入的新密码不一致', 'error'); return false; }
            return true;
          }
        }
      ]
    }).then(function (ok) { if (ok) U.toast('密码修改成功（演示）', 'success'); });
  }

  function feedback() {
    U.sheet({
      title: '意见反馈',
      html: '<p class="sheet-title-sm">欢迎提出建议，反馈内容仅保存在本机。</p>' +
        '<textarea class="field-textarea" id="fb-text" maxlength="300" placeholder="请输入您的意见或建议…"></textarea>',
      buttons: [
        { label: '取消', value: null },
        {
          label: '提交', primary: true,
          onClick: function (api) {
            var v = api.body.querySelector('#fb-text').value.trim();
            if (v.length < 4) { U.toast('请至少输入 4 个字', 'error'); return false; }
            return true;
          }
        }
      ]
    }).then(function (ok) { if (ok) U.toast('感谢反馈！', 'success'); });
  }

  function exportData() {
    try {
      var blob = new Blob([S.exportJSON()], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var d = new Date();
      var a = document.createElement('a');
      a.href = url;
      a.download = '智慧山工院-备份-' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '.json';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { a.remove(); URL.revokeObjectURL(url); }, 1500);
      U.toast('已生成备份文件', 'success');
    } catch (e) {
      copyText(S.exportJSON());
    }
  }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function resetData() {
    U.confirm({
      title: '恢复演示数据',
      message: '将清空本机所有请假记录、消息与个人资料修改，恢复为初始演示数据。此操作不可撤销。',
      okText: '恢复', danger: true
    }).then(function (ok) {
      if (!ok) return;
      S.reset();
      U.toast('已恢复演示数据', 'success');
      navigate('home', { replace: true });
    });
  }

  function logout() {
    U.confirm({ title: '退出登录', message: '退出后仍可再次登录，本地数据不会丢失。', okText: '退出' }).then(function (ok) {
      if (!ok) return;
      S.logout();
      hideWebview();
      mountLogin();
      currentPath = 'login';
      history.replaceState({ i: navIndex }, '', '#/home');
    });
  }

  function signIn() {
    var sidEl = document.getElementById('login-sid');
    var pwdEl = document.getElementById('login-pwd');
    var sid = sidEl ? sidEl.value.trim() : '';
    var pwd = pwdEl ? pwdEl.value : '';
    if (!sid) { U.toast('请输入学号', 'error'); return; }
    if (!pwd) { U.toast('请输入密码', 'error'); return; }
    S.login();
    if (sid !== S.user().sid) S.updateUser({ sid: sid });
    navIndex = 0;
    pathByIndex = { 0: 'home' };
    history.replaceState({ i: 0 }, '', '#/home');
    render('home', false);
    U.toast('登录成功', 'success');
  }

  function submitLeave() {
    var res = SG.submit();
    if (!res.ok) { U.toast(res.error, 'error'); return; }
    U.haptic();
    if (res.mode === 'edit') {
      U.toast('申请已更新', 'success');
      navigate('sgy/leave/' + res.id, { replace: true });
    } else {
      U.toast('提交成功，等待辅导员审批', 'success');
      navigate('sgy/leave/' + res.id, { replace: true });
    }
  }

  function submitCancel() {
    var res = SG.submitCancel();
    if (!res.ok) { U.toast(res.error, 'error'); return; }
    U.haptic();
    U.toast('销假申请已提交', 'success');
    navigate('sgy/leave/' + res.id, { replace: true });
  }

  function deleteLeave(id) {
    var rec = S.getLeave(id);
    if (!rec) return;
    U.confirm({ title: '删除记录', message: '删除后该请假记录无法恢复，确定删除吗？', okText: '删除', danger: true }).then(function (ok) {
      if (!ok) return;
      S.removeLeave(id);
      U.toast('已删除', 'success');
      navigate('sgy/leave', { replace: true });
    });
  }

  function sgyMore() {
    U.actions({
      title: '更多服务',
      items: [
        { label: '我的申请', value: 'list', icon: 'listCheck' },
        { label: '消息中心', value: 'msg', icon: 'message' },
        { label: '请假须知', value: 'rules', icon: 'info' }
      ]
    }).then(function (v) {
      if (v === 'list') navigate('sgy/leave');
      if (v === 'msg') navigate('sgy/messages');
      if (v === 'rules') U.rules();
    });
  }

  function sgyMe() {
    var u = S.user();
    U.actions({
      title: '个人信息',
      items: [
        { label: u.name + ' · ' + u.sid, value: null, icon: 'userCircle' },
        { label: u.school, value: null, icon: 'book' },
        { label: u.college, value: null, icon: 'shield' }
      ]
    });
  }

  /* ---------------- delegation ---------------- */
  var ACTIONS = {
    tab: function (el) {
      var t = el.getAttribute('data-tab');
      if (currentPath === t) { screenEl.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      navigate(t);
    },
    go: function (el) { navigate(el.getAttribute('data-path')); },
    back: function () { back(); },
    'open-app': function (el) { openApp(el.getAttribute('data-app')); },
    'open-notice': function (el) { navigate('notice/' + el.getAttribute('data-id')); },
    'edit-favorites': function () { editFavorites(); },
    'banner-dot': function (el) {
      var track = document.getElementById('banner-track');
      if (!track) return;
      var i = parseInt(el.getAttribute('data-index'), 10) || 0;
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
      var dots = track.parentNode ? track.parentNode.querySelectorAll('.banner-dot') : [];
      Array.prototype.forEach.call(dots, function (d, k) { d.classList.toggle('is-active', k === i); });
    },
    'scroll-group': function (el) {
      var target = document.getElementById(el.getAttribute('data-target'));
      if (!target) return;
      var top = target.offsetTop - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--safe-top')) || 0) - 57;
      screenEl.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      Array.prototype.forEach.call(document.querySelectorAll('.segstrip button'), function (b) {
        b.classList.toggle('is-active', b === el);
      });
    },
    contact: function (el) { contactSheet(el); },
    scan: function () { U.alert({ title: '扫一扫', message: '扫一扫为演示占位功能，未调用摄像头。' }); },
    'change-password': function () { changePassword(); },
    feedback: function () { feedback(); },
    logout: function () { logout(); },
    'do-login': function () { signIn(); },
    'edit-profile': function (el) {
      var field = el.getAttribute('data-field');
      var map = { name: '姓名', gender: '性别', sid: '学号', college: '学校', school: '学院', major: '专业', clazz: '班级', phone: '手机号', dorm: '宿舍', address: '家庭地址' };
      var cur = S.user()[field] || '';
      U.input({ title: '修改' + (map[field] || ''), value: cur, placeholder: '请输入' + (map[field] || ''), required: field === 'name' }).then(function (v) {
        if (v === null) return;
        var patch = {};
        patch[field] = v;
        S.updateUser(patch);
        U.toast('已保存', 'success');
        render(currentPath, true);
      });
    },
    'toggle-auto': function () {
      var v = !S.setting('autoApprove');
      S.setSetting('autoApprove', v);
      U.toast(v ? '已开启模拟自动审批' : '已关闭模拟自动审批');
      render(currentPath, true);
    },
    'export-data': function () { exportData(); },
    'dismiss-install': function () { app.dismissInstallHint(); },
    'install-help': function () {
      U.sheet({
        title: '添加到主屏幕',
        html: '<div class="install-steps">' +
          '<div class="install-step"><b>1</b><span>用 iPhone 自带的 <b>Safari</b> 打开本页（微信 / QQ 内置浏览器不支持添加）。</span></div>' +
          '<div class="install-step"><b>2</b>' + I.svg('share') + '<span>点击底部工具栏的「分享」按钮，向上滑动找到「添加到主屏幕」。</span></div>' +
          '<div class="install-step"><b>3</b><span>点击右上角「添加」，桌面上就会出现「智慧山工院」图标。</span></div>' +
          '<div class="install-step"><b>i</b><span>添加后从桌面图标打开即可全屏运行，无需联网；请使用 https 地址（或部署到 GitHub Pages / Vercel）。</span></div>' +
          '</div>',
        buttons: [{ label: '知道了', primary: true, value: true }]
      });
    },
    'import-data': function () {
      var input = document.getElementById('import-file');
      if (input) input.click();
      else U.toast('当前页面不支持导入', 'error');
    },
    'reset-data': function () { resetData(); },
    about: function () {
      U.alert({
        title: '关于智慧山工院',
        message: '智慧山工院 · 学习演示版 v' + D.version + '\n\n纯前端离线复刻，仅用于个人学习与界面研究。不联网、不收集任何数据，与山东农业工程学院官方系统无任何关联。\n\n所有姓名、学号、审批记录均为演示数据。'
      });
    },
    'sgy-close': function () { closeWebview(); },
    'sgy-new': function () { SG.newDraft(); lastFormKey = 'new'; navigate('sgy/new'); },
    'sgy-list': function () { navigate('sgy/leave'); },
    'sgy-messages': function () { navigate('sgy/messages'); },
    'sgy-more': function () { sgyMore(); },
    'sgy-search': function () { U.alert({ title: '搜索', message: '搜索为演示占位功能。' }); },
    'sgy-scan': function () { U.alert({ title: '扫一扫', message: '扫一扫为演示占位功能，未调用摄像头。' }); },
    'sgy-me': function () { sgyMe(); },
    'open-leave': function (el) { navigate('sgy/leave/' + el.getAttribute('data-id')); },
    'edit-leave': function (el) {
      var id = el.getAttribute('data-id');
      SG.editDraft(id);
      lastFormKey = 'edit:' + id;
      navigate('sgy/edit/' + id);
    },
    'slip-edit': function (el) {
      var id = el.getAttribute('data-id');
      var rec = S.getLeave(id);
      if (!rec) return;

      var rows = [];
      var html = '';
      var rowHtml = function (i, text, time) {
        return '<button type="button" class="sheet-row" data-time-row="' + i + '">' +
          '<span style="flex:1;text-align:left;min-width:0">' + esc(text) + '</span>' +
          '<span style="color:#8d93a1;font-size:12px;white-space:nowrap;margin-left:8px">' + esc(time) + '</span>' +
          '</button>';
      };
      var addRow = function (text, time, setter) {
        rows.push({ text: text, time: time, set: setter });
        return rows.length - 1;
      };

      html += '<div class="sheet-group"><div class="sheet-note" style="text-align:left;padding:8px 16px 4px">请假审批记录</div>';
      (rec.timeline || []).forEach(function (t) {
        html += rowHtml(addRow(t.who + ' ' + t.act, t.time, function (v) { t.time = v; }), t.who + ' ' + t.act, t.time);
      });
      html += '</div>';

      (rec.cancellations || []).forEach(function (c) {
        html += '<div class="sheet-group" style="margin-top:10px"><div class="sheet-note" style="text-align:left;padding:8px 16px 4px">销假记录 ' + esc(c.at) + '</div>';
        html += rowHtml(addRow('销假申请时间', c.at, function (v) { c.at = v; }), '销假申请时间', c.at);
        (c.timeline || []).forEach(function (t) {
          html += rowHtml(addRow(t.who + ' ' + t.act, t.time, function (v) { t.time = v; }), t.who + ' ' + t.act, t.time);
        });
        html += '</div>';
      });

      html += '<div class="sheet-group" style="margin-top:10px">' +
        '<button type="button" class="sheet-row" id="slip-edit-info">' +
          '<span style="flex:1;text-align:left">编辑请假信息（事由、联系方式…）</span>' +
        '</button>' +
      '</div>';

      U.sheet({
        title: '编辑记录时间',
        html: html,
        buttons: [{ label: '关闭', value: null }],
        onMount: function (api) {
          Array.prototype.forEach.call(api.body.querySelectorAll('[data-time-row]'), function (btn) {
            btn.addEventListener('click', function () {
              var row = rows[parseInt(btn.getAttribute('data-time-row'), 10)];
              if (!row) return;
              U.pickDateTime({
                title: row.text,
                value: String(row.time).replace(' ', 'T'),
                seconds: true
              }).then(function (v) {
                if (!v) return;
                var parts = String(v).split('T');
                var date = parts[0] || '';
                var hms = (parts[1] || '00:00:00').split(':');
                while (hms.length < 3) hms.push('00');
                row.set(date + ' ' + hms[0] + ':' + hms[1] + ':' + hms[2]);
                S.save();
                U.closeSheets();
                render(currentPath, true);
                U.toast('时间已更新');
              });
            });
          });
          var info = api.body.querySelector('#slip-edit-info');
          if (info) info.addEventListener('click', function () {
            U.closeSheets();
            SG.editDraft(id);
            lastFormKey = 'edit:' + id;
            navigate('sgy/edit/' + id);
          });
        }
      });
    },
    'pick-type': function (el) {
      SG.setDraft({ type: el.getAttribute('data-value') });
      render(currentPath, true);
    },
    'pick-time': function (el) {
      var field = el.getAttribute('data-field');
      var d = SG.draft();
      if (!d) return;
      U.pickDateTime({ title: field === 'start' ? '请假开始时间' : '请假结束时间', value: d[field] }).then(function (v) {
        if (!v) return;
        SG.bind(field, v);
        var dd = SG.draft();
        if (field === 'start' && S.parseLocal(dd.end) <= S.parseLocal(v)) {
          SG.setDraft({ end: S.isoLocal(new Date(S.parseLocal(v) + 24 * 3600 * 1000)) });
        }
        render(currentPath, true);
      });
    },
    'toggle-overnight': function () {
      var d = SG.draft();
      if (!d) return;
      SG.setDraft({ overnight: !d.overnight });
      render(currentPath, true);
    },
    'toggle-evening': function () {
      var d = SG.draft();
      if (!d) return;
      SG.setDraft({ eveningStudy: !d.eveningStudy });
      render(currentPath, true);
    },
    'toggle-morning': function () {
      var d = SG.draft();
      if (!d) return;
      SG.setDraft({ morningExercise: !d.morningExercise });
      render(currentPath, true);
    },
    'toggle-slip': function (el) {
      var sec = el.closest('.slip-section');
      if (sec) sec.classList.toggle('is-collapsed');
    },
    'pick-transport': function () {
      var d = SG.draft();
      if (!d) return;
      U.choice({ title: '选择交通工具', value: d.transport, options: ['不填写'].concat(D.transports) }).then(function (v) {
        if (v === null) return;
        SG.setDraft({ transport: v === '不填写' ? '' : v });
        render(currentPath, true);
      });
    },
    'pick-location': function () {
      var d = SG.draft();
      if (!d) return;
      U.choice({ title: '当前位置', value: d.location, options: D.locations }).then(function (v) {
        if (v === null) return;
        SG.setDraft({ location: v });
        render(currentPath, true);
      });
    },
    'add-material': function () {
      var input = document.getElementById('material-input');
      if (input) input.click();
    },
    'remove-material': function (el) {
      var i = +el.getAttribute('data-index');
      var d = SG.draft();
      if (!d) return;
      d.materials.splice(i, 1);
      render(currentPath, true);
    },
    'submit-leave': function () { submitLeave(); },
    'delete-leave': function (el) { deleteLeave(el.getAttribute('data-id')); },
    'open-cancel': function (el) {
      var id = el.getAttribute('data-id');
      SG.cancelDraftFor(id);
      lastCancelKey = id;
      navigate('sgy/cancel/' + id);
    },
    'pick-cancel-time': function () {
      var d = SG.cancelDraft();
      if (!d) return;
      U.pickDateTime({ title: '实际返校时间', value: d.at }).then(function (v) {
        if (!v) return;
        SG.bindCancel('at', v);
        render(currentPath, true);
      });
    },
    'add-cancel-material': function () {
      var input = document.getElementById('cancel-material-input');
      if (input) input.click();
    },
    'remove-cancel-material': function (el) {
      var i = +el.getAttribute('data-index');
      var d = SG.cancelDraft();
      if (!d) return;
      d.materials.splice(i, 1);
      render(currentPath, true);
    },
    'submit-cancel': function () { submitCancel(); },
    rules: function () { U.rules(); },
    assistant: function () { SG.assistant(); },
    'wv-back': function () { back(); },
    'wv-forward': function () { forward(); },
    'wv-reload': function () { U.toast('已刷新'); render(currentPath, true); },
    'wv-home': function () { navigate('sgy'); }
  };

  function onClick(e) {
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el) return;
    var action = el.getAttribute('data-action');
    var fn = ACTIONS[action];
    if (!fn) return;
    e.preventDefault();
    try {
      fn(el, e);
    } catch (err) {
      if (global.console) console.error(err);
      U.toast('操作失败，请重试', 'error');
    }
  }

  function onInput(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var b = t.getAttribute('data-bind');
    if (b) { SG.bind(b, t.value); return; }
    var cb = t.getAttribute('data-bind-cancel');
    if (cb) { SG.bindCancel(cb, t.value); return; }
    if (t.id === 'contact-search') filterContacts(t.value);
  }

  function filterContacts(q) {
    q = String(q || '').trim().toLowerCase();
    Array.prototype.forEach.call(document.querySelectorAll('.contact-row'), function (row) {
      var text = (row.getAttribute('data-search') || '').toLowerCase();
      row.style.display = (!q || text.indexOf(q) >= 0) ? '' : 'none';
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-group-title]'), function (group) {
      var visible = Array.prototype.some.call(group.querySelectorAll('.contact-row'), function (row) {
        return row.style.display !== 'none';
      });
      group.style.display = visible ? '' : 'none';
    });
  }

  function onFileChange(e) {
    var t = e.target;
    if (!t || !t.files) return;
    var names = Array.prototype.map.call(t.files, function (f) { return f.name; });
    if (!names.length) return;
    if (t.id === 'material-input') {
      var d = SG.draft();
      if (d) d.materials = d.materials.concat(names).slice(0, 6);
      render(currentPath, true);
    } else if (t.id === 'cancel-material-input') {
      var c = SG.cancelDraft();
      if (c) c.materials = c.materials.concat(names).slice(0, 6);
      render(currentPath, true);
    } else if (t.id === 'import-file') {
      var file = t.files[0];
      var reader = new FileReader();
      reader.onload = function () {
        try {
          S.importJSON(String(reader.result));
          U.toast('数据导入成功', 'success');
          navigate('home', { replace: true });
        } catch (err) {
          U.toast('导入失败：' + err.message, 'error');
        }
      };
      reader.readAsText(file);
    }
    t.value = '';
  }

  function onPopState(ev) {
    var i = (ev.state && typeof ev.state.i === 'number') ? ev.state.i : 0;
    navIndex = i;
    var path = cleanPath(location.hash) || 'home';
    pathByIndex[i] = path;
    lastFormKey = null;
    lastCancelKey = null;
    render(path, false);
  }

  /* ---------------- boot ---------------- */
  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    /* dev-only: ?safe=/?safeb=/?nosw= disable the SW so refreshes always show fresh files */
    if (/[?&](safe|safeb|nosw)=/.test(location.search)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () { /* offline still works for this session */ });
    });
  }

  function bootDebugInsets() {
    /* dev helper: ?safe=59 simulates the iOS status-bar inset in desktop browsers */
    var m = /[?&]safe=(\d+)/.exec(location.search);
    if (m) document.documentElement.style.setProperty('--safe-top', m[1] + 'px');
    var b = /[?&]safeb=(\d+)/.exec(location.search);
    if (b) document.documentElement.style.setProperty('--safe-bottom', b[1] + 'px');
  }

  var DOC_RANGE = 900;

  function ensureDocSpacer() {
    /* 页面是 fixed 的，文档本身没有可滚高度；
       这里在 body 末尾放一个透明占位，让 window.scrollY 能真正变化 */
    var sp = document.getElementById('doc-spacer');
    if (!sp) return;
    var h = Math.round(window.innerHeight + DOC_RANGE);
    var v = h + 'px';
    if (sp.style.height !== v) sp.style.height = v;
  }

  function mirrorDocScroll(t) {
    try {
      ensureDocSpacer();
      var y = Math.max(0, Math.min(t.scrollTop, DOC_RANGE));
      /* 只往上加、不往回退：文档一旦滚过，顶部玻璃层就不会再回来 */
      if (y > window.scrollY + 1) window.scrollTo(0, y);
    } catch (e) { /* noop */ }
  }

  function kickScrollEdge() {
    /* 启动时先把文档滚一点，iOS 顶部玻璃层会直接退掉 */
    try {
      ensureDocSpacer();
      if (window.scrollY < 60) window.scrollTo(0, 120);
    } catch (e) { /* noop */ }
  }

  function init() {
    bootDebugInsets();
    U.init();
    screenEl = document.getElementById('screen');
    tabbarEl = document.getElementById('tabbar');
    webviewEl = document.getElementById('webview');

    document.addEventListener('click', onClick, false);
    document.addEventListener('input', onInput, true);
    document.addEventListener('change', onFileChange, true);
    document.addEventListener('submit', function (e) { e.preventDefault(); }, true);
    document.addEventListener('scroll', function (e) {
      var t = e.target;
      if (!t || !t.classList || !t.classList.contains('banner-track')) return;
      var idx = Math.round(t.scrollLeft / Math.max(1, t.clientWidth));
      var dots = t.parentNode ? t.parentNode.querySelectorAll('.banner-dot') : [];
      Array.prototype.forEach.call(dots, function (d, i) { d.classList.toggle('is-active', i === idx); });
    }, true);
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', function () {
      /* hash edits in the URL bar (no history state) */
      if (!history.state) {
        var p = cleanPath(location.hash) || 'home';
        if (p !== currentPath) render(p, false);
      }
    });

    var path = cleanPath(location.hash);
    if (!path) {
      history.replaceState({ i: 0 }, '', '#/home');
      path = 'home';
    } else {
      history.replaceState({ i: 0 }, '', hashFor(path));
    }
    navIndex = 0;
    pathByIndex[0] = path;
    render(path, false);

    /* one-time hint about installing to the iOS home screen (never shown standalone) */
    setTimeout(function () {
      if (!app.showInstallHint()) return;
      try {
        if (sessionStorage.getItem('sgy.installTipShown') === '1') return;
        sessionStorage.setItem('sgy.installTipShown', '1');
      } catch (e) { /* private mode */ }
      U.toast('添加到主屏幕：Safari 分享 ↑ → 添加到主屏幕', null, 5200);
    }, 1600);

    registerServiceWorker();

  }

  global.SGY = global.SGY || {};
  global.SGY.app = app;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
