/* 실시간 대결 선 아이콘 모음(혼자 하기 index.html과 같은 그림 + 대결용 몇 개).
 * 일반 script: 페이지에 숨은 SVG를 한 번 넣고, window.Ico(이름, 클래스)로 쓸 수 있게 함.
 * 쓰는 곳: <svg class="ico"><use href="#i-이름"></use></svg> */
(function () {
  var SPRITE = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<symbol id="i-music" viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></symbol>' +
    '<symbol id="i-sound" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></symbol>' +
    '<symbol id="i-mute" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9.5l5 5M22 9.5l-5 5"/></symbol>' +
    '<symbol id="i-pause" viewBox="0 0 24 24"><path d="M8.5 5v14M15.5 5v14"/></symbol>' +
    '<symbol id="i-play" viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></symbol>' +
    '<symbol id="i-retry" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 3.5v5h5"/></symbol>' +
    '<symbol id="i-level" viewBox="0 0 24 24"><path d="M5.5 20v-5M12 20v-9.5M18.5 20V5"/></symbol>' +
    '<symbol id="i-home" viewBox="0 0 24 24"><path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5.5h4V20"/></symbol>' +
    '<symbol id="i-copy" viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/></symbol>' +
    '<symbol id="i-pencil" viewBox="0 0 24 24"><path d="M15.5 4.5l4 4L8 20H4v-4z"/><path d="M13 7l4 4"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><path d="M4.5 12.5l5 5 10-11"/></symbol>' +
    '<symbol id="i-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></symbol>' +
    '<symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>' +
    '<symbol id="i-back" viewBox="0 0 24 24"><path d="M20 12H4.5M10.5 5.5 4 12l6.5 6.5"/></symbol>' +
    '<symbol id="i-backspace" viewBox="0 0 24 24"><path d="M8.5 5H20a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 20 19H8.5L2.5 12z"/><path d="M11.5 9l6 6M17.5 9l-6 6"/></symbol>' +
    '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.4"/></symbol>' +
    '<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4.5l3 2M9 2.5h6"/></symbol>' +
    '<symbol id="i-star" viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/></symbol>' +
    '<symbol id="i-trophy" viewBox="0 0 24 24"><path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4v1.5A3.5 3.5 0 0 0 7.8 11M16.5 6H20v1.5a3.5 3.5 0 0 1-3.8 3.5"/><path d="M12 13.5V17M8 20.5h8M9.5 20.5 10 17h4l.5 3.5"/></symbol>' +
    '<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.8a3.3 3.3 0 0 1 0 6.4M18 14.2a6.3 6.3 0 0 1 3.5 5.8"/></symbol>' +
    '<symbol id="i-snow" viewBox="0 0 24 24"><path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5"/><path d="M9.5 4l2.5 2.5L14.5 4M9.5 20l2.5-2.5 2.5 2.5"/></symbol>' +
    '<symbol id="i-gift" viewBox="0 0 24 24"><rect x="3.5" y="9" width="17" height="11.5" rx="1.5"/><path d="M2.5 9h19V6.5h-19zM12 6.5v14"/><path d="M12 6.5C10 2.5 6.5 3 7.2 5.2 7.6 6.4 10 6.5 12 6.5zM12 6.5c2-4 5.5-3.5 4.8-1.3-.4 1.2-2.8 1.3-4.8 1.3z"/></symbol>' +
    '<symbol id="i-gamcheon" viewBox="0 0 24 24"><path d="M2.5 20.5h19"/><path d="M3.5 20.5v-6l3.5-3 3.5 3v6M10.5 20.5V11l4-3.5 4 3.5v9.5"/><path d="M13.3 20.5v-3h2.4v3M5.8 17h2.4"/></symbol>' +
    '<symbol id="i-jagalchi" viewBox="0 0 24 24"><path d="M2.5 12c3-5 9.5-6.5 14-2.5L21 6.5v11l-4.5-3c-4.5 4-11 2.5-14-2.5z"/><circle cx="7.5" cy="11" r=".6"/></symbol>' +
    '<symbol id="i-tower" viewBox="0 0 24 24"><path d="M12 2v3.5M8.5 9h7l-1-3.5h-5zM10.5 9l-1 12.5M13.5 9l1 12.5M6.5 21.5h11M10 15h4"/></symbol>' +
    '<symbol id="i-gwangan" viewBox="0 0 24 24"><path d="M2 17h20M6.5 17V7M17.5 17V7M2.5 13c2-2.8 3.2-5 4-6 1.5 2.5 3.5 4.5 5.5 4.5s4-2 5.5-4.5c.8 1 2 3.2 4 6"/><path d="M3 20.5c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0"/></symbol>' +
    '<symbol id="i-haeundae" viewBox="0 0 24 24"><path d="M12 2.5l1 2 2 .3-1.5 1.4.4 2L12 7.2l-1.9 1 .4-2L9 4.8l2-.3z"/><path d="M12 9l-4 5h2.5L6.5 19h11L13.5 14H16z"/><path d="M12 19v2.5"/></symbol>' +
    '<symbol id="i-sea" viewBox="0 0 24 24"><path d="M2 9c1.7-1.3 3.3-1.3 5 0s3.3 1.3 5 0 3.3-1.3 5 0 3.3 1.3 5 0M2 14c1.7-1.3 3.3-1.3 5 0s3.3 1.3 5 0 3.3-1.3 5 0 3.3 1.3 5 0M2 19c1.7-1.3 3.3-1.3 5 0s3.3 1.3 5 0 3.3-1.3 5 0 3.3 1.3 5 0"/></symbol>' +
    '<symbol id="i-tv" viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="12.5" rx="2"/><path d="M8 20.5h8M12 16.5v4"/></symbol>' +
    '<symbol id="i-tablet" viewBox="0 0 24 24"><rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M11 18.5h2"/></symbol>' +
    '<symbol id="i-key" viewBox="0 0 24 24"><circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8 20 3M16 7l3 3M18.5 4.5l2 2"/></symbol>' +
    '<symbol id="i-exit" viewBox="0 0 24 24"><path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/></symbol>' +
    '<symbol id="i-shuffle" viewBox="0 0 24 24"><path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/></symbol>' +
    '<symbol id="i-flag" viewBox="0 0 24 24"><path d="M5 21V3.5M5 4h12l-2.5 4L17 12H5"/></symbol>' +
    '<symbol id="i-megaphone" viewBox="0 0 24 24"><path d="M4 10v4l3 .5L18 19V5L7 9.5z"/><path d="M7 14.5 8.5 20h3l-1-5"/></symbol>' +
    '</defs></svg>';
  function put() { document.body.insertAdjacentHTML('afterbegin', SPRITE); }
  if (document.body) put(); else document.addEventListener('DOMContentLoaded', put);
  window.Ico = function (name, cls) {
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  };
})();
