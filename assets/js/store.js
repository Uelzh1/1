/* 智慧山工院 · local state store (localStorage, zero network) */
(function (global) {
  'use strict';

  var KEY = 'sgy.state.v1';
  var DAY_NAMES = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function isoLocal(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
      'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function parseLocal(value) {
    if (!value) return NaN;
    var m = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/.exec(String(value));
    if (!m) return NaN;
    return new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime();
  }

  function fmtDT(value) {
    if (!value) return '—';
    var m = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/.exec(String(value));
    if (!m) return String(value);
    return m[1] + '-' + m[2] + '-' + m[3] + ' ' + m[4] + ':' + m[5] + ':00';
  }

  function fmtTime(date) {
    date = date || new Date();
    return fmtDT(isoLocal(date));
  }

  function fmtDateCN(value) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value || ''));
    if (!m) return '';
    return (+m[2]) + '月' + (+m[3]) + '日';
  }

  function weekdayCN(value) {
    var t = parseLocal(value);
    if (isNaN(t)) return '';
    return DAY_NAMES[new Date(t).getDay()];
  }

  /** 请假时长：向上取整到小时，格式 “3天1小时” */
  function durationText(start, end) {
    var a = parseLocal(start), b = parseLocal(end);
    if (isNaN(a) || isNaN(b) || b <= a) return '—';
    var hours = Math.ceil((b - a) / 3600000);
    var d = Math.floor(hours / 24);
    var r = hours % 24;
    if (d <= 0) return r + '小时';
    return d + '天' + (r > 0 ? r + '小时' : '');
  }

  function durationHours(start, end) {
    var a = parseLocal(start), b = parseLocal(end);
    if (isNaN(a) || isNaN(b) || b <= a) return 0;
    return Math.ceil((b - a) / 3600000);
  }

  var STATUS = {
    pending: { label: '审批中', tone: 'blue' },
    approved: { label: '请假审批通过', tone: 'green' },
    rejected: { label: '请假审批不通过', tone: 'red' },
    cancelPending: { label: '销假审批中', tone: 'blue' },
    cancelled: { label: '请假已销假', tone: 'green' },
    cancelApproved: { label: '销假审批通过', tone: 'green' },
    rejectCancel: { label: '销假审批不通过', tone: 'red' }
  };

  function statusOf(rec) {
    return STATUS[rec && rec.status] || STATUS.pending;
  }

  /* ---------------- seed ---------------- */
  function seed() {
    var user = {
      name: '张浩杰',
      gender: '男',
      sid: '2402130135',
      college: '山东农业工程学院',
      school: '机械电子工程学院',
      major: '机械工程',
      clazz: '24机械本1班',
      phone: '187 0000 6620',
      dorm: '东苑3号楼 508',
      address: '山东省,德州市,德城区,湖滨南路',
      parentName: '张明军',
      parentPhone: '19553331390',
      counselor: '赵侃',
      counselorPhone: '138 0000 1234'
    };

    var leaves = [
      {
        id: 'lv-1',
        type: '事假',
        start: '2026-04-01T19:09',
        end: '2026-04-04T19:19',
        reason: '家中有事，需要回家处理，已与家长沟通。',
        overnight: false,
        phone: '187 0000 6620',
        address: '山东省,德州市,德城区,湖滨南路',
        transport: '高铁',
        location: '校外 · 德州市德城区',
        materials: [],
        status: 'cancelled',
        createdAt: '2026-04-01T19:09:30',
        updatedAt: '2026-04-04T19:22:18',
        timeline: [
          { who: '申请人 · 张浩杰', act: '已提交', time: '2026-04-01 19:09:30', tone: 'green' },
          { who: '辅导员 · 赵侃', act: '通过', time: '2026-04-01 19:11:52', tone: 'green' }
        ],
        cancellations: [
          {
            at: '2026-04-04 19:20:05',
            note: '已按时返校',
            materials: [],
            address: '',
            timeline: [{ who: '辅导员 · 赵侃', act: '通过', time: '2026-04-04 19:22:18', tone: 'green' }]
          }
        ]
      },
      {
        id: 'lv-2',
        type: '事假',
        start: '2026-04-01T12:47',
        end: '2026-04-15T10:55',
        reason: '家中有事需要回家处理较长时间。',
        overnight: false,
        phone: '187 0000 6620',
        address: '山东省,德州市,德城区,湖滨南路',
        transport: '高铁',
        location: '校外 · 德州市德城区',
        materials: [],
        status: 'rejected',
        createdAt: '2026-04-01T12:47:12',
        updatedAt: '2026-04-01T16:20:31',
        timeline: [
          { who: '申请人 · 张浩杰', act: '已提交', time: '2026-04-01 12:47:12', tone: 'green' },
          { who: '辅导员 · 赵侃', act: '请假审批不通过', time: '2026-04-01 16:20:31', tone: 'red' }
        ],
        cancellations: []
      },
      {
        id: 'lv-3',
        type: '事假',
        start: '2026-03-23T03:27',
        end: '2026-03-31T03:37',
        reason: '家中有事，需回家处理。',
        overnight: false,
        phone: '187 0000 6620',
        address: '山东省,德州市,德城区,湖滨南路',
        transport: '高铁',
        location: '',
        materials: [],
        status: 'cancelApproved',
        createdAt: '2026-03-23T03:27:40',
        updatedAt: '2026-03-31T04:05:22',
        timeline: [
          { who: '申请人 · 张浩杰', act: '已提交', time: '2026-03-23 03:27:40', tone: 'green' },
          { who: '辅导员 · 赵侃', act: '通过', time: '2026-03-23 08:02:10', tone: 'green' }
        ],
        cancellations: [
          {
            at: '2026-03-31 03:40:12',
            note: '已按时返校',
            materials: [],
            address: '',
            timeline: [{ who: '辅导员 · 赵侃', act: '通过', time: '2026-03-31 04:05:22', tone: 'green' }]
          }
        ]
      },
      {
        /* 与参考截图一致的病假记录（假条详情页） */
        id: 'lv-0',
        type: '病假',
        start: '2025-03-19T08:40',
        end: '2025-03-19T12:00',
        reason: '身体不舒服，浑身难受恶心想吐',
        overnight: true,
        eveningStudy: true,
        morningExercise: true,
        parentName: '张明军',
        parentPhone: '19553331390',
        courses: '',
        destination: '',
        phone: '187 0000 6620',
        address: '山东省,德州市,德城区,湖滨南路',
        transport: '',
        location: '',
        materials: [],
        status: 'cancelled',
        createdAt: '2025-03-19T07:24:06',
        updatedAt: '2025-05-05T16:33:34',
        timeline: [
          { who: '申请人 · 张浩杰', act: '已提交', time: '2025-03-19 07:24:06', tone: 'green' },
          { who: '辅导员 · 赵侃', act: '通过', time: '2025-03-19 07:27:27', tone: 'green' }
        ],
        cancellations: [
          {
            at: '2025-05-05 16:33:34',
            note: '',
            materials: [],
            address: '',
            timeline: [{ who: '辅导员 · 赵侃', act: '通过', time: '2025-05-05 16:33:34', tone: 'green' }]
          }
        ]
      }
    ];

    leaves.forEach(function (l) {
      if (l.overnight === undefined) l.overnight = false;
      if (l.eveningStudy === undefined) l.eveningStudy = false;
      if (l.morningExercise === undefined) l.morningExercise = false;
      if (l.parentName === undefined) l.parentName = user.parentName;
      if (l.parentPhone === undefined) l.parentPhone = user.parentPhone;
      if (l.courses === undefined) l.courses = '';
      if (l.destination === undefined) l.destination = '';
    });

    return {
      version: 1,
      user: user,
      leaves: leaves,
      favorites: [],
      messages: global.SGY.data.messages.map(function (m) {
        return { id: m.id, title: m.title, text: m.text, time: m.time, read: true, icon: m.icon };
      }),
      settings: { autoApprove: true, sound: false },
      session: { loggedIn: true },
      createdAt: new Date().toISOString()
    };
  }

  function normalize(raw) {
    var base = seed();
    var s = raw || {};
    s.version = 1;
    s.user = Object.assign({}, base.user, s.user || {});
    s.leaves = Array.isArray(s.leaves) ? s.leaves : base.leaves;
    s.leaves.forEach(function (l) {
      l.materials = Array.isArray(l.materials) ? l.materials : [];
      l.timeline = Array.isArray(l.timeline) ? l.timeline : [];
      l.cancellations = Array.isArray(l.cancellations) ? l.cancellations : [];
      if (typeof l.eveningStudy !== 'boolean') l.eveningStudy = false;
      if (typeof l.morningExercise !== 'boolean') l.morningExercise = false;
      if (typeof l.overnight !== 'boolean') l.overnight = false;
      if (l.parentName === undefined) l.parentName = s.user.parentName || '';
      if (l.parentPhone === undefined) l.parentPhone = s.user.parentPhone || '';
      if (l.courses === undefined) l.courses = '';
      if (l.destination === undefined) l.destination = '';
    });
    s.favorites = Array.isArray(s.favorites) ? s.favorites : [];
    s.messages = Array.isArray(s.messages) ? s.messages : base.messages;
    s.settings = Object.assign({ autoApprove: true, sound: false }, s.settings || {});
    s.session = Object.assign({ loggedIn: true }, s.session || {});
    return s;
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || typeof data !== 'object' || !data.user) return null;
      return normalize(data);
    } catch (e) {
      return null;
    }
  }

  var state = load() || seed();
  var dirty = !load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
  }
  if (dirty) save();

  function sortLeaves() {
    return state.leaves.slice().sort(function (a, b) {
      return parseLocal(b.createdAt || b.start) - parseLocal(a.createdAt || a.start);
    });
  }

  function latestLeave() {
    var list = sortLeaves();
    return list.length ? list[0] : null;
  }

  function pendingCount() {
    return state.leaves.filter(function (l) {
      return l.status === 'pending' || l.status === 'cancelPending';
    }).length;
  }

  function unreadCount() {
    return state.messages.filter(function (m) { return !m.read; }).length;
  }

  function nextId(prefix) {
    return (prefix || 'lv') + '-' + Date.now().toString(36) + Math.floor(Math.random() * 1000);
  }

  var api = {
    KEY: KEY,
    get state() { return state; },
    save: save,
    seedState: seed,
    reset: function () { state = seed(); save(); return state; },

    user: function () { return state.user; },
    updateUser: function (patch) {
      Object.assign(state.user, patch || {});
      save();
    },

    leaves: sortLeaves,
    getLeave: function (id) {
      for (var i = 0; i < state.leaves.length; i++) {
        if (state.leaves[i].id === id) return state.leaves[i];
      }
      return null;
    },
    latestLeave: latestLeave,
    pendingCount: pendingCount,
    addLeave: function (rec) {
      rec.id = rec.id || nextId('lv');
      state.leaves.unshift(rec);
      save();
      return rec;
    },
    updateLeave: function (id, patch) {
      var rec = api.getLeave(id);
      if (!rec) return null;
      Object.assign(rec, patch || {});
      rec.updatedAt = isoLocal(new Date());
      save();
      return rec;
    },
    removeLeave: function (id) {
      state.leaves = state.leaves.filter(function (l) { return l.id !== id; });
      save();
    },

    messages: function () { return state.messages.slice(); },
    unreadCount: unreadCount,
    markAllRead: function () {
      state.messages.forEach(function (m) { m.read = true; });
      save();
    },
    pushMessage: function (msg) {
      state.messages.unshift(Object.assign({
        id: nextId('m'), time: fmtDT(isoLocal(new Date())).slice(0, 16), read: false, icon: 'bell'
      }, msg));
      save();
    },

    favorites: function () { return state.favorites.slice(); },
    isFavorite: function (id) { return state.favorites.indexOf(id) >= 0; },
    toggleFavorite: function (id) {
      var i = state.favorites.indexOf(id);
      if (i >= 0) state.favorites.splice(i, 1);
      else if (state.favorites.length < 8) state.favorites.push(id);
      else return false;
      save();
      return true;
    },

    setting: function (key) { return state.settings[key]; },
    setSetting: function (key, value) {
      state.settings[key] = value;
      save();
    },

    session: function () { return state.session; },
    login: function () { state.session.loggedIn = true; save(); },
    logout: function () { state.session.loggedIn = false; save(); },

    statusOf: statusOf,
    statusLabel: function (rec) { return statusOf(rec).label; },
    durationText: durationText,
    durationHours: durationHours,
    parseLocal: parseLocal,
    isoLocal: isoLocal,
    fmtDT: fmtDT,
    fmtTime: fmtTime,
    fmtDateCN: fmtDateCN,
    weekdayCN: weekdayCN,
    nowStamp: function () { return fmtDT(isoLocal(new Date())); },
    nextId: nextId,

    exportJSON: function () { return JSON.stringify(state, null, 2); },
    importJSON: function (text) {
      var data = JSON.parse(text);
      if (!data || !data.user || !Array.isArray(data.leaves)) throw new Error('数据格式不正确');
      state = normalize(data);
      save();
      return state;
    }
  };

  global.SGY = global.SGY || {};
  global.SGY.store = api;
})(window);
