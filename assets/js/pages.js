/* 智慧山工院 · main pages */
(function (global) {
  'use strict';

  var S = global.SGY.store;
  var D = global.SGY.data;
  var I = global.SGY.icons;
  var U = global.SGY.ui;
  var esc = U.esc;

  var pages = {};

  /* ---------------- helpers ---------------- */
  function greeting() {
    var h = new Date().getHours();
    if (h < 6) return '夜深了';
    if (h < 9) return '早上好';
    if (h < 12) return '上午好';
    if (h < 14) return '中午好';
    if (h < 18) return '下午好';
    if (h < 23) return '晚上好';
    return '夜深了';
  }

  function topbar(title, opts) {
    opts = opts || {};
    return '<header class="topbar"><div class="topbar-inner">' +
      (opts.back ? '<button class="topbar-back" type="button" data-action="back" aria-label="返回">' + I.svg('back') + '</button>' : '') +
      '<h1 class="topbar-title">' + esc(title) + '</h1>' +
      (opts.action || '') +
      '</div></header>';
  }

  function appCell(app) {
    return '<button class="app-cell" type="button" data-action="open-app" data-app="' + esc(app.id) + '">' +
      '<span class="app-icon tone-' + esc(app.tone) + '">' + I.svg(app.icon) + '</span>' +
      '<span class="app-name">' + esc(app.name) + '</span>' +
      '</button>';
  }

  function miniCell(app) {
    return '<button class="mini-cell" type="button" data-action="open-app" data-app="' + esc(app.id) + '">' +
      '<span class="mini-tile tint-' + esc(app.tone) + '">' + I.svg(app.icon) + '</span>' +
      '<span>' + esc(app.name) + '</span>' +
      '</button>';
  }

  pages.greeting = greeting;
  pages.topbar = topbar;
  pages.appCell = appCell;

  function installTip() {
    return '<div class="install-tip" id="install-tip">' +
      '<span class="it-icon">' + I.svg('share') + '</span>' +
      '<div class="it-main"><b>添加到主屏幕</b><span>像 App 一样全屏运行，断网也能用</span></div>' +
      '<button class="it-close" type="button" data-action="install-help" aria-label="查看添加方法">' + I.svg('chevron') + '</button>' +
      '<button class="it-close" type="button" data-action="dismiss-install" aria-label="关闭提示">' + I.svg('close') + '</button>' +
      '</div>';
  }

  /* ---------------- 首页 ---------------- */
  pages.home = function () {
    var user = S.user();
    var apps = (D.homeApps || []).map(function (id) { return D.apps[id]; }).filter(Boolean);

    var slides = '';
    for (var i = 0; i < 4; i++) {
      slides += '<div class="banner-slide s' + (i + 1) + '" data-slide="' + i + '"></div>';
    }
    var dots = '';
    for (var j = 0; j < 4; j++) {
      dots += '<button class="banner-dot' + (j === 0 ? ' is-active' : '') + '" type="button" ' +
        'data-action="banner-dot" data-index="' + j + '" aria-label="第' + (j + 1) + '张"></button>';
    }

    return '<div class="page page--home">' +
      '<header class="home-hero">' +
        '<button class="home-user" type="button" data-action="go" data-path="profile" aria-label="个人资料">' +
          '<span class="home-user-avatar"><img src="assets/img/avatar-home.png" alt=""></span>' +
          '<span class="home-user-name">' + esc(user.name) + '</span>' +
        '</button>' +
        '<h1 class="home-title">首页</h1>' +
        '<button class="home-scan" type="button" data-action="scan" aria-label="扫一扫">' + I.svg('scan') + '</button>' +
      '</header>' +

      '<div class="home-banner">' +
        '<div class="banner-track" id="banner-track">' + slides + '</div>' +
        '<div class="banner-dots">' + dots + '</div>' +
      '</div>' +

      '<section class="home-apps">' +
        '<h2>我的应用</h2>' +
        '<div class="home-app-grid">' +
          apps.map(function (a) {
            return '<button class="home-app-cell" type="button" data-action="open-app" data-app="' + esc(a.id) + '">' +
              '<span class="home-app-icon"><img src="assets/icons/home/' + esc(a.id) + '.png" alt=""></span>' +
              '<span class="home-app-name">' + esc(a.name) + '</span>' +
              '</button>';
          }).join('') +
        '</div>' +
      '</section>' +
      '</div>';
  };

  /* ---------------- 应用 ---------------- */
  pages.apps = function () {
    var favorites = S.favorites().map(function (id) { return D.apps[id]; }).filter(Boolean);
    var favHtml = favorites.length
      ? '<div class="app-grid">' + favorites.map(appCell).join('') + '</div>'
      : '<div class="app-grid is-empty"></div>';

    return '<div class="page page--apps">' +
      topbar('应用') +
      '<section class="block">' +
        '<div class="block-head"><span class="bar"></span><h2>常用应用</h2><span class="spacer"></span>' +
          '<button class="link-btn" type="button" data-action="edit-favorites">编辑</button></div>' +
        favHtml +
        '<div class="block-rule"></div>' +
      '</section>' +
      '<div class="segstrip">' +
        D.groups.map(function (g, i) {
          return '<button type="button" data-action="scroll-group" data-target="group-' + g.id + '"' + (i === 0 ? ' class="is-active"' : '') + '>' + esc(g.name) + '</button>';
        }).join('') +
      '</div>' +
      D.groups.map(function (g) {
        return '<section class="group" id="group-' + g.id + '">' +
          '<div class="group-head"><span class="bar"></span><h3>' + esc(g.name) + '</h3></div>' +
          '<div class="app-grid">' + g.apps.map(appCell).join('') + '</div>' +
          '</section>';
      }).join('') +
      '</div>';
  };

  /* ---------------- 通讯录 ---------------- */
  pages.contacts = function () {
    return '<div class="page page--contacts">' +
      topbar('通讯录') +
      '<div class="contact-search"><div class="search-box">' + I.svg('search') +
        '<input id="contact-search" type="search" placeholder="搜索姓名、部门或电话" autocomplete="off"></div></div>' +
      D.contacts.map(function (group) {
        return '<div class="contact-group" data-group-title><div class="contact-group-title">' + esc(group.group) + '</div>' +
          '<div class="contact-list">' +
          group.items.map(function (c) {
            return '<button class="contact-row" type="button" data-action="contact" ' +
              'data-name="' + esc(c.name) + '" data-role="' + esc(c.role) + '" data-phone="' + esc(c.phone) + '" data-tel="' + esc(c.tel) + '" ' +
              'data-search="' + esc(c.name + ' ' + c.role + ' ' + c.phone) + '">' +
              '<span class="contact-avatar tone-' + esc(c.tone) + '">' + esc(c.name.slice(0, 1)) + '</span>' +
              '<span class="contact-info"><span class="contact-name">' + esc(c.name) +
                (c.tag ? '<i class="tag-pill">' + esc(c.tag) + '</i>' : '') + '</span>' +
              '<span class="contact-role">' + esc(c.role) + '</span></span>' +
              '<span class="contact-call">' + I.svg('phone') + '</span>' +
              '</button>';
          }).join('') +
          '</div></div>';
      }).join('') +
      '<div class="page-foot-note">以上联系方式为演示数据</div>' +
      '</div>';
  };

  /* ---------------- 我的 ---------------- */
  pages.mine = function () {
    var user = S.user();
    return '<div class="page page--mine">' +
      '<div class="profile-hero">' +
        '<button class="profile-gear" type="button" data-action="go" data-path="settings" aria-label="设置">' + I.svg('settings') + '</button>' +
        '<div class="profile-avatar">' + I.svg('cap') + '</div>' +
        '<div class="profile-meta">' +
          '<div class="profile-name">' + esc(user.name) + I.svg('male') + '</div>' +
          '<div class="profile-sub">' + esc(user.college) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="menu-group">' +
        '<button class="menu-cell" type="button" data-action="go" data-path="profile">' +
          '<span class="menu-icon">' + I.svg('userCircle') + '</span>个人资料</button>' +
      '</div>' +
      '<div class="menu-group">' +
        '<button class="menu-cell" type="button" data-action="change-password">' +
          '<span class="menu-icon">' + I.svg('lock') + '</span>修改密码</button>' +
        '<button class="menu-cell" type="button" data-action="feedback">' +
          '<span class="menu-icon">' + I.svg('feedback') + '</span>意见反馈</button>' +
      '</div>' +
      '<button class="logout-cell" type="button" data-action="logout">退出登录</button>' +
      '</div>';
  };

  /* ---------------- 个人资料 ---------------- */
  pages.profile = function () {
    var user = S.user();
    var fields = [
      ['name', '姓名'], ['gender', '性别'], ['sid', '学号'], ['college', '学校'],
      ['school', '学院'], ['major', '专业'], ['clazz', '班级'], ['phone', '手机号'],
      ['dorm', '宿舍'], ['address', '家庭地址']
    ];
    return '<div class="page page--sub">' +
      topbar('个人资料', { back: true }) +
      '<div class="simple-page">' +
        '<div class="card profile-card">' +
          '<div class="big-avatar">' + I.svg('cap') + '</div>' +
          '<div><div class="who-name">' + esc(user.name) + ' <span style="font-size:12px;color:#9aa1ab">' + esc(user.sid) + '</span></div>' +
          '<div class="who-sub">' + esc(user.school) + ' · ' + esc(user.clazz) + '</div></div>' +
        '</div>' +
        '<div class="card">' +
          fields.map(function (f) {
            return '<button class="field-row" type="button" data-action="edit-profile" data-field="' + f[0] + '">' +
              '<span class="field-label">' + f[1] + '</span>' +
              '<span class="field-value' + (user[f[0]] ? '' : ' is-placeholder') + '">' + esc(user[f[0]] || '未填写') + '</span>' +
              I.svg('chevron', { cls: 'field-chev' }) +
              '</button>';
          }).join('') +
        '</div>' +
        '<p class="set-foot-note">资料仅保存在本机，不会上传到任何服务器。</p>' +
      '</div>' +
      '</div>';
  };

  /* ---------------- 设置 ---------------- */
  pages.settings = function () {
    var auto = S.setting('autoApprove');
    return '<div class="page page--sub">' +
      topbar('设置', { back: true }) +
      '<div class="simple-page">' +
        '<div class="card">' +
          '<div class="setting-row"><div class="grow">模拟自动审批<div class="sub">提交 2 秒后由「辅导员 · 赵侃」自动通过</div></div>' +
            '<button class="switch' + (auto ? ' is-on' : '') + '" type="button" data-action="toggle-auto" aria-label="模拟自动审批"></button></div>' +
        '</div>' +
        '<div class="card">' +
          '<button class="setting-row" type="button" data-action="export-data"><div class="grow">导出数据备份</div>' + I.svg('upload', { cls: 'field-chev' }) + '</button>' +
          '<button class="setting-row" type="button" data-action="import-data"><div class="grow">导入数据备份</div>' + I.svg('document', { cls: 'field-chev' }) + '</button>' +
          '<button class="setting-row" type="button" data-action="reset-data"><div class="grow" style="color:#d0524f">恢复演示数据</div>' + I.svg('refresh', { cls: 'field-chev' }) + '</button>' +
        '</div>' +
        '<div class="card">' +
          '<button class="setting-row" type="button" data-action="install-help"><div class="grow">添加到主屏幕</div>' + I.svg('share', { cls: 'field-chev' }) + '</button>' +
          '<button class="setting-row" type="button" data-action="about"><div class="grow">关于智慧山工院</div>' + I.svg('info', { cls: 'field-chev' }) + '</button>' +
        '</div>' +
        '<p class="set-foot-note">版本 ' + D.version + ' · 离线学习演示版<br>非官方应用，与原系统无任何关联。</p>' +
      '</div>' +
      '<input type="file" id="import-file" accept="application/json,.json" hidden>' +
      '</div>';
  };

  /* ---------------- 通知 ---------------- */
  pages.notices = function () {
    return '<div class="page page--sub">' +
      topbar('通知公告', { back: true }) +
      D.notices.map(function (n) {
        return '<article class="notice-card">' +
          '<h4><span class="tag-chip">' + esc(n.tag) + '</span>' + esc(n.title) + '</h4>' +
          '<p>' + esc(n.body.slice(0, 74)) + '…</p>' +
          '<div class="nc-meta"><span>' + esc(n.source) + '</span><span>' + esc(n.date) + '</span></div>' +
          '<button class="link-btn" style="margin-top:10px" type="button" data-action="open-notice" data-id="' + n.id + '">查看全文' + I.svg('chevron') + '</button>' +
          '</article>';
      }).join('') +
      '<div style="height:20px"></div>' +
      '</div>';
  };

  pages.notice = function (id) {
    var n = D.notices.filter(function (x) { return x.id === id; })[0];
    if (!n) return pages.notices();
    return '<div class="page page--sub">' +
      topbar('通知详情', { back: true }) +
      '<article class="card card-pad">' +
        '<h2 style="font-size:17px;line-height:26px;color:#2b2f38;font-weight:600">' + esc(n.title) + '</h2>' +
        '<div class="nc-meta" style="margin-top:10px;font-size:11.5px;color:#a0a6ae;display:flex;gap:12px">' +
          '<span>' + esc(n.source) + '</span><span>' + esc(n.date) + '</span><span>' + esc(n.tag) + '</span></div>' +
        '<div style="height:1px;background:#f1f2f5;margin:14px 0"></div>' +
        '<p style="font-size:14px;line-height:25px;color:#4b515a;text-indent:2em">' + esc(n.body) + '</p>' +
      '</article>' +
      '<div style="height:24px"></div>' +
      '</div>';
  };

  /* ---------------- 应用占位 ---------------- */
  pages.placeholder = function (id) {
    var app = D.apps[id];
    if (!app) return pages.apps();
    return '<div class="page page--sub">' +
      topbar(app.name, { back: true }) +
      '<div class="placeholder">' +
        '<div class="ph-icon tone-' + esc(app.tone) + '">' + I.svg(app.icon) + '</div>' +
        '<h2>' + esc(app.name) + '</h2>' +
        '<p>此应用为「智慧山工院」学习演示版占位页面，未接入任何真实业务系统，也不产生任何网络请求。</p>' +
        '<p style="margin-top:18px">如需体验完整功能，请前往「学工系统」使用请销假。</p>' +
        '<button class="primary-btn" style="margin-top:26px" type="button" data-action="go" data-path="sgy">进入学工系统</button>' +
      '</div>' +
      '</div>';
  };

  /* ---------------- 登录 ---------------- */
  pages.login = function () {
    var user = S.user();
    return '<div class="login">' +
      '<div class="login-seal">' + I.svg('cap') + '</div>' +
      '<h1>智慧山工院</h1>' +
      '<div class="login-sub">山东农业工程学院 · 学生服务</div>' +
      '<div class="login-form">' +
        '<label class="login-input">' + I.svg('userCircle') +
          '<input id="login-sid" type="text" inputmode="numeric" value="' + esc(user.sid) + '" placeholder="学号" autocomplete="username"></label>' +
        '<label class="login-input">' + I.svg('lock') +
          '<input id="login-pwd" type="password" value="123456" placeholder="密码" autocomplete="current-password"></label>' +
      '</div>' +
      '<button class="login-btn" type="button" data-action="do-login">登 录</button>' +
      '<div class="login-tip">演示模式：任意密码均可登录</div>' +
      '<div class="login-foot">本应用为个人学习用途的离线复刻版<br>不联网 · 不收集数据 · 与学校官方系统无关</div>' +
      '</div>';
  };

  /* ---------------- tab bar ---------------- */
  pages.tabbar = function (active) {
    var items = [
      ['home', '首页', 'home'],
      ['apps', '应用', 'apps'],
      ['contacts', '通讯录', 'contacts'],
      ['mine', '我的', 'mine']
    ];
    return '<div class="tabbar-inner">' + items.map(function (t) {
      return '<button class="tab' + (active === t[0] ? ' is-active' : '') + '" type="button" data-action="tab" data-tab="' + t[0] + '">' +
        I.svg(t[2]) + '<span>' + t[1] + '</span></button>';
    }).join('') + '</div>';
  };

  global.SGY = global.SGY || {};
  global.SGY.pages = pages;
})(window);
