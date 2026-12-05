/* 智慧山工院 · 学工系统（请销假） */
(function (global) {
  'use strict';

  var S = global.SGY.store;
  var D = global.SGY.data;
  var I = global.SGY.icons;
  var U = global.SGY.ui;
  var esc = U.esc;

  var sgy = {};
  var draft = null;
  var cancelDraft = null;

  /* ---------------- shell ---------------- */
  function toolbar() {
    return '<nav class="sgy-toolbar" aria-label="浏览器工具栏">' +
      '<button type="button" data-action="wv-back" aria-label="后退">' + I.svg('back') + '</button>' +
      '<button type="button" data-action="wv-forward" aria-label="前进">' + I.svg('forward') + '</button>' +
      '<button type="button" data-action="wv-reload" aria-label="刷新">' + I.svg('refresh') + '</button>' +
      '<button type="button" data-action="wv-home" aria-label="回到首页">' + I.svg('compass') + '</button>' +
      '</nav>';
  }

  function frame(inner, opts) {
    opts = opts || {};
    var showRobot = opts.robot !== false;
    return '<header class="sgy-bar">' +
        '<button class="sgy-close" type="button" data-action="sgy-close" aria-label="关闭">' + I.svg('close') + '</button>' +
        '<div class="sgy-title">学工系统</div>' +
        (opts.action || '') +
      '</header>' +
      '<div class="sgy-scroll" id="sgy-scroll">' + inner + '</div>' +
      (opts.fab ? '<div class="sgy-fabs">' + opts.fab + '</div>' : '') +
      (showRobot ? '<div class="robot-layer">' + robotFab() + '</div>' : '') +
      toolbar();
  }
  sgy.frame = frame;

  function robotFab() {
    return '<button class="robot-fab" type="button" data-action="assistant" aria-label="智能助手">' + I.robot(40) + '</button>';
  }
  function applyFab() {
    return '<button class="fab" type="button" data-action="sgy-new">申请</button>';
  }
  function backFab() {
    return '<button class="fab" type="button" data-action="back">返回</button>';
  }

  function kv(label, value) {
    return '<div class="kv-line"><span>' + esc(label) + '</span><b>' + esc(value) + '</b></div>';
  }

  /* ---------------- dashboard ---------------- */
  sgy.dashboard = function () {
    var user = S.user();
    var latest = S.latestLeave();
    var applyCount = S.pendingCount();
    var unread = S.unreadCount();

    var leavePanel = latest
      ? '<div class="leave-mini">' +
          '<div class="leave-mini-top"><span class="leave-type">' + esc(latest.type) + '</span>' +
            '<span class="leave-sep">·</span><span class="leave-mini-status">' + esc(S.statusOf(latest).label.replace(/^请假/, '')) + '</span></div>' +
          kv('开始时间', S.fmtDT(latest.start)) +
          kv('结束时间', S.fmtDT(latest.end)) +
          kv('请假时长', S.durationText(latest.start, latest.end)) +
        '</div>'
      : '<div class="empty-mini">暂无请假记录，点击「我要请假」发起申请</div>';

    var inner =
      '<div class="sgy-page">' +
        '<div class="sgy-user">' +
          '<span class="sgy-seal"><img src="assets/img/school-seal.png" alt=""></span>' +
          '<div class="sgy-user-main">' +
            '<div class="sgy-user-name">智慧学工</div>' +
            '<div class="sgy-user-sub">你好，' + esc(user.name) + ' · 学生</div>' +
          '</div>' +
          '<div class="sgy-user-actions">' +
            '<button type="button" data-action="sgy-search" aria-label="搜索">' + I.svg('search') + '</button>' +
            '<button type="button" data-action="sgy-scan" aria-label="扫一扫">' + I.svg('scan') + '</button>' +
            '<button type="button" data-action="sgy-me" aria-label="我的">' + I.svg('user') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="sgy-body">' +
          '<div class="sgy-stats">' +
            '<div class="sgy-stat" role="button" tabindex="0" data-action="sgy-list">' +
              '<div class="sgy-stat-label">我的申请</div>' +
              '<div class="sgy-stat-value"><b>' + applyCount + '</b><span>项</span></div>' +
              I.decoBook() +
            '</div>' +
            '<div class="sgy-stat is-purple" role="button" tabindex="0" data-action="sgy-messages">' +
              '<div class="sgy-stat-label">未读消息</div>' +
              '<div class="sgy-stat-value"><b>' + unread + '</b><span>条</span></div>' +
              I.decoBook() +
            '</div>' +
          '</div>' +

          '<section class="sgy-card">' +
            '<div class="sgy-card-head">' +
              '<h3 class="sgy-card-title">请假服务</h3>' +
              '<button class="sgy-more" type="button" data-action="sgy-new">我要请假' + I.svg('chevron') + '</button>' +
            '</div>' +
            leavePanel +
          '</section>' +

          '<section class="sgy-card">' +
            '<div class="sgy-card-head">' +
              '<h3 class="sgy-card-title">服务直通车</h3>' +
              '<button class="sgy-more" type="button" data-action="sgy-more">更多' + I.svg('chevron') + '</button>' +
            '</div>' +
            '<div class="svc-grid">' +
              '<button class="svc-item" type="button" data-action="sgy-list">' +
                '<span class="svc-tile">' + I.svg('docPerson') + '</span>请销假申请</button>' +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>';

    return frame(inner);
  };

  /* ---------------- leave list ---------------- */
  sgy.list = function () {
    var user = S.user();
    var leaves = S.leaves();

    var cards = leaves.length
      ? leaves.map(function (rec) {
          return '<div class="leave-card" role="button" tabindex="0" data-action="open-leave" data-id="' + esc(rec.id) + '">' +
            '<div class="leave-card-head">' +
              '<span class="avatar-sm"><img src="assets/img/avatar-student.png" alt=""></span>' +
              '<span class="leave-who"><span class="name">' + esc(user.name) + '</span><span class="sid">' + esc(user.sid) + '</span></span>' +
              '<span class="leave-badge">' + esc(rec.type) + '</span>' +
            '</div>' +
            '<div class="leave-rows">' +
              '<div class="kv-line"><span>开始时间</span><b>' + esc(S.fmtDT(rec.start)) + '</b></div>' +
              '<div class="kv-line"><span>结束时间</span><b>' + esc(S.fmtDT(rec.end)) + '</b></div>' +
              '<div class="kv-line"><span>请假时长</span><b>' + esc(S.durationText(rec.start, rec.end)) + '</b></div>' +
              '<div class="kv-line"><span>是否过夜</span><b>' + (rec.overnight ? '过夜' : '非过夜') + '</b></div>' +
              '<div class="kv-line"><span>审批状态</span><b>' + esc(S.statusOf(rec).label) + '</b></div>' +
            '</div>' +
          '</div>';
        }).join('')
      : '<div class="empty-hint">还没有请假记录<br>点击右下角「申请」开始</div>';

    var inner = '<div class="sgy-page">' +
      '<div class="sgy-body"><div class="leave-list">' + cards + '</div></div>' +
      '</div>';

    return frame(inner, { fab: applyFab() });
  };

  /* ---------------- leave detail (假条排版) ---------------- */
  function yesno(v) { return v ? '是' : '否'; }
  function val(v) {
    if (v === undefined || v === null) return '-';
    var s = String(v).trim();
    return s === '' ? '-' : s;
  }

  function slipRow(label, value) {
    return '<div class="slip-row"><span class="k">' + esc(label) + '</span>' +
      '<span class="v">' + esc(value) + '</span></div>';
  }

  function slipHead(title) {
    return '<button class="slip-head" type="button" data-action="toggle-slip" aria-expanded="true">' +
      '<span class="slip-dot"></span><span class="slip-title">' + esc(title) + '</span>' +
      '<span class="slip-chev">' + I.svg('chevronUp') + '</span>' +
      '</button>';
  }

  function slipTimeline(items) {
    if (!items || !items.length) return '<div class="slip-empty">暂无记录</div>';
    return '<div class="slip-tl">' + items.map(function (t) {
      var green = t.tone !== 'gray' && t.tone !== 'red';
      return '<div class="slip-tl-item">' +
        '<span class="slip-tl-dot' + (green ? '' : ' is-gray') + '">' + I.svg(green ? 'check' : 'close') + '</span>' +
        '<span class="slip-tl-who">' + esc(t.who) + '</span>' +
        '<span class="slip-tl-act' + (green ? '' : ' is-gray') + '">' + esc(t.act) + '</span>' +
        '<span class="slip-tl-time">' + esc(t.time) + '</span>' +
      '</div>';
    }).join('') + '</div>';
  }

  sgy.detail = function (id) {
    var rec = S.getLeave(id);
    if (!rec) return sgy.list();
    var user = S.user();

    var rows = [
      ['请假类型', rec.type],
      ['开始时间', S.fmtDT(rec.start)],
      ['结束时间', S.fmtDT(rec.end)],
      ['请假时长', S.durationText(rec.start, rec.end)],
      ['是否在校外过夜', yesno(rec.overnight)],
      ['晚自习是否请假', yesno(rec.eveningStudy)],
      ['早操是否请假', yesno(rec.morningExercise)],
      ['家长姓名', val(rec.parentName)],
      ['家长联系电话', val(rec.parentPhone)],
      ['申请理由', val(rec.reason)],
      ['请假课程', val(rec.courses)],
      ['申请目的地', val(rec.destination)],
      ['家庭地址', val(rec.address)],
      ['交通工具', val(rec.transport)],
      ['上传材料', rec.materials && rec.materials.length ? rec.materials.join('、') : '-'],
      ['地理位置', val(rec.location)]
    ];

    var applicant =
      '<div class="slip-person">' +
        '<span class="slip-avatar"><img src="assets/img/avatar-student.png" alt=""></span>' +
        '<div class="slip-person-main">' +
          '<div class="slip-person-top"><span class="slip-name">' + esc(user.name) + '</span>' +
            '<span class="slip-sid">' + esc(user.sid) + '</span></div>' +
          '<div class="slip-person-sub">' + esc(user.school) + ' · ' + esc(user.major) + ' · ' + esc(user.clazz) + '</div>' +
        '</div>' +
      '</div>';

    var cancelBody;
    if (rec.cancellations && rec.cancellations.length) {
      cancelBody = rec.cancellations.slice().reverse().map(function (c) {
        var mats = c.materials && c.materials.length ? c.materials.join('、') : '-';
        return '<div class="slip-subdate">' + esc(c.at) + I.svg('chevronUp') + '</div>' +
          slipRow('上传材料', mats) +
          slipRow('地址', val(c.address)) +
          slipTimeline(c.timeline);
      }).join('');
    } else {
      cancelBody = '<div class="slip-empty">暂无销假记录</div>';
    }
    if (rec.status === 'approved') {
      cancelBody += '<button class="slip-action" type="button" data-action="open-cancel" data-id="' + esc(rec.id) + '">申请销假</button>';
    }

    var inner = '<div class="sgy-page sgy-page--slip">' +
      '<div class="slip">' +
        '<section class="slip-section">' +
          slipHead('申请人信息') +
          '<div class="slip-body">' + applicant + '</div>' +
        '</section>' +
        '<section class="slip-section">' +
          slipHead('请假信息') +
          '<div class="slip-body">' + rows.map(function (r) { return slipRow(r[0], r[1]); }).join('') + '</div>' +
        '</section>' +
        '<section class="slip-section">' +
          slipHead('请假审批记录') +
          '<div class="slip-body">' + slipTimeline(rec.timeline) + '</div>' +
        '</section>' +
        '<section class="slip-section">' +
          slipHead('销假记录') +
          '<div class="slip-body">' + cancelBody + '</div>' +
        '</section>' +
        '<div class="slip-foot"></div>' +
      '</div>' +
      '</div>';

    var editBtn = '<button class="sgy-bar-action" type="button" data-action="edit-leave" data-id="' + esc(rec.id) + '">编辑</button>';
    return frame(inner, { fab: backFab(), robot: false, action: editBtn });
  };

  /* ---------------- leave form ---------------- */
  function roundNow() {
    var d = new Date();
    d.setSeconds(0, 0);
    d.setMinutes(Math.round(d.getMinutes() / 5) * 5);
    return d;
  }

  sgy.newDraft = function () {
    var user = S.user();
    var start = roundNow();
    var end = new Date(start.getTime() + 24 * 3600 * 1000);
    draft = {
      mode: 'new', id: null, type: '事假',
      start: S.isoLocal(start), end: S.isoLocal(end),
      reason: '', overnight: false,
      eveningStudy: false, morningExercise: false,
      parentName: user.parentName || '',
      parentPhone: user.parentPhone || '',
      courses: '', destination: '',
      phone: user.phone, address: user.address, transport: '', location: '',
      materials: []
    };
    return draft;
  };

  sgy.editDraft = function (id) {
    var rec = S.getLeave(id);
    if (!rec) return sgy.newDraft();
    draft = {
      mode: 'edit', id: rec.id, type: rec.type,
      start: rec.start, end: rec.end, reason: rec.reason || '',
      overnight: !!rec.overnight,
      eveningStudy: !!rec.eveningStudy,
      morningExercise: !!rec.morningExercise,
      parentName: rec.parentName || '',
      parentPhone: rec.parentPhone || '',
      courses: rec.courses || '',
      destination: rec.destination || '',
      phone: rec.phone || S.user().phone,
      address: rec.address || '', transport: rec.transport || '',
      location: rec.location || '', materials: (rec.materials || []).slice()
    };
    return draft;
  };

  sgy.draft = function () { return draft; };
  sgy.bind = function (field, value) {
    if (!draft) return;
    draft[field] = value;
  };
  sgy.setDraft = function (patch) {
    if (!draft) return;
    Object.assign(draft, patch);
  };

  sgy.form = function () {
    if (!draft) sgy.newDraft();
    var d = draft;
    var duration = S.durationText(d.start, d.end);
    var hours = S.durationHours(d.start, d.end);
    var title = d.mode === 'edit' ? '编辑请假申请' : '请假申请';

    var chips = d.materials.map(function (name, i) {
      return '<button class="chip" type="button" data-action="remove-material" data-index="' + i + '">' +
        I.svg('file') + esc(name) + I.svg('close') + '</button>';
    }).join('');

    var inner = '<div class="sgy-page">' +
      '<form class="leave-form" id="leave-form" autocomplete="off">' +
        '<div class="form-summary">' + esc(title) + '：请如实填写，提交后由辅导员审批（本演示为本地模拟审批）。</div>' +
        '<div class="form-card">' +
          '<div class="form-row"><label>请假类型</label>' +
            '<div class="seg">' + D.leaveTypes.map(function (t) {
              return '<button type="button" data-action="pick-type" data-value="' + esc(t.value) + '"' +
                (d.type === t.value ? ' class="is-on"' : '') + '>' + esc(t.value) + '</button>';
            }).join('') + '</div>' +
          '</div>' +
          '<button class="form-row" type="button" data-action="pick-time" data-field="start">' +
            '<label>开始时间</label><span class="form-value">' + esc(S.fmtDT(d.start)) + '</span>' + I.svg('chevron', { cls: 'field-chev' }) + '</button>' +
          '<button class="form-row" type="button" data-action="pick-time" data-field="end">' +
            '<label>结束时间</label><span class="form-value">' + esc(S.fmtDT(d.end)) + '</span>' + I.svg('chevron', { cls: 'field-chev' }) + '</button>' +
          '<div class="form-row"><label>请假时长</label><span class="form-value is-accent">' + esc(duration) + '</span></div>' +
          '<div class="form-row"><label>校外过夜</label>' +
            '<button class="form-toggle' + (d.overnight ? ' is-on' : '') + '" type="button" data-action="toggle-overnight" aria-label="是否在校外过夜"></button>' +
          '</div>' +
          '<div class="form-row"><label>晚自习请假</label>' +
            '<button class="form-toggle' + (d.eveningStudy ? ' is-on' : '') + '" type="button" data-action="toggle-evening" aria-label="晚自习是否请假"></button>' +
          '</div>' +
          '<div class="form-row"><label>早操请假</label>' +
            '<button class="form-toggle' + (d.morningExercise ? ' is-on' : '') + '" type="button" data-action="toggle-morning" aria-label="早操是否请假"></button>' +
          '</div>' +
          '<div class="form-hint">' + (hours > 72
            ? '请假时长超过 3 天，按学校规定需学院分管领导审批。'
            : '请假时长按开始、结束时间自动计算，不足 1 小时按 1 小时计。') + '</div>' +
        '</div>' +

        '<div class="form-card form-card--flat">' +
          '<label class="form-block">申请理由<span style="color:#e0524e"> *</span>' +
            '<textarea data-bind="reason" maxlength="200" placeholder="请填写申请理由，如：身体不舒服，浑身难受恶心想吐">' + esc(d.reason) + '</textarea>' +
          '</label>' +
          '<div style="display:flex;gap:10px">' +
            '<label class="form-block" style="flex:1;min-width:0">家长姓名' +
              '<input class="form-input" type="text" data-bind="parentName" value="' + esc(d.parentName) + '" placeholder="家长姓名">' +
            '</label>' +
            '<label class="form-block" style="flex:1;min-width:0">家长联系电话' +
              '<input class="form-input" type="tel" data-bind="parentPhone" value="' + esc(d.parentPhone) + '" placeholder="家长手机号">' +
            '</label>' +
          '</div>' +
          '<label class="form-block">请假课程' +
            '<input class="form-input" type="text" data-bind="courses" value="' + esc(d.courses) + '" placeholder="如：机械制图、大学英语（选填）">' +
          '</label>' +
          '<label class="form-block">申请目的地' +
            '<input class="form-input" type="text" data-bind="destination" value="' + esc(d.destination) + '" placeholder="离校后的目的地（选填）">' +
          '</label>' +
          '<label class="form-block">紧急联系电话' +
            '<input class="form-input" type="tel" data-bind="phone" value="' + esc(d.phone) + '" placeholder="便于辅导员联系">' +
          '</label>' +
          '<label class="form-block">家庭地址' +
            '<input class="form-input" type="text" data-bind="address" value="' + esc(d.address) + '" placeholder="省、市、区、街道">' +
          '</label>' +
        '</div>' +

        '<div class="form-card">' +
          '<button class="form-row" type="button" data-action="pick-transport">' +
            '<label>交通工具</label><span class="form-value' + (d.transport ? '' : ' is-empty') + '">' + esc(d.transport || '未填写') + '</span>' + I.svg('chevron', { cls: 'field-chev' }) + '</button>' +
          '<button class="form-row" type="button" data-action="pick-location">' +
            '<label>当前位置</label><span class="form-value' + (d.location ? '' : ' is-empty') + '">' + esc(d.location || '未填写') + '</span>' + I.svg('chevron', { cls: 'field-chev' }) + '</button>' +
          '<div class="form-row" style="align-items:flex-start;flex-direction:column;gap:2px">' +
            '<label>上传材料</label>' +
            '<div class="chips" style="margin-top:4px">' + chips +
              '<button class="chip-add" type="button" data-action="add-material">' + I.svg('plus') + '添加图片</button>' +
            '</div>' +
          '</div>' +
          '<div class="form-hint" style="padding-bottom:12px">病假建议上传诊断证明；材料仅保存在本机，不会上传。</div>' +
          '<input type="file" id="material-input" accept="image/*" multiple hidden>' +
        '</div>' +

        '<button class="primary-btn" type="button" data-action="submit-leave">提交申请</button>' +
        (d.mode === 'edit'
          ? '<button class="primary-btn is-ghost" style="margin-top:10px" type="button" data-action="delete-leave" data-id="' + esc(d.id) + '">删除此申请</button>'
          : '<button class="primary-btn is-ghost" style="margin-top:10px" type="button" data-action="rules">请假须知</button>') +
        '<div style="height:18px"></div>' +
      '</form>' +
      '</div>';

    return frame(inner, { robot: false });
  };

  sgy.validate = function () {
    var d = draft;
    if (!d) return '请先填写请假信息';
    if (!d.type) return '请选择请假类型';
    var a = S.parseLocal(d.start), b = S.parseLocal(d.end);
    if (isNaN(a) || isNaN(b)) return '请选择完整的开始与结束时间';
    if (b <= a) return '结束时间必须晚于开始时间';
    if (!d.reason || d.reason.trim().length < 2) return '请填写申请理由（至少 2 个字）';
    if (d.reason.length > 200) return '申请理由不能超过 200 字';
    return null;
  };

  sgy.submit = function () {
    var err = sgy.validate();
    if (err) return { ok: false, error: err };
    var d = draft;
    var now = S.nowStamp();
    var who = '申请人 · ' + S.user().name;

    if (d.mode === 'edit' && d.id) {
      var rec = S.getLeave(d.id);
      if (!rec) return { ok: false, error: '申请不存在' };
      rec.type = d.type;
      rec.start = d.start;
      rec.end = d.end;
      rec.reason = d.reason.trim();
      rec.overnight = !!d.overnight;
      rec.eveningStudy = !!d.eveningStudy;
      rec.morningExercise = !!d.morningExercise;
      rec.parentName = d.parentName;
      rec.parentPhone = d.parentPhone;
      rec.courses = d.courses;
      rec.destination = d.destination;
      rec.phone = d.phone;
      rec.address = d.address;
      rec.transport = d.transport;
      rec.location = d.location;
      rec.materials = d.materials.slice();
      rec.timeline.push({ who: who, act: '修改申请', time: now, tone: 'gray' });
      if (rec.status === 'rejected') {
        /* 被驳回后修改 = 重新提交，重新进入审批流程 */
        rec.status = 'pending';
        rec.timeline.push({ who: who, act: '重新提交', time: now, tone: 'green' });
        if (S.setting('autoApprove')) scheduleApproval(rec.id, 'leave');
      }
      rec.updatedAt = S.isoLocal(new Date());
      S.save();
      return { ok: true, id: rec.id, mode: 'edit' };
    }

    var record = {
      id: S.nextId('lv'),
      type: d.type,
      start: d.start,
      end: d.end,
      reason: d.reason.trim(),
      overnight: !!d.overnight,
      eveningStudy: !!d.eveningStudy,
      morningExercise: !!d.morningExercise,
      parentName: d.parentName,
      parentPhone: d.parentPhone,
      courses: d.courses,
      destination: d.destination,
      phone: d.phone,
      address: d.address,
      transport: d.transport,
      location: d.location,
      materials: d.materials.slice(),
      status: 'pending',
      createdAt: S.isoLocal(new Date()),
      updatedAt: S.isoLocal(new Date()),
      timeline: [{ who: who, act: '已提交', time: now, tone: 'green' }],
      cancellations: []
    };
    S.addLeave(record);
    if (S.setting('autoApprove')) scheduleApproval(record.id, 'leave');
    return { ok: true, id: record.id, mode: 'new' };
  };

  /* ---------------- cancellation ---------------- */
  sgy.cancelDraftFor = function (id) {
    var rec = S.getLeave(id);
    if (!rec) return null;
    cancelDraft = {
      id: id,
      at: S.isoLocal(roundNow()),
      note: '',
      address: '',
      materials: []
    };
    return cancelDraft;
  };
  sgy.cancelDraft = function () { return cancelDraft; };
  sgy.bindCancel = function (field, value) {
    if (cancelDraft) cancelDraft[field] = value;
  };

  sgy.cancelForm = function (id) {
    var rec = S.getLeave(id);
    if (!rec) return sgy.list();
    if (!cancelDraft || cancelDraft.id !== id) sgy.cancelDraftFor(id);
    var c = cancelDraft;
    var chips = c.materials.map(function (name, i) {
      return '<button class="chip" type="button" data-action="remove-cancel-material" data-index="' + i + '">' +
        I.svg('file') + esc(name) + I.svg('close') + '</button>';
    }).join('');

    var inner = '<div class="sgy-page">' +
      '<form class="leave-form" autocomplete="off">' +
        '<div class="form-summary">销假申请：请填写实际返校时间，提交后由辅导员确认销假。</div>' +
        '<div class="form-card">' +
          '<div class="form-row"><label>请假类型</label><span class="form-value">' + esc(rec.type) + '</span></div>' +
          '<div class="form-row"><label>离校时间</label><span class="form-value">' + esc(S.fmtDT(rec.start)) + '</span></div>' +
          '<div class="form-row"><label>应返校时间</label><span class="form-value">' + esc(S.fmtDT(rec.end)) + '</span></div>' +
          '<button class="form-row" type="button" data-action="pick-cancel-time">' +
            '<label>实际返校</label><span class="form-value is-accent">' + esc(S.fmtDT(c.at)) + '</span>' + I.svg('chevron', { cls: 'field-chev' }) + '</button>' +
        '</div>' +
        '<div class="form-card form-card--flat">' +
          '<label class="form-block">销假说明' +
            '<textarea data-bind-cancel="note" maxlength="200" placeholder="如：已按时返校，身体状况良好">' + esc(c.note) + '</textarea>' +
          '</label>' +
          '<label class="form-block">当前位置' +
            '<input class="form-input" type="text" data-bind-cancel="address" value="' + esc(c.address) + '" placeholder="如：东苑3号楼 508">' +
          '</label>' +
        '</div>' +
        '<div class="form-card">' +
          '<div class="form-row" style="align-items:flex-start;flex-direction:column;gap:2px">' +
            '<label>上传材料</label>' +
            '<div class="chips" style="margin-top:4px">' + chips +
              '<button class="chip-add" type="button" data-action="add-cancel-material">' + I.svg('plus') + '添加图片</button>' +
            '</div>' +
          '</div>' +
          '<div class="form-hint" style="padding-bottom:12px">如有需要可上传返校车票、定位截图等材料。</div>' +
          '<input type="file" id="cancel-material-input" accept="image/*" multiple hidden>' +
        '</div>' +
        '<button class="primary-btn" type="button" data-action="submit-cancel">提交销假</button>' +
        '<div style="height:20px"></div>' +
      '</form>' +
      '</div>';

    return frame(inner, { robot: false });
  };

  sgy.submitCancel = function () {
    if (!cancelDraft) return { ok: false, error: '销假信息已失效' };
    var rec = S.getLeave(cancelDraft.id);
    if (!rec) return { ok: false, error: '请假记录不存在' };
    var at = S.parseLocal(cancelDraft.at);
    if (isNaN(at)) return { ok: false, error: '请选择实际返校时间' };
    if (at < S.parseLocal(rec.start)) return { ok: false, error: '返校时间不能早于离校时间' };

    var now = S.nowStamp();
    var entry = {
      at: S.fmtDT(cancelDraft.at),
      note: cancelDraft.note.trim(),
      address: cancelDraft.address.trim(),
      materials: cancelDraft.materials.slice(),
      timeline: [{ who: '申请人 · ' + S.user().name, act: '已提交', time: now, tone: 'green' }]
    };
    rec.cancellations = rec.cancellations || [];
    rec.cancellations.push(entry);
    rec.status = 'cancelPending';
    rec.updatedAt = S.isoLocal(new Date());
    S.save();
    if (S.setting('autoApprove')) scheduleApproval(rec.id, 'cancel');
    return { ok: true, id: rec.id };
  };

  /* ---------------- simulated approval ---------------- */
  function scheduleApproval(id, kind) {
    setTimeout(function () {
      var rec = S.getLeave(id);
      if (!rec) return;
      var now = S.nowStamp();
      if (kind === 'leave' && rec.status === 'pending') {
        rec.status = 'approved';
        rec.timeline.push({ who: '辅导员 · 赵侃', act: '通过', time: now, tone: 'green' });
        rec.updatedAt = S.isoLocal(new Date());
        S.save();
        S.pushMessage({
          title: '请假审批通过',
          text: '你提交的' + rec.type + '申请（' + S.fmtDT(rec.start) + ' 起）已由辅导员赵侃审批通过，请按时返校并记得销假。',
          icon: 'checkCircle'
        });
        if (global.SGY.app.refreshIfVisible) global.SGY.app.refreshIfVisible();
        U.toast('辅导员 赵侃 已通过你的请假申请', 'success', 2600);
      }
      if (kind === 'cancel' && rec.status === 'cancelPending') {
        var entry = rec.cancellations && rec.cancellations[rec.cancellations.length - 1];
        rec.status = 'cancelled';
        if (entry) entry.timeline.push({ who: '辅导员 · 赵侃', act: '通过', time: now, tone: 'green' });
        rec.updatedAt = S.isoLocal(new Date());
        S.save();
        S.pushMessage({
          title: '销假成功',
          text: '你的销假申请已通过，' + rec.type + '记录已完成。',
          icon: 'shield'
        });
        if (global.SGY.app.refreshIfVisible) global.SGY.app.refreshIfVisible();
        U.toast('销假成功，欢迎返校', 'success', 2600);
      }
    }, 2400);
  }
  sgy.scheduleApproval = scheduleApproval;

  /* ---------------- messages ---------------- */
  sgy.messages = function () {
    var list = S.messages();
    var inner = '<div class="sgy-page">' +
      '<div class="sgy-body" style="padding-top:6px">' +
        (list.length ? list.map(function (m) {
          return '<div class="msg-card">' +
            '<span class="msg-icon">' + I.svg(m.icon || 'bell') + '</span>' +
            '<div class="msg-body"><div class="msg-title">' + esc(m.title) +
              (!m.read ? '<i class="msg-unread"></i>' : '') + '</div>' +
              '<div class="msg-text">' + esc(m.text) + '</div>' +
              '<div class="msg-time">' + esc(m.time) + '</div>' +
            '</div></div>';
        }).join('') : '<div class="empty-hint">暂无消息</div>') +
      '</div></div>';
    return frame(inner, {});
  };

  /* ---------------- assistant ---------------- */
  sgy.assistant = function () {
    var qs = [
      { label: '怎么提交请假申请？', value: 'q1' },
      { label: '请假时长是怎么算的？', value: 'q2' },
      { label: '返校后怎么销假？', value: 'q3' },
      { label: '审批不通过怎么办？', value: 'q4' },
      { label: '这里的数据会上传吗？', value: 'q5' }
    ];
    U.actions({ title: '智能助手', items: qs, note: '离线小助手，仅解答本应用的使用问题。' }).then(function (v) {
      if (!v) return;
      var answers = {
        q1: '进入「学工系统 → 我要请假 / 请销假申请」，选择请假类型，填好开始时间、结束时间和请假原因，确认无误后点击「提交申请」即可。',
        q2: '请假时长 = 结束时间 − 开始时间，向上取整到小时。例如 4 月 1 日 19:09 到 4 月 4 日 19:19，显示为「3天1小时」。',
        q3: '请假审批通过后，在请假详情页点击「申请销假」，填写实际返校时间和说明并提交，辅导员确认后状态会变为「请假已销假」。',
        q4: '审批不通过时可查看辅导员意见，修改时间和原因后点击「编辑申请」重新提交，或选择「重新申请」新建一条记录。',
        q5: '不会。本应用为纯前端离线演示，所有数据只保存在本机浏览器（localStorage），不发起任何网络请求。'
      };
      setTimeout(function () { U.alert({ title: '智能助手', message: answers[v] }); }, 120);
    });
  };

  global.SGY = global.SGY || {};
  global.SGY.sgy = sgy;
})(window);
