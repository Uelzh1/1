/* 智慧山工院 · static demo data (all fictional, stored locally) */
(function (global) {
  'use strict';

  var groups = [
    {
      id: 'default', name: '默认组', apps: [
        { id: 'notice', name: '通知公告', icon: 'notice', tone: 'red', route: 'notices' },
        { id: 'mailbox', name: '校长信箱', icon: 'inbox', tone: 'orange' },
        { id: 'appeal', name: '接诉即办', icon: 'complaint', tone: 'orange' },
        { id: 'bus', name: '班车时刻', icon: 'bus', tone: 'green' },
        { id: 'lab', name: '实验室管理平台', icon: 'monitor', tone: 'blue' },
        { id: 'guide', name: '办事指南', icon: 'plane', tone: 'green' },
        { id: 'card', name: '一卡通系统', icon: 'card', tone: 'blue' },
        { id: 'labsafe', name: '实验室安全考试系统', icon: 'cap', tone: 'orange' },
        { id: 'map', name: '校园地图', icon: 'map', tone: 'blue' },
        { id: 'repair', name: '随手拍修', icon: 'inbox', tone: 'orange' },
        { id: 'portrait', name: '人像采集 (测试)', icon: 'personScan', tone: 'blue' }
      ]
    },
    {
      id: 'study', name: '学习服务', apps: [
        { id: 'sgy', name: '学工系统', icon: 'medal', tone: 'orange', route: 'sgy' },
        { id: 'calendar', name: '校历', icon: 'calendarCheck', tone: 'blue' }
      ]
    },
    {
      id: 'life', name: '生活服务', apps: [
        { id: 'recharge', name: '校园卡充值', icon: 'wallet', tone: 'orange' },
        { id: 'dormfix', name: '宿舍报修', icon: 'wrench', tone: 'blue' },
        { id: 'library', name: '图书馆', icon: 'book', tone: 'green' },
        { id: 'clinic', name: '校医院', icon: 'hospital', tone: 'red' },
        { id: 'lost', name: '失物招领', icon: 'lostFound', tone: 'orange' },
        { id: 'market', name: '二手市场', icon: 'tag', tone: 'green' },
        { id: 'express', name: '快递代收', icon: 'parcel', tone: 'blue' },
        { id: 'canteen', name: '食堂菜谱', icon: 'bowl', tone: 'orange' }
      ]
    },
    {
      id: 'office', name: '办公服务', apps: [
        { id: 'meeting', name: '会议室预约', icon: 'door', tone: 'blue' },
        { id: 'docflow', name: '公文流转', icon: 'flow', tone: 'green' },
        { id: 'stamp', name: '用印申请', icon: 'stamp', tone: 'red' },
        { id: 'asset', name: '资产领用', icon: 'cube', tone: 'orange' },
        { id: 'leaveappr', name: '请假审批', icon: 'listCheck', tone: 'blue' },
        { id: 'timetable', name: '课表查询', icon: 'course', tone: 'green' },
        { id: 'score', name: '成绩查询', icon: 'chart', tone: 'sky' },
        { id: 'exams', name: '考试安排', icon: 'exam', tone: 'orange' }
      ]
    }
  ];

  var appIndex = {};
  groups.forEach(function (g) { g.apps.forEach(function (a) { a.group = g.id; appIndex[a.id] = a; }); });

  /* home-only entries (not shown in the 应用 page groups) */
  appIndex.ai = { id: 'ai', name: 'AI 智能问答', icon: 'ai', tone: 'blue', group: 'default' };
  appIndex.schedule = { id: 'schedule', name: '作息时间表', icon: 'alarm', tone: 'orange', group: 'default' };

  var homeApps = [
    'portrait', 'sgy', 'notice', 'mailbox',
    'appeal', 'lab', 'map', 'card',
    'ai', 'labsafe', 'bus', 'guide',
    'schedule', 'repair'
  ];

  var notices = [
    {
      id: 'n1', tag: '通知', source: '学生工作处', date: '2026-12-02',
      title: '关于开展2026—2027学年第一学期期末学生安全教育与管理工作的通知',
      body: '各学院：临近期末，为切实做好学生安全教育与管理工作，现就有关事项通知如下。一、各学院要召开一次主题班会，重点强调宿舍用电安全、防电信诈骗、交通安全等内容；二、严格落实请销假制度，学生离校须通过“智慧学工”提交请假申请，经辅导员审批后方可离校；三、加强考风考纪教育，引导学生诚信考试。请各学院于12月20日前将工作开展情况报学生工作处。'
    },
    {
      id: 'n2', tag: '公告', source: '教务处', date: '2026-11-28',
      title: '关于2026—2027学年第一学期期末考试安排的通知',
      body: '本学期期末考试将于2027年1月5日至1月15日进行，具体考试科目、时间及考场安排请登录教务系统查询。请同学们合理安排复习时间，携带学生证、身份证按时参加考试。缓考申请须于考前三天提交，逾期不再受理。'
    },
    {
      id: 'n3', tag: '指南', source: '学生工作处', date: '2026-11-20',
      title: '“智慧学工”请销假功能使用说明',
      body: '一、请假：进入“应用—学工系统”，点击“我要请假”或“请销假申请”，选择请假类型，填写开始时间、结束时间、请假原因等信息后提交；二、审批：提交后由辅导员审批，审批结果可在“请假服务”中查看；三、销假：返校后请及时提交销假申请，填写实际返校时间；四、注意事项：请假时长超过3天的，需同时向学院提交纸质申请。'
    },
    {
      id: 'n4', tag: '通知', source: '保卫处', date: '2026-11-12',
      title: '关于开展校园安全隐患排查整治的通知',
      body: '为营造安全稳定的校园环境，保卫处将于本周对教学楼、学生公寓、实验室等重点区域开展安全隐患排查。请各单位配合检查，及时整改发现的问题。发现安全隐患可通过“随手拍修”上报。'
    }
  ];

  var contacts = [
    {
      group: '我的老师',
      items: [
        { name: '赵侃', role: '辅导员 · 信息科学与工程学院', phone: '138 0000 1234', tel: '+8613800001234', tone: 'blue', tag: '辅导员' },
        { name: '孙伟', role: '班主任 · 2024级计科1班', phone: '139 0000 5678', tel: '+8613900005678', tone: 'green', tag: '班主任' },
        { name: '李文静', role: '学院教学秘书', phone: '0534-8985 201', tel: '+865348985201', tone: 'orange' }
      ]
    },
    {
      group: '学院办公室',
      items: [
        { name: '信息科学与工程学院', role: '学院办公室 · 办公楼302', phone: '0534-8985 100', tel: '+865348985100', tone: 'sky' },
        { name: '学院团委', role: '学生活动 · 办公楼305', phone: '0534-8985 106', tel: '+865348985106', tone: 'purple' }
      ]
    },
    {
      group: '常用部门',
      items: [
        { name: '学生工作处', role: '奖助学金 · 学籍 · 请销假', phone: '0534-8985 000', tel: '+865348985000', tone: 'blue' },
        { name: '教务处', role: '选课 · 考试 · 成绩', phone: '0534-8985 010', tel: '+865348985010', tone: 'green' },
        { name: '保卫处', role: '24小时值班', phone: '0534-8985 110', tel: '+865348985110', tone: 'red' },
        { name: '图书馆', role: '借阅 · 自习室', phone: '0534-8985 020', tel: '+865348985020', tone: 'orange' },
        { name: '校医院', role: '门诊 · 急诊', phone: '0534-8985 120', tel: '+865348985120', tone: 'red' },
        { name: '信息中心', role: '校园网 · 一卡通', phone: '0534-8985 030', tel: '+865348985030', tone: 'sky' }
      ]
    }
  ];

  var messages = [
    { id: 'm1', title: '请假审批提醒', text: '你提交的请假申请已由辅导员赵侃审批通过，请按时返校并记得销假。', time: '2026-12-01 09:12', read: true, icon: 'listCheck' },
    { id: 'm2', title: '安全提醒', text: '近期气温骤降，请注意宿舍用电安全，严禁使用大功率电器。', time: '2026-11-29 16:40', read: true, icon: 'shield' },
    { id: 'm3', title: '系统公告', text: '“智慧学工”已上线请销假在线办理功能，欢迎使用。', time: '2026-11-20 10:05', read: true, icon: 'bell' }
  ];

  var leaveTypes = [
    { value: '事假', hint: '因个人或家庭事务请假的，选择事假' },
    { value: '病假', hint: '因病就医或休养的，选择病假，建议上传诊断证明' },
    { value: '其他', hint: '实习、竞赛、公派等其他事由' }
  ];

  var transports = ['步行', '自行车', '电动车', '私家车', '公交', '高铁', '飞机', '其他'];

  var locations = [
    '校内 · 学生公寓', '校内 · 图书馆', '校内 · 教学楼', '校内 · 实验室',
    '校外 · 德州市德城区', '校外 · 德州市其他县区', '校外 · 济南市', '其他'
  ];

  var leaveRules = [
    '请假时长在 3 天以内的，由辅导员审批；超过 3 天的，须经学院分管领导审批。',
    '请如实填写请假原因、去向和联系方式，紧急情况请第一时间联系辅导员。',
    '请假期满返校后，应于 24 小时内提交销假申请，逾期未销假将影响后续请假。',
    '病假须在返校后补交医院诊断证明或病历复印件。',
    '本页面为离线学习演示，审批结果由本地模拟生成。'
  ];

  global.SGY = global.SGY || {};
  global.SGY.data = {
    groups: groups,
    apps: appIndex,
    homeApps: homeApps,
    notices: notices,
    contacts: contacts,
    messages: messages,
    leaveTypes: leaveTypes,
    transports: transports,
    locations: locations,
    leaveRules: leaveRules,
    version: '1.9.3'
  };
})(window);
