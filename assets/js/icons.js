/* 智慧山工院 · inline SVG icon set (no network, no icon font) */
(function (global) {
  'use strict';

  var S = 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  var S2 = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

  var ICONS = {
    /* ---- navigation ---- */
    home: '<path d="M4.2 10.3 12 4.1l7.8 6.2v8.2a1.7 1.7 0 0 1-1.7 1.7h-3.5v-5.6H9.4v5.6H5.9a1.7 1.7 0 0 1-1.7-1.7z" ' + S + '/>',
    apps: '<rect x="3.6" y="3.6" width="7" height="7" rx="1.7" ' + S + '/>' +
          '<rect x="14.2" y="4.4" width="6.4" height="6.4" rx="1.6" transform="rotate(45 17.4 7.6)" ' + S + '/>' +
          '<rect x="3.6" y="13.4" width="7" height="7" rx="1.7" ' + S + '/>' +
          '<rect x="13.4" y="13.4" width="7" height="7" rx="1.7" ' + S + '/>',
    contacts: '<rect x="3.2" y="4.8" width="17.6" height="14.4" rx="3.2" ' + S + '/>' +
          '<circle cx="8.7" cy="10.4" r="2.1" ' + S + '/>' +
          '<path d="M5.6 15.8c.4-1.8 1.6-2.8 3.1-2.8s2.7 1 3.1 2.8" ' + S + '/>' +
          '<path d="M14.6 9.6h3.3M14.6 13h3.3" ' + S + '/>',
    mine: '<circle cx="12" cy="8.1" r="3.7" ' + S + '/>' +
          '<path d="M4.7 20.2c.6-3.8 3.6-6 7.3-6s6.7 2.2 7.3 6" ' + S + '/>',

    /* ---- arrows / chrome ---- */
    back: '<path d="m14.5 6-6 6 6 6" ' + S2 + '/>',
    forward: '<path d="m9.5 6 6 6-6 6" ' + S2 + '/>',
    close: '<path d="M6.6 6.6l10.8 10.8M17.4 6.6 6.6 17.4" ' + S2 + '/>',
    chevron: '<path d="m9.6 5.6 6.4 6.4-6.4 6.4" ' + S + '/>',
    chevronUp: '<path d="m5.8 14.6 6.2-6.2 6.2 6.2" ' + S + '/>',
    plus: '<path d="M12 5.2v13.6M5.2 12h13.6" ' + S2 + '/>',
    check: '<path d="m5 12.5 4.6 4.5L19 6.6" ' + S2 + '/>',
    checkCircle: '<circle cx="12" cy="12" r="8.6" ' + S + '/><path d="m8 12.3 2.8 2.7 5.4-5.7" ' + S2 + '/>',
    search: '<circle cx="11" cy="11" r="6.2" ' + S + '/><path d="m15.7 15.7 4.1 4.1" ' + S + '/>',
    scan: '<path d="M4 8.6V6.4A2.4 2.4 0 0 1 6.4 4h2.1M15.5 4h2.1A2.4 2.4 0 0 1 20 6.4v2.2M20 15.4v2.2a2.4 2.4 0 0 1-2.4 2.4h-2.1M8.5 20H6.4A2.4 2.4 0 0 1 4 17.6v-2.2M4 12h16" ' + S + '/>',
    share: '<path d="M12 3.8v10.4M8.4 7.4 12 3.8l3.6 3.6" ' + S + '/><path d="M6.6 11.6H5.2A1.4 1.4 0 0 0 3.8 13v6a1.4 1.4 0 0 0 1.4 1.4h13.6a1.4 1.4 0 0 0 1.4-1.4v-6a1.4 1.4 0 0 0-1.4-1.4h-1.4" ' + S + '/>',
    download: '<path d="M12 3.8v10.4M8.4 10.6 12 14.2l3.6-3.6" ' + S + '/><path d="M4.4 15.6v2.8a1.6 1.6 0 0 0 1.6 1.6h12a1.6 1.6 0 0 0 1.6-1.6v-2.8" ' + S + '/>',
    bell: '<path d="M6.2 10.2a5.8 5.8 0 0 1 11.6 0c0 3.2.8 4.6 1.8 5.5H4.4c1-.9 1.8-2.3 1.8-5.5z" ' + S + '/><path d="M10 19a2.1 2.1 0 0 0 4 0" ' + S + '/>',
    gear: '<circle cx="12" cy="12" r="3.1" ' + S + '/><path d="M12 3.4v2.2M12 18.4v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M3.4 12h2.2M18.4 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" ' + S + '/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.7-6" ' + S + '/><path d="M20.2 4.4v4.3h-4.3" ' + S + '/>',
    compass: '<circle cx="12" cy="12" r="8.4" ' + S + '/><path d="m15.4 8.6-2 4.8-4.8 2 2-4.8z" ' + S + '/>',
    user: '<circle cx="12" cy="8.4" r="3.6" ' + S + '/><path d="M4.8 20c.5-3.7 3.5-5.9 7.2-5.9s6.7 2.2 7.2 5.9" ' + S + '/>',
    userCircle: '<circle cx="12" cy="12" r="8.6" ' + S + '/><circle cx="12" cy="10" r="2.9" ' + S + '/><path d="M6.6 18.4c.9-2.6 2.9-4 5.4-4s4.5 1.4 5.4 4" ' + S + '/>',
    male: '<circle cx="10" cy="14" r="4.5" ' + S + '/><path d="m13.3 10.7 6-6M15.3 4.7h4v4" ' + S + '/>',
    location: '<path d="M12 21c4-4.6 6.4-7.4 6.4-10.4A6.4 6.4 0 0 0 5.6 10.6C5.6 13.6 8 16.4 12 21z" ' + S + '/><circle cx="12" cy="10.4" r="2.4" ' + S + '/>',
    clock: '<circle cx="12" cy="12" r="8.4" ' + S + '/><path d="M12 7.4V12l3.2 2" ' + S + '/>',
    calendar: '<rect x="3.8" y="5.6" width="16.4" height="14.8" rx="2.6" ' + S + '/><path d="M3.8 10.2h16.4M8.2 3.6v3.8M15.8 3.6v3.8" ' + S + '/>',
    document: '<path d="M13.4 3.6H7.2a2 2 0 0 0-2 2v12.8a2 2 0 0 0 2 2h9.6a2 2 0 0 0 2-2V9z" ' + S + '/><path d="M13.2 3.8V9h5.4M8.8 13h6.4M8.8 16.4h4.4" ' + S + '/>',
    docPerson: '<path d="M13.2 3.6H7.2a2 2 0 0 0-2 2v12.8a2 2 0 0 0 2 2h3.6" ' + S + '/><path d="M13.2 3.8V9h5.4" ' + S + '/><circle cx="17.4" cy="14.4" r="2.1" ' + S + '/><path d="M13.8 20.4c.3-1.9 1.7-2.9 3.6-2.9s3.3 1 3.6 2.9" ' + S + '/>',
    shield: '<path d="M12 3.6 5 6.4v6c0 4.2 3 7 7 8 4-1 7-3.8 7-8v-6z" ' + S + '/><path d="m9 12 2.2 2.2 4-4.2" ' + S + '/>',
    dot: '<circle cx="12" cy="12" r="3" fill="currentColor"/>',

    /* ---- row icons ---- */
    edit: '<path d="M15.6 4.8a2 2 0 0 1 2.8 0l.8.8a2 2 0 0 1 0 2.8l-9.4 9.4-4 1.2 1.2-4z" ' + S + '/><path d="m13.7 6.7 3.6 3.6" ' + S + '/>',
    trash: '<path d="M5 7h14M9.5 7V5.4a1.4 1.4 0 0 1 1.4-1.4h2.2a1.4 1.4 0 0 1 1.4 1.4V7M6.6 7l.8 12a1.6 1.6 0 0 0 1.6 1.5h6a1.6 1.6 0 0 0 1.6-1.5l.8-12" ' + S + '/><path d="M10.4 11v5M13.6 11v5" ' + S + '/>',
    phone: '<path d="M6.2 3.8h2.6l1.5 3.8-2 1.4a11 11 0 0 0 5 5l1.4-2 3.8 1.5v2.6a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.2 6a2 2 0 0 1 2-2.2z" ' + S + '/>',
    message: '<path d="M20 11.4c0 4-3.6 7.2-8 7.2a9 9 0 0 1-2.6-.4L5 20l1.2-3.4a6.8 6.8 0 0 1-2.2-4.9C4 7.4 7.6 4.2 12 4.2s8 3.2 8 7.2z" ' + S + '/>',
    copy: '<rect x="8.6" y="8.6" width="10.6" height="10.6" rx="2.4" ' + S + '/><path d="M15.4 8.6V6.4a2 2 0 0 0-2-2H6.4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2.2" ' + S + '/>',
    lock: '<rect x="4.5" y="10.2" width="15" height="9.6" rx="2.6" ' + S + '/><path d="M8 10.2V8a4 4 0 0 1 8 0v2.2" ' + S + '/><circle cx="12" cy="15" r="1.2" fill="currentColor"/>',
    feedback: '<path d="M20.4 11.4c0 4-3.8 7.2-8.4 7.2a9.6 9.6 0 0 1-2.8-.4L4 20.2l1.3-3.7a6.6 6.6 0 0 1-2-4.6c0-4 3.8-7.2 8.4-7.2s8.4 3.2 8.4 7.2z" ' + S + '/><path d="M8.6 10.6h6.8M8.6 13.6h4.4" ' + S + '/>',
    info: '<circle cx="12" cy="12" r="8.6" ' + S + '/><path d="M12 10.8v5.6" ' + S + '/><circle cx="12" cy="7.9" r="1.05" fill="currentColor"/>',
    logout: '<path d="M14.4 4.6H6.6a2 2 0 0 0-2 2v10.8a2 2 0 0 0 2 2h7.8" ' + S + '/><path d="m17.2 8.4 3.4 3.6-3.4 3.6M9.8 12h10.4" ' + S + '/>',
    camera: '<path d="M4.4 8.6h2.8l1.4-2.2h6.8l1.4 2.2h2.8a1.6 1.6 0 0 1 1.6 1.6v7.2a1.6 1.6 0 0 1-1.6 1.6H4.4a1.6 1.6 0 0 1-1.6-1.6v-7.2a1.6 1.6 0 0 1 1.6-1.6z" ' + S + '/><circle cx="12" cy="13.6" r="3.3" ' + S + '/>',
    upload: '<path d="M12 16.6V4.8M7.8 9l4.2-4.2L16.2 9M4.6 15.6v2.6a2 2 0 0 0 2 2h10.8a2 2 0 0 0 2-2v-2.6" ' + S + '/>',
    file: '<path d="M13.4 3.6H7.2a2 2 0 0 0-2 2v12.8a2 2 0 0 0 2 2h9.6a2 2 0 0 0 2-2V9z" ' + S + '/><path d="M13.2 3.8V9h5.4" ' + S + '/>',
    arrow: '<path d="M4.5 12h14M13.4 6.9l5.1 5.1-5.1 5.1" ' + S + '/>',
    settings: '<circle cx="12" cy="12" r="2.9" ' + S + '/><path d="M19.2 14.4a1.6 1.6 0 0 0 .3 1.8l.1.1a1.9 1.9 0 1 1-2.7 2.7l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5v.2a1.9 1.9 0 1 1-3.8 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a1.9 1.9 0 1 1-2.7-2.7l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1h-.2a1.9 1.9 0 1 1 0-3.8h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a1.9 1.9 0 1 1 2.7-2.7l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5v-.2a1.9 1.9 0 1 1 3.8 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a1.9 1.9 0 1 1 2.7 2.7l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1h.2a1.9 1.9 0 1 1 0 3.8h-.1a1.6 1.6 0 0 0-1.5 1z" ' + S + '/>',

    /* ---- app glyphs ---- */
    notice: '<rect x="4.4" y="4.6" width="15.2" height="15.6" rx="2.6" ' + S + '/><path d="M8.4 9.2h7.2M8.4 12.6h7.2M8.4 16h4.4" ' + S + '/>',
    inbox: '<rect x="4.4" y="5.2" width="15.2" height="13.6" rx="2.6" ' + S + '/><path d="M4.4 12.4h4.2l1.3 2.4h4.2l1.3-2.4h4.2" ' + S + '/>',
    complaint: '<rect x="4.6" y="4.2" width="11.4" height="15.6" rx="2.2" ' + S + '/><path d="M7.8 8.2h5M7.8 11.6h5M7.8 15h3" ' + S + '/><circle cx="17.2" cy="16.4" r="3.2" ' + S + '/><path d="M17.2 14.9v1.6l1.2.8" ' + S + '/>',
    bus: '<rect x="3.8" y="4.4" width="16.4" height="12.8" rx="2.8" ' + S + '/><path d="M3.8 10.6h16.4M7.2 4.6v5.8M16.8 4.6v5.8" ' + S + '/><circle cx="7.4" cy="19" r="1.5" ' + S + '/><circle cx="16.6" cy="19" r="1.5" ' + S + '/>',
    monitor: '<rect x="3.4" y="4.4" width="17.2" height="12" rx="2.4" ' + S + '/><path d="M9.4 20h5.2M12 16.4V20" ' + S + '/><path d="M7.6 12.9v-2.2M10.6 12.9V8.5M13.6 12.9V9.7M16.6 12.9V7.3" ' + S + '/>',
    plane: '<path d="M20.8 3.6 3.5 10.2a.8.8 0 0 0 .1 1.5l6.2 2.1 2.1 6.2a.8.8 0 0 0 1.5.1z" fill="currentColor"/>',
    card: '<rect x="3.2" y="5.4" width="17.6" height="12.6" rx="2.6" ' + S + '/><circle cx="8.2" cy="10.2" r="1.7" ' + S + '/><path d="M5.4 15.6h5.6M13.6 9.4h4.6M13.6 12.4h4.6" ' + S + '/>',
    cap: '<path d="M12 3.4 2.6 8.2 12 13l9.4-4.8z" fill="currentColor"/><path d="M6.4 10.4v3.4c0 1.7 2.5 3 5.6 3s5.6-1.3 5.6-3v-3.4" ' + S + '/><path d="M21.4 8.2v4.6" ' + S + '/>',
    map: '<path d="M9 4.4 3.6 6.6v13L9 17.4l6 2.2 5.4-2.2v-13L15 6.6z" ' + S + '/><path d="M9 4.4v13M15 6.6v13" ' + S + '/>',
    personScan: '<circle cx="11" cy="9" r="3" ' + S + '/><path d="M4.6 20c0-3.3 2.8-5.4 6.4-5.4 1.2 0 2.3.2 3.2.6" ' + S + '/><path d="M18.4 8.4c1 .9 1 2.5 0 3.4M20.4 6.8c1.6 1.6 1.6 4.3 0 5.9" ' + S + '/>',
    ai: '<rect x="4.4" y="8.2" width="15.2" height="10.6" rx="5" ' + S + '/>' +
        '<circle cx="9.6" cy="13" r="1.25" fill="currentColor"/><circle cx="14.4" cy="13" r="1.25" fill="currentColor"/>' +
        '<path d="M10.2 15.9h3.6" ' + S + '/><path d="M12 8.2V5.4" ' + S + '/>' +
        '<circle cx="12" cy="4" r="1.4" fill="currentColor"/>' +
        '<path d="m18.6 3.4.55 1.45 1.45.55-1.45.55-.55 1.45-.55-1.45L16.6 5.4l1.45-.55z" fill="currentColor"/>',
    alarm: '<circle cx="12" cy="13.4" r="6.6" ' + S + '/>' +
        '<path d="M12 10.2v3.4l2.3 1.5" ' + S + '/>' +
        '<path d="M5 6.4 7.5 3.9M19 6.4 16.5 3.9" ' + S + '/>' +
        '<path d="M3.8 15.6a2.2 2.2 0 0 0 2.4 2.4M20.2 15.6a2.2 2.2 0 0 1-2.4 2.4" ' + S + '/>',
    medal: '<path d="M8.2 3.4 10.6 9.6M15.8 3.4 13.4 9.6" ' + S + '/><circle cx="12" cy="14" r="5.4" ' + S + '/><path d="m12 11.4 1 2 2.2.3-1.6 1.6.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.6 2.2-.3z" fill="currentColor"/>',
    calendarCheck: '<rect x="3.6" y="5.4" width="16.8" height="15" rx="2.6" ' + S + '/><path d="M3.6 10h16.8M8 3.4v3.8M16 3.4v3.8" ' + S + '/><path d="m8.8 14.8 2.2 2.2 4.2-4.6" ' + S + '/>',
    wallet: '<rect x="3.2" y="6" width="15.4" height="11.6" rx="2.4" ' + S + '/><path d="M3.2 10h15.4" ' + S + '/><circle cx="18" cy="16.4" r="3.6" ' + S + '/><path d="M18 14.8v3.2M16.4 16.4h3.2" ' + S + '/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z" ' + S + '/>',
    book: '<path d="M12 6.4C10.2 5 7.4 4.4 4.4 4.7v13.6c3-.3 5.8.3 7.6 1.7 1.8-1.4 4.6-2 7.6-1.7V4.7c-3-.3-5.8.3-7.6 1.7z" ' + S + '/><path d="M12 6.4v13.6" ' + S + '/>',
    hospital: '<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="4.2" ' + S + '/><path d="M12 8v8M8 12h8" ' + S + '/>',
    lostFound: '<circle cx="10.6" cy="10.6" r="5.4" ' + S + '/><path d="m14.7 14.7 4.4 4.4M8.6 10.6h4M10.6 8.6v4" ' + S + '/>',
    tag: '<path d="M12.6 3.6H20v7.4l-8.4 8.4a1.9 1.9 0 0 1-2.7 0l-4.7-4.7a1.9 1.9 0 0 1 0-2.7z" ' + S + '/><circle cx="16.6" cy="7.4" r="1.3" fill="currentColor"/>',
    parcel: '<path d="M3.8 7.6 12 3.6l8.2 4v8.8l-8.2 4-8.2-4z" ' + S + '/><path d="M3.8 7.6 12 11.6l8.2-4M12 11.6v8.8" ' + S + '/>',
    bowl: '<path d="M4 11.4h16a8 8 0 0 1-8 7.6 8 8 0 0 1-8-7.6z" ' + S + '/><path d="M8 8.4c0-1 .9-1.3.9-2.3M12 8.4c0-1 .9-1.3.9-2.3M16 8.4c0-1 .9-1.3.9-2.3" ' + S + '/>',
    door: '<path d="M5 20V5.4A1.4 1.4 0 0 1 6.4 4h11.2A1.4 1.4 0 0 1 19 5.4V20" ' + S + '/><path d="M3.4 20h17.2M15.2 12.4h.01" ' + S + '/>',
    flow: '<rect x="3.4" y="3.8" width="6.2" height="5.2" rx="1.5" ' + S + '/><rect x="14.4" y="15" width="6.2" height="5.2" rx="1.5" ' + S + '/><path d="M6.5 9v6.4A2.6 2.6 0 0 0 9.1 18h5.3" ' + S + '/>',
    stamp: '<path d="M9.4 4.4h5.2l-1 5.6H10.4z" ' + S + '/><rect x="4.6" y="10" width="14.8" height="3.8" rx="1.9" ' + S + '/><path d="M6.4 17.6h11.2" ' + S + '/>',
    cube: '<path d="M12 3.4 20 7.7v8.6L12 20.6 4 16.3V7.7z" ' + S + '/><path d="M4 7.7 12 12l8-4.3M12 12v8.6" ' + S + '/>',
    chart: '<path d="M4 20h16" ' + S + '/><rect x="5.6" y="11.6" width="3.2" height="6.4" rx="1.2" ' + S + '/><rect x="10.4" y="7.6" width="3.2" height="10.4" rx="1.2" ' + S + '/><rect x="15.2" y="4.2" width="3.2" height="13.8" rx="1.2" ' + S + '/>',
    course: '<rect x="3.6" y="4.6" width="16.8" height="15.4" rx="2.4" ' + S + '/><path d="M3.6 9.4h16.8M3.6 14.4h16.8M9.2 4.8v15M14.8 4.8v15" ' + S + '/>',
    exam: '<path d="M13.4 3.6H7.2a2 2 0 0 0-2 2v12.8a2 2 0 0 0 2 2h9.6a2 2 0 0 0 2-2V9z" ' + S + '/><path d="M13.2 3.8V9h5.4M8.6 14.2l1.6 1.6 3-3.4" ' + S + '/>',
    listCheck: '<path d="M4 6.4h16M4 12h9.4M4 17.6h6.4" ' + S + '/><path d="m15.2 15.8 1.9 1.9 3.4-3.8" ' + S + '/>',
    grid: '<rect x="3.8" y="3.8" width="7" height="7" rx="1.6" ' + S + '/><rect x="13.2" y="3.8" width="7" height="7" rx="1.6" ' + S + '/><rect x="3.8" y="13.2" width="7" height="7" rx="1.6" ' + S + '/><rect x="13.2" y="13.2" width="7" height="7" rx="1.6" ' + S + '/>'
  };

  function svg(name, opts) {
    opts = opts || {};
    var body = ICONS[name] || ICONS.dot;
    var cls = 'ic' + (opts.cls ? ' ' + opts.cls : '');
    var style = opts.size ? ' style="width:' + opts.size + 'px;height:' + opts.size + 'px"' : '';
    return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true"' + style + '>' + body + '</svg>';
  }

  /* 校徽 · 山东农业工程学院 (stylised, drawn locally) */
  function seal(size) {
    var s = size || 42;
    return '<svg viewBox="0 0 48 48" width="' + s + '" height="' + s + '" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true">' +
      '<defs><path id="sealArc" d="M4.6 24A19.4 19.4 0 0 1 43.4 24" fill="none"/></defs>' +
      '<circle cx="24" cy="24" r="23" fill="#2f9d4f"/>' +
      '<circle cx="24" cy="24" r="20.4" fill="#f7fcf8"/>' +
      '<circle cx="24" cy="24" r="17.7" fill="#2f9d4f"/>' +
      '<text font-size="4" letter-spacing=".15" fill="#2f9d4f" font-family="PingFang SC, Microsoft YaHei, sans-serif">' +
        '<textPath xlink:href="#sealArc" startOffset="50%" text-anchor="middle">山东农业工程学院</textPath></text>' +
      '<path d="M17.6 31.4V19.8L24 15.4l6.4 4.4v11.6z" fill="#f7fcf8"/>' +
      '<path d="M21.3 31.4v-6.1h5.4v6.1z" fill="#2f9d4f"/>' +
      '<path d="M19.2 22.4h9.6M24 15.6v3.4" stroke="#2f9d4f" stroke-width="1.1" stroke-linecap="round"/>' +
      '<path d="M15.9 34.6h16.2" stroke="#f7fcf8" stroke-width="1.6" stroke-linecap="round"/>' +
      '</svg>';
  }

  /* cute 智能助手 */
  function robot(size) {
    var s = size || 40;
    return '<svg viewBox="0 0 48 48" width="' + s + '" height="' + s + '" aria-hidden="true">' +
      '<defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf3ff"/><stop offset="1" stop-color="#cfe0fb"/></linearGradient>' +
      '<linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f7fe8"/><stop offset="1" stop-color="#2f5fd0"/></linearGradient></defs>' +
      '<path d="M24 9.6V13" stroke="#9db8e8" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="24" cy="8" r="2.6" fill="#7fa7e8"/>' +
      '<rect x="10.5" y="13" width="27" height="21" rx="9.5" fill="url(#rg)" stroke="#c3d7f5" stroke-width="1.2"/>' +
      '<rect x="15.5" y="18.6" width="17" height="10.4" rx="5.2" fill="url(#rf)"/>' +
      '<circle cx="20.4" cy="23.8" r="1.7" fill="#fff"/><circle cx="27.6" cy="23.8" r="1.7" fill="#fff"/>' +
      '<path d="M22.4 26.4h3.2" stroke="#bfe0ff" stroke-width="1.4" stroke-linecap="round"/>' +
      '<rect x="16.4" y="33.2" width="15.2" height="8.4" rx="4.2" fill="#e4eeff" stroke="#c3d7f5" stroke-width="1.1"/>' +
      '<circle cx="13.2" cy="28" r="3.4" fill="#dbe8fb"/><circle cx="34.8" cy="28" r="3.4" fill="#dbe8fb"/>' +
      '<circle cx="10.4" cy="20.4" r="1.1" fill="#a9c4ee"/><circle cx="37.6" cy="20.4" r="1.1" fill="#a9c4ee"/>' +
      '</svg>';
  }

  /* default cartoon bust used on leave cards */
  function avatar(size) {
    var s = size || 39;
    return '<svg viewBox="0 0 40 40" width="' + s + '" height="' + s + '" aria-hidden="true">' +
      '<rect width="40" height="40" fill="#eaf1fa"/>' +
      '<path d="M5 40c0-7.4 6.3-11.6 15-11.6S35 32.6 35 40z" fill="#5b8ed8"/>' +
      '<path d="M16.6 24.4h6.8v5.2h-6.8z" fill="#e9b99c"/>' +
      '<ellipse cx="20" cy="17.4" rx="7.6" ry="8.2" fill="#f2cdb2"/>' +
      '<path d="M12.4 16.6c0-5 3.4-8.2 7.6-8.2s7.6 3.2 7.6 8.2c0 1.2-.2 2-.5 2.6-.7-2.9-1.9-4.6-3.6-4.6-1.2 0-2 .7-3.5.7s-2.3-.7-3.5-.7c-1.7 0-2.9 1.7-3.6 4.6-.3-.6-.5-1.4-.5-2.6z" fill="#3b3b42"/>' +
      '<circle cx="16.9" cy="17.8" r="1.05" fill="#3b3b42"/><circle cx="23.1" cy="17.8" r="1.05" fill="#3b3b42"/>' +
      '<path d="M18.6 22.2c.9.7 1.9.7 2.8 0" stroke="#d99f83" stroke-width="1.1" stroke-linecap="round" fill="none"/>' +
      '</svg>';
  }

  /* decorative book / cap for the dashboard stat cards */
  function decoBook() {
    return '<svg class="deco" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
      '<path d="M8 44h48l-5 12H13z" fill="currentColor" opacity=".55"/>' +
      '<path d="M14 40h36l-3-6H17z" fill="currentColor" opacity=".38"/>' +
      '<path d="M32 12 12 22l20 10 20-10z" fill="currentColor" opacity=".8"/>' +
      '<path d="M20 27v9c0 3 5.4 5.4 12 5.4S44 39 44 36v-9" stroke="currentColor" stroke-width="2.4" opacity=".7"/>' +
      '</svg>';
  }

  global.SGY = global.SGY || {};
  global.SGY.icons = {
    svg: svg,
    seal: seal,
    robot: robot,
    avatar: avatar,
    decoBook: decoBook,
    has: function (n) { return !!ICONS[n]; }
  };
})(window);
