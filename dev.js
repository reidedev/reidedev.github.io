"use strict";

if('undefined' !== typeof window) {
  const script = document?.currentScript

  if(!script || !script.src || window.document.body) {
    window.stop()
    throw new Error("not available or used 'defer|async|module' in this tag script or put before body")
  } else
    self._yield = self.scheduler?.yield?.bind(self.scheduler) ?? (() => new Promise(resolve => setTimeout(resolve, 0)))

  const host = new URL("./", script.src).href
  const logo = "data:image/webp;base64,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"
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        $(entry.target).css({
          opacity: 1,
          transform: 'translateY(0)'
        })
        reveal.unobserve(entry.target);
      }
    })
  }, {
    threshold: 0.1
  });
  const svgs = {
    app: '<rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><path d="M17.5 14v7M14 17.5h7"></path>',
    android: '<path d="M6 10v7a1.5 1.5 0 0 0 1.5 1.5H8V22a1 1 0 0 0 2 0v-3.5h4V22a1 1 0 0 0 2 0v-3.5h.5A1.5 1.5 0 0 0 18 17v-7z"></path><path d="M6 10a6 6 0 0 1 12 0"></path><line x1="3.5" y1="10" x2="3.5" y2="15"></line><line x1="20.5" y1="10" x2="20.5" y2="15"></line><circle cx="9" cy="6.5" r="0.5" fill="currentcolor"></circle><circle cx="15" cy="6.5" r="0.5" fill="currentcolor"></circle>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>',
    arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>',
    clock: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
    chrome: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle><line x1="21.17" y1="8" x2="12" y2="8"></line><line x1="3.95" y1="6.06" x2="8.82" y2="14.5"></line><line x1="10.5" y1="21.5" x2="15.4" y2="13"></line>',
    chevronDown: '<polyline points="6 9 12 15 18 9"></polyline>',
    chevronRight: '<polyline points="9 18 15 12 9 6"></polyline>',
    cart: '<circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',
    check: '<polyline points="20 6 9 17 4 12"></polyline>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"></rect><circle cx="12" cy="12" r="3"></circle><path d="M6 12h.01M18 12h.01"></path>',
    card: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>',
    code: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
    cite: '<path d="M6 17h3l2-4V7H5v6h3z"></path><path d="M16 17h3l2-4V7h-6v6h3z"></path>',
    cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>',
    close: '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>',
    eyeOff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"></path>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline>',
    form: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="7" y1="8" x2="12" y2="8"></line><line x1="7" y1="12" x2="17" y2="12"></line><line x1="7" y1="16" x2="14" y2="16"></line>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>',
    grid: '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>',
    globe: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>',
    help: '<circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline>',
    info: '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>',
    key: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>',
    login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>',
    license: '<rect x="3" y="4" width="18" height="14" rx="2"></rect><path d="M7 8h10M7 12h6"></path><circle cx="17" cy="17" r="3"></circle><line x1="17" y1="19.5" x2="17" y2="21"></line>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
    list: '<line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line>',
    load: '<polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>',
    markdown: '<rect x="2" y="5" width="20" height="14" rx="2" ry="2"></rect><path d="M7 15V9l3 3 3-3v6"></path><path d="M16 11v4"></path><polyline points="14 13 16 15 18 13"></polyline>',
    minus: '<line x1="5" y1="12" x2="19" y2="12"></line>',
    mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>',
    more: '<circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle>',
    new: '<g stroke="currentColor"><circle cx="12" cy="12" r="9"></circle><path d="M9 16V8l6 8V8"></path></g>',
    pwa: '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line><path d="M8 6.5h3.5a2 2 0 0 1 0 4H8zM8 10.5V14"></path>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>',
    pro: '<path d="M12 2l3 2.5 3.8-.6.6 3.8L22 12l-2.6 3.3.6 3.8-3.8-.6L12 22l-3-2.5-3.8.6-.6-3.8L2 12l2.6-3.3-.6-3.8 3.8.6z"></path><polyline points="8.5 12 11 14.5 15.5 10"></polyline>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="5.5" y="5.5" width="2" height="2" fill="currentcolor"></rect><rect x="16.5" y="5.5" width="2" height="2" fill="currentcolor"></rect><rect x="5.5" y="16.5" width="2" height="2" fill="currentcolor"></rect> <path d="M14 14h3v3h-3zM19"></path> ',
    reload: '<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"></path><path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14"></path>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"></path><path d="M17 3h2a2 2 0 0 1 2 2v2"></path><path d="M21 17v2a2 2 0 0 1-2 2h-2"></path><path d="M7 21H5a2 2 0 0 1-2-2v-2"></path><line x1="7" y1="12" x2="17" y2="12"></line>',
    shop: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline>',
    share: '<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>',
    send: '<line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>',
    search: '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',
    settings: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>',
    subTitle: '<line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="10" y2="17"></line>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',
    trash: '<polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line>',
    text: '<line x1="21" y1="6" x2="3" y2="6"></line><line x1="21" y1="12" x2="3" y2="12"></line><line x1="21" y1="18" x2="3" y2="18"></line>',
    telegram: '<g stroke="#229ED9"><path d="M22 3L2 10.5l6 2.5 2 6.5 3.5-4.5 5.5 4L22 3z"></path><line x1="8" y1="13" x2="22" y2="3"></line></g>',
    title: '<line x1="4" y1="7"  x2="10" y2="7"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line>',
    tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0l-7.2-7.2a2 2 0 0 1-.6-1.4V4a1 1 0 0 1 1-1h8a2 2 0 0 1 1.4.6l7.4 7.4a2 2 0 0 1 0 2.8z"></path><circle cx="7.5" cy="7.5" r="1.2"></circle>',
    toggleOn: '<rect x="1" y="5" width="22" height="14" rx="7" ry="7"></rect><circle cx="16" cy="12" r="3" fill="currentcolor"></circle>',
    toggleOff: '<rect x="1" y="5" width="22" height="14" rx="7" ry="7"></rect><circle cx="8" cy="12" r="3"></circle>',
    tel: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"></path>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>',
    whatsapp: '<g stroke="#25D366"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z"></path><path d="M8.5 8.5c0 3 3 6 6 6 .8 0 1.5-.7 1.5-1.5l-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2c-.8 0-1.5.7-1.5 1.5z"></path></g>',
    warning: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',
  }

  const confirma = (function (params) {
    let e = [],
      t = !1;

    function r() {
      if(t)
        return;
      const c = e.pop();
      if(!c)
        return;
      const B = $('<div data-css="bg:none w:100% h:100% t:0 l:0 zi:9000 ps:fixed ds:flex">', 'body')
      const o = $('<div data-css="bg:#1c1d20 bs:solid_1px_#0d1117 shadow:sm ow:hidden cl:#fff br:.5rem w:94% mxw:25rem m:auto p:1rem items:center jc:center ta:center ds:flex flexw:wrap">', B).animate([{
        opacity: 0
      }, {
        opacity: 1
      }], {
        duration: 200
      }).shadow();
      const C = () => {
        B.remove()
        t = 0
        r()
      }
      $('<p data-css="fs:1rem fw:500 w:100% ow:hidden p:0.5rem mb:0.5rem">', o).css({
        wordWrap: "break-word",
        overflowWrap: "break-word",
        borderBottom: "solid 1px #dcdcdc50"
      }).text(c.text)
      $('<button data-css="br:0.4rem ds:flex items:center fs:1rem fw:300 p:.3rem pr:1rem bg:none cl:#0088ff">', o).css({
        border: 'none',
      }).html("Aceptar").click(() => (C(), "function" == typeof c.callback && c.callback()))[0].focus()
      "function" == typeof c.callback && $('<button data-css="bg:#e4002b20 bs:solid_1px br:0.4rem ds:flex items:center fs:1rem p:.3rem fw:900 cl:#e4002b">', o).css({
        border: 'none',
      }).html("Cancelar").click(C)[0].focus()
      t = !0
    }
    return function (t, c) {
      e.push({
        text: t,
        callback: c
      }) && r()
      return t
    }
  })()

  function icon(name, color = "currentcolor") {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${svgs[name]}</svg>`)}`
  }

  function $(t, to) {
    function e(t) {
      return void 0 === t ? [] : "string" == typeof t ? t.trim().startsWith("<") ? (e = t,
        ((r = document.createElement("span")).innerHTML = e.trim()) && [...r.childNodes].map(function (nd) {
          const ncss = (n) => n.find('*').each(e => ($(e).dcss(e.dataset.css),
            ncss($(e))))
          const node = $(nd).dcss(nd.dataset.css)
          ncss(node)
          return node[0]
        })) : document.querySelectorAll(t) : Array.isArray(t) || t?.css && t?.appendTo ? t : [t];
      var e, r
    }
    const r = e(t),
      api = {
        ...r,
        length: r.length,
        each(t) {
          return r.forEach((e, m) => t(e, m)),
            this
        },
        children: () => $(r[0] ? [...r[0].children] : []),
        find: t => $([...r].flatMap((e => [...e.querySelectorAll(t)]))),
        on(t, e, r) {
          return this.each((n => n.addEventListener(t, e, r || {})))
        },
        click(f, r) {
          return f ? this.on("click", f, r) : this.each(e => e.click())
        },
        text(t) {
          return void 0 === t ? r[0]?.textContent : this.each((e => e.textContent = t))
        },
        html(t) {
          return void 0 === t ? r[0]?.innerHTML : this.each((e => e.innerHTML = $(`<div>${t}</div>`).html()))
        },
        remove() {
          return this.each((t => t.remove()))
        },
        animate(t, e) {
          return this.each((r => r.animate(t, e)))
        },
        attr(t, e) {
          return void 0 === e ? r[0]?.getAttribute?.(t) : this.each((r => null == e ? r.removeAttribute(t) : r.setAttribute(t, e)))
        },
        data(t, a) {
          return t ? void 0 === a ? r[0]?.dataset?.[t] : this.each(((e) => null === a ? e.removeAttribute?.("data-" + t) : e.dataset[t] = a)) : this
        },
        shadow() {
          const root = $('<div data-css="ds:contents">').after(this)[0].attachShadow({
            mode: "closed"
          })
          this.remove = () => root.host.remove(),
            this
          return this.appendTo(root),
            this
        },
        parent(s) {
          let nd = this.get(0)
          if(!s)
            return $(nd?.parentNode)
          while(nd && nd.tagName != s.toUpperCase()) {
            nd = nd.parentNode
          }
          return nd
        },
        reveal() {
          reveal.observe(this.css({
            opacity: 0,
            transform: 'translateY(2rem)',
            transition: 'opacity 0.9s ease, transform 0.9s ease'
          })[0])
          return this
        },
        tagName: r[0]?.tagName,
        get: n => r[n],
        eq: n => $(r[n]),
        outerHTML: () => r[0]?.outerHTML,
        clone() {
          return $(r[0].cloneNode(true))
        },
        src(v) {
          return this.attr('src', v)
        },
        href(v) {
          return this.attr('href', v)
        },
        value(v) {
          if(v === undefined)
            return r[0]?.value
          return this.each(e => e.value = v)
        },
        dcss(t) {
          return t && "null" != t && "" != t.trim() ? (t.split(" ").map((t => t.replace(/_/g, ' ').split(":"))).forEach((([t, e]) => {
              if(!t)
                return this.css({});
              const r = {
                animate: "transition",
                align: "align-content",
                b: "bottom",
                br: "border-radius",
                bg: "background",
                bgi: "background-image",
                bf: "backdrop-filter",
                bs: "border",
                bst: "border-top",
                bsr: "border-right",
                bsb: "border-bottom",
                bsl: "border-left",
                cl: "color",
                ds: "display",
                fd: "flex-direction",
                ff: "font-family",
                fit: "object-fit",
                fs: "font-size",
                fw: "font-weight",
                filter: "filter",
                flexw: "flex-wrap",
                flex: "flex",
                flexs: "flex-shrink",
                gap: "gap",
                h: "height",
                l: "left",
                line: "line-height",
                ls: "letter-spacing",
                lstyle: "list-style",
                items: "align-items",
                inset: "inset",
                m: "margin",
                mt: "margin-top",
                mr: "margin-right",
                mb: "margin-bottom",
                ml: "margin-left",
                mnw: "min-width",
                mnh: "min-height",
                mxw: "max-width",
                mxh: "max-height",
                o: "opacity",
                ov: "overflow",
                ovx: "overflow-x",
                ovy: "overflow-y",
                ow: "overflow-wrap",
                p: "padding",
                pe: "pointer-events",
                pt: "padding-top",
                pr: "padding-right",
                pb: "padding-bottom",
                pl: "padding-left",
                ps: "position",
                jc: "justify-content",
                r: "right",
                ratio: "aspect-ratio",
                ssa: "scroll-snap-align", // center
                sst: "scroll-snap-type", // x_mandatory
                sss: "scroll-snap-stop", // always
                shadow: "box-shadow",
                t: "top",
                ta: "text-align",
                td: "text-decoration",
                select: "user-select",
                va: "vertical-align",
                w: "width",
                ws: "white-space",
                ww: "word-wrap",
                zi: "z-index"
              } [t];
              if(!r)
                throw window.stop(),
                  `la propiedad "${t}:${e}" no existe en devjs`;
              const v = {
                "box-shadow": {
                  sm: "0 0 3px #0008",
                  md: "0 0 5px #0009",
                  lg: "0 0 10px #000",
                  inset: "inset 0 0 3px #0009"
                }
              } [r]?.[e] ?? e
              this.css(r, v)
            })),
            this) : this
        },
        css(t, e) {
          return t ? this.each((r => r.style && Object.assign(r.style, {
            margin: r.style.margin || getComputedStyle(r).margin || 0,
            padding: r.style.padding || getComputedStyle(r).padding || 0,
            outline: r.style.outline || 0,
            userSelect: r.style.userSelect || "none",
            boxSizing: "border-box",
            msOverflowStyle: "none",
            scrollbarWidth: "none",
            ..."string" == typeof t ? {
              [t]: e
            } : t
          }))) : (this.attr("style") || "").replace(/"/g, "'").replaceAll('; ', ';').replaceAll(': ', ':')
        },
        after(t) {
          const r = e(t)[0];
          return this.each((t => r?.after(t)))
        },
        before(t) {
          const r = e(t)[0];
          return this.each((t => r?.before(t)))
        },
        prependTo(t) {
          const r = e(t)[0];
          return this.each((t => r?.prepend(t)))
        },
        appendTo(t) {
          const r = e(t)[0];
          return this.each((t => r?.append(t)))
        }
      };
    return to && api.appendTo(to),
      api
  }

  async function spin(p, bg) {
    const a = $('<div data-css="t:0 l:0 w:100% h:100% ps:fixed ds:flex zi:100000">').css({
        touchAction: "none",
        background: bg ? "#fff" : "#0009"
      }).appendTo("body").shadow(),
      r = $('<div data-css="bg:#6664 br:2rem m:auto">').css({
        boxShadow: "0 0 1px #000",
        border: "none"
      }).appendTo(a);
    $('<div data-css="w:50px br:50% p:3px m:auto ratio:1 br:50%">').css({
      background: "radial-gradient(farthest-side, #fff 95%, #0000) 50% 0/12px 12px no-repeat,radial-gradient(farthest-side, #0000 calc(100% - 5px), #fff9 calc(100% - 4px)) content-box"
    }).animate([{
      transform: "rotate(360deg)"
    }], {
      duration: 1e3,
      iterations: 1 / 0
    }).appendTo(r);
    try {
      return await _yield(),
        await p
    } catch (e) {
      throw e
    } finally {
      a.remove()
    }
  }

  function store(key, value) {
    const id = djb2(key)
    if(id === null)
      return localStorage.clear()
    if(value === undefined)
      return JSON.parse(localStorage.getItem(id))
    if(value === null)
      localStorage.removeItem(id)
    else
      localStorage.setItem(id, JSON.stringify(value))
    return value
  }

  function djb2(str) {
    let hash = 5381;
    for(let i = 0; i < str.length; i++)
      hash = (hash * 33 + str.charCodeAt(i)) >>> 0
    return hash.toString(16).padStart(8, '0')
  }

  function toast(text = '') {
    const t = $('<div data-css="shadow:sm bg:#323232 line:1 cl:#fff fs:0.8rem p:0.4rem br:1rem mnw:15rem mxw:95% ta:center ps:fixed b:2rem l:50% zi:9000 pe:none"></div>', "body").css({
      transform: "translate(-50%,0)"
    }).text(" " + text).shadow()
    $('<img>').src(logo).dcss("w:1.2em va:middle").prependTo(t)
    setTimeout(() => t.remove(), 4000)
  }

  async function filePicker(e = []) {
    try {
      !navigator.userActivation.hasBeenActive && console.warn('Must be handling a user gesture to show a file picker')
      return (await window.showOpenFilePicker({
        types: [{
          accept: e
        }],
        excludeAcceptAllOption: !0,
        multiple: !1
      }))?.[0].getFile()
    } catch {
      return null
    }
  }

  async function resize(src, q = 4) {
    let e = src;

    function optimize(canvas, opts = {}) {
      const {
        colorStep: step = 10,
        saturation: sat = 1.1,
        contrast: con = 1.08,
        alphaThreshold: alphaT = 24,
        quantizeAlpha = false,
        alphaStep: aStep = 24
      } = opts;

      const ctx = canvas.getContext("2d", {
        willReadFrequently: true
      });
      const {
        width: w,
        height: h
      } = canvas;
      const img = ctx.getImageData(0, 0, w, h);
      const d = img.data;
      const clamp = v => v < 0 ? 0 : v > 255 ? 255 : v;
      const q = (v, s) => clamp(Math.round(v / s) * s); // clamp incluido
      const safeStep = step > 0 ? step : 1;
      for(let i = 0; i < d.length; i += 4) {
        if(d[i + 3] < alphaT) {
          d[i] = d[i + 1] = d[i + 2] = d[i + 3] = 0;
          continue;
        }
        if(quantizeAlpha) d[i + 3] = q(d[i + 3], aStep);
        let r = clamp((d[i] - 128) * con + 128);
        let g = clamp((d[i + 1] - 128) * con + 128);
        let b = clamp((d[i + 2] - 128) * con + 128);
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        r = clamp(lum + (r - lum) * sat);
        g = clamp(lum + (g - lum) * sat);
        b = clamp(lum + (b - lum) * sat);
        d[i] = q(r, safeStep);
        d[i + 1] = q(g, safeStep);
        d[i + 2] = q(b, safeStep);
      }
      ctx.putImageData(img, 0, 0);
      return canvas;
    }

    try {
      if(typeof e === "string") {
        e = await new Promise(s => {
          const i = new Image()
          i.src = src
          i.onload = () => s(i)
        })
      }
      const img = await createImageBitmap(e);
      const quality = [{
          w: 200,
          q: 0.2
        }, //0
        {
          w: 400,
          q: 0.2
        }, //1
        {
          w: 600,
          q: 0.3
        }, //2
        {
          w: 900,
          q: 0.3
        }, //3
        {
          w: 900,
          q: 0.5
        }, //4
      ][q] || {
        w: img.width,
        q: 0.9
      } // 4+
      const width = Math.min(img.width, quality.w)
      const height = width * (img.height / img.width)
      const canvas = $(`<canvas width="${width}" height="${height}"/>`)[0];
      canvas.getContext('2d', {
        willReadFrequently: true
      }).drawImage(img, 0, 0, width, height);
      img.close()
      return optimize(canvas).toDataURL("image/webp", quality.q);
    } catch (e) {
      return null
    }
  }

  async function getFile() {
    return spin((await filePicker({
      "text/plain": [],
      "text/html": [],
      "text/css": [],
      "text/javascript": [],
      "application/javascript": [],
      "application/json": [],
      "application/octet-stream": []
    }))?.text() ?? null)
  }

  async function getImage(e = 4) {
    return spin(resize(await filePicker({
      "image/png": [],
      "image/jpeg": [],
      "image/webp": [],
      "image/gif": []
    }), e))
  }

  async function downloadFile(t, e = "downloadFile") {
    const a = "string" === await typeof t && t?.startsWith("data:") ? await (await fetch(t)).blob() : new Blob([t], {
        type: {
          html: "text/html",
          md: "text/markdown",
          txt: "text/plain",
          css: "text/css",
          js: "text/javascript",
          json: "application/json"
        } [e?.split(".").pop()] || "text/plain"
      }),
      o = document.createElement("a");
    o.href = URL.createObjectURL(a)
    o.download = e
    o.click()
    setTimeout((function () {
      URL.revokeObjectURL(o.href)
      o.remove()
      toast("download: " + e)
    }), 1e3)
  }

  function newhtml(htmlString, _script = '', metas = '') {
    const sheetCss = {}
    const noscript = $(`<noscript data-css="ds:flex line:1 cl:#fff ta:center w:100% h:100% zi:9000 bg:#0009 ps:fixed t:0 l:0">${$(`<div data-css="w:90% shadow:md mxw:12rem m:auto bg:#1c1d20 p:1rem br:1rem"><img src="${icon('warning', '#fff')}" data-css="w:6rem"><p data-css="fw:900 fs:1.5rem p:.5rem">Use Chrome</p><p data-css="fw:300">Abra ésta página en el navegador</p></div>`).outerHTML()}</noscript>`).outerHTML()
    const tpl = $('<template>', 'body').html(htmlString + ((_script || metas) ? noscript : ''));
    $(tpl[0].content).find('*').each(function (node) {
      const e = $(node)
      const css = e.css()
      const hash = 'C' + djb2(css)
      node.classList.add(hash)
      e.attr('style', null)
      e.data('css', null)
      sheetCss[hash] = css
    })
    const result = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">${$('[name="viewport"]').outerHTML()||''}<style>@import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');::-webkit-scrollbar{display:none}::-webkit-scrollbar-thumb{background-clip:content-box}html{${$('html').css()}}body{${$('body').css()}}${Object.entries(sheetCss).map(([c,s])=>`.${c}{${s}}`).join('')}</style><script ${metas} src="${script.src}"><\/script><script type="module">${_script}<\/script></head><body>${$(tpl).html()}</body></html>`.replaceAll(';}', '}')
    return {
      result,
      download: (name = 'new.html') => downloadFile(result, name)
    }
  }

  function github({
    owner,
    repo,
    token,
    path,
    content,
    message = "with git",
    branch = "main"
  }) {
    return spin(new Promise(async (resolve) => {
      const API = `https://api.github.com/repos/${owner}/${repo}`;
      const headers = {
        "Accept": "application/vnd.github+json",
        "Authorization": `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json"
      };

      try {
        const refRes = await fetch(`${API}/git/ref/heads/${branch}`, {
          headers
        });
        if (!refRes.ok)
          return resolve(refRes.status)
        const {
          object: {
            sha: parentCommitSha
          }
        } = await refRes.json();

        const commitRes = await fetch(`${API}/git/commits/${parentCommitSha}`, {
          headers
        });
        if (!commitRes.ok)
          return resolve(commitRes.status)
        const {
          tree: {
            sha: baseTreeSha
          }
        } = await commitRes.json();

        const bytes = new TextEncoder().encode(content);
        let binary = "";
        const chunkSize = 8192;
        for(let i = 0; i < bytes.length; i += chunkSize) {
          const chunk = bytes.subarray(i, i + chunkSize);
          for(let j = 0; j < chunk.length; j++) {
            binary += String.fromCharCode(chunk[j]);
          }
        }
        const base64Content = btoa(binary);

        const blobRes = await fetch(`${API}/git/blobs`, {
          method: "POST",
          headers,
          body: JSON.stringify({
            content: base64Content,
            encoding: "base64"
          })
        });
        if (!blobRes.ok)
          return resolve(blobRes.status)
        const {
          sha: blobSha
        } = await blobRes.json();

        const treeRes = await fetch(`${API}/git/trees`, {
          method: "POST",
          headers,
          body: JSON.stringify({
            base_tree: baseTreeSha,
            tree: [{
              path,
              mode: "100644",
              type: "blob",
              sha: blobSha
            }]
          })
        });
        if (!treeRes.ok)
          return resolve(treeRes.status)
        const {
          sha: newTreeSha
        } = await treeRes.json();

        const newCommitRes = await fetch(`${API}/git/commits`, {
          method: "POST",
          headers,
          body: JSON.stringify({
            message,
            tree: newTreeSha,
            parents: [parentCommitSha]
          })
        });
        if (!newCommitRes.ok)
          return resolve(newCommitRes.status)
        const {
          sha: newCommitSha
        } = await newCommitRes.json();

        const updateRes = await fetch(`${API}/git/refs/heads/${branch}`, {
          method: "PATCH",
          headers,
          body: JSON.stringify({
            sha: newCommitSha,
            force: false
          })
        });

        resolve(updateRes.status);
      } catch (error) {
        if(error.message === "Failed to fetch") {
          resolve(0);
        } else {
          resolve(400);
          throw error;
        }
      }
    }));
  }

  function markdown(t = "") {
    const e = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    t = t.replace(/\r\n?/g, "\n");
    const s = [];
    t = t.replace(/```(\w*)\n([\s\S]*?)```/g, ((t, r, a) => {
      const c = r ? ` class="language-${r}"` : "";
      return s.push(`<pre data-css="flexs:0 ws:pre br:0.3rem bg:#656c7610 w:100% p:0.8rem fs:0.85rem fw:400 ff:monospace ov:hidden m:auto mt:0 mb:0.2rem ps:relative"><span data-css="fs:0.6em fw:800">${r}</span><br><code${c} data-css="select:all w:100% ov:auto ds:block">${e(a.replace(/\n$/,""))}</code></pre>`), `\0B${s.length-1}\0`
    }));
    const r = [];
    t = t.replace(/`([^`\n]+)`/g, ((t, s) => (r.push(`<code data-css="bg:#656c7613 br:0.3rem p:0.2rem fs:0.7em va:middle select:all">${e(s)}</code>`), `\0I${r.length-1}\0`)));
    const a = t => e(t).replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img data-css="w:100%" src="$2" alt="$1" data-css="w:100%">').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a data-css="cl:#07d" href="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g, '<strong data-css="fw:700">$1</strong>').replace(/\*([^*]+)\*/g, '<em data-css="">$1</em>').replace(/\u0000I(\d+)\u0000/g, ((t, e) => r[e])),
      c = t.split("\n"),
      n = [],
      o = t => "" === t.trim(),
      m = t => /^\|.*\|$/.test(t.trim()),
      l = t => /^(?:>|&gt;)\s?/.test(t.trim());
    for(let t = 0; t < c.length; t++) {
      const e = c[t].trim();
      if(!e) continue;
      const r = e.match(/^\u0000B(\d+)\u0000$/);
      if(r) {
        n.push(s[+r[1]]);
        continue
      }
      const u = e.match(/^(#{1,6})\s+(.*)$/);
      if(u) {
        n.push(`<h${u[1].length} data-css="fw:900 mt:1rem">${a(u[2])}</h${u[1].length}>`);
        continue
      }
      if(m(e) && t + 1 < c.length && (p = c[t + 1], /^\|?[\s:|-]*-[\s:|-]*\|?$/.test(p.trim()) && p.includes("-"))) {
        const s = i(e);
        t += 2;
        const r = [];
        for(; t < c.length && m(c[t]);) r.push(i(c[t++]));
        t--, n.push('<table data-css="ds:block ov:auto mxw:100% w:100% m:auto mt:0.3rem mb:1rem fs:0.8rem"><thead data-css="bg:#07d cl:#fff"><tr>' + s.map((t => `<th data-css="p:0.5rem">${a(t)}</th>`)).join("") + '</tr></thead><tbody data-css="bg:#656c7610">' + r.map((t => "<tr>" + t.map((t => `<td data-css="p:0.5rem">${a(t)}</td>`)).join("") + "</tr>")).join("") + "</tbody></table>");
        continue
      }
      if(l(e)) {
        const e = [];
        for(; t < c.length && l(c[t]);) e.push(c[t].trim().replace(/^(?:>|&gt;)\s?/, "")), t++;
        t--, n.push(`<blockquote data-css="m:2% p:1rem fs:0.9rem bg:#656c7610 bsl:solid_10px_#dcdcdc80 w:96%">${a(e.join(" "))}</blockquote>`);
        continue
      }
      if(/^[-*]\s+/.test(e)) {
        const e = [];
        for(; t < c.length && /^[-*]\s+/.test(c[t].trim());) e.push(c[t].trim().replace(/^[-*]\s+/, "")), t++;
        t--, n.push('<ul data-css="fs:0.9rem line:1.3 p:1rem">' + e.map((t => `<li data-css="mb:0.5rem">${a(t)}</li>`)).join("") + "</ul>");
        continue
      }
      if(/^\d+\.\s+/.test(e)) {
        const e = [];
        for(; t < c.length && /^\d+\.\s+/.test(c[t].trim());) e.push(c[t].trim().replace(/^\d+\.\s+/, "")), t++;
        t--, n.push('<ol data-css="fs:0.9rem line:1.3 p:1rem">' + e.map((t => `<li data-css="mb:0.5rem">${a(t)}</li>`)).join("") + "</ol>");
        continue
      }
      const g = [e];
      for(; t + 1 < c.length && !o(c[t + 1]) && !d(c[t + 1]);) g.push(c[t + 1].trim()), t++;
      n.push(`<p data-css="fw:400 m:auto mt:0.2rem mb:0.5rem fs:0.9rem line:1.3 w:100% ta:left">${a(g.join(" "))}</p>`)
    }
    var p;
    return n.join("\n").replace(/\\\//g, "/");

    function i(t) {
      return t.trim().replace(/^\||\|$/g, "").split("|").map((t => t.trim()))
    }

    function d(t) {
      const e = t.trim();
      return !(e && !/^\u0000B\d+\u0000$/.test(e) && !/^#{1,6}\s+/.test(e) && !l(e) && !/^[-*]\s+/.test(e) && !/^\d+\.\s+/.test(e))
    }
  }

  async function JWK(jwk, data, days = 7) {
    const fromB64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))
    const b64 = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

    function canonicalObj(n) {
      if(null === n || "object" != typeof n) {
        if("number" == typeof n && !Number.isFinite(n)) throw new Error("Número no finito en payload");
        return JSON.stringify(n)
      }
      return Array.isArray(n) ? "[" + n.map(canonicalObj).join(",") + "]" : "{" + Object.keys(n).filter((i => void 0 !== n[i])).sort().map((i => JSON.stringify(i) + ":" + canonicalObj(n[i]))).join(",") + "}"
    }

    try {
      if(!jwk && !data) {
        const keyPair = await crypto.subtle.generateKey({
          name: "ECDSA",
          namedCurve: "P-256"
        }, true, ["sign", "verify"]);
        console.warn(`publicJWK:\n${canonicalObj(await crypto.subtle.exportKey("jwk", keyPair.publicKey))}\n\nprivateJWK:\n${canonicalObj(await crypto.subtle.exportKey("jwk", keyPair.privateKey))}`)
        return keyPair
      }

      if(jwk.d) {
        const payload = new TextEncoder().encode(canonicalObj({
          v: data,
          e: (Math.floor(Date.now() / 86400000) + days).toString(36)
        }))
        return b64(payload) + b64(new Uint8Array(await crypto.subtle.sign({
          name: "ECDSA",
          hash: "SHA-256"
        }, await crypto.subtle.importKey("jwk", jwk, {
          name: "ECDSA",
          namedCurve: "P-256"
        }, false, ["sign"]), payload)))
      }

      const payload = fromB64(data.slice(0, data.length - 86))
      const firma = data.slice(data.length - 86)
      const datos = JSON.parse(new TextDecoder().decode(payload))

      if(parseInt(datos.e, 36) < Math.floor(Date.now() / 86400000))
        throw null

      if(!await crypto.subtle.verify({
          name: "ECDSA",
          hash: "SHA-256"
        }, await crypto.subtle.importKey("jwk", jwk, {
          name: "ECDSA",
          namedCurve: "P-256"
        }, false, ["verify"]), fromB64(firma), payload))
        throw void 0;

      return datos.v
    } catch (e) {
      return e === null ? null : void 0
    }
  }

  /*
   * lib /npm/@levischuck/tiny-qr@0.0.10/dist/index.js
   */
  function qr(t) {
    const e = 20
    const pad = e * 2
    var n, r = ((n = r || {})[n.Light = 0] = "Light", n[n.Dark = 1] = "Dark", n),
      o = (t => (t[t.L = 0] = "L", t[t.M = 1] = "M", t[t.Q = 2] = "Q", t[t.H = 3] = "H", t))(o || {}),
      i = (t => (t[t.Numeric = 0] = "Numeric", t[t.Alphanumeric = 1] = "Alphanumeric", t[t.Byte = 2] = "Byte", t))(i || {});

    function u(t, e) {
      if(e >= 1 && e <= 9) switch(t) {
      case i.Numeric:
        return 10;
      case i.Alphanumeric:
        return 9;
      case i.Byte:
        return 8
      } else if(e >= 10 && e <= 26) switch(t) {
      case i.Numeric:
        return 12;
      case i.Alphanumeric:
        return 11;
      case i.Byte:
        return 16
      } else switch(t) {
      case i.Numeric:
        return 14;
      case i.Alphanumeric:
        return 13;
      case i.Byte:
        return 16
      }
    }

    function c(t, e) {
      const n = function (t, e) {
        return t === e ? 0 : t === i.Numeric && e === i.Alphanumeric ? -1 : t === i.Alphanumeric && e === i.Numeric ? 1 : e === i.Byte ? -1 : t === i.Byte ? 1 : null
      }(t, e);
      return null === n ? i.Byte : n > 0 ? t : e
    }

    function s(t) {
      return 4 * t + 17
    }

    function l(t, e, n) {
      if(t < 1 || t > 40) throw new Error("Invalid version");
      return n[t - 1][e]
    }

    function a(t, e) {
      const n = t.end - t.begin;
      return 4 + u(t.mode, e) + function (t, e) {
        switch(t) {
        case i.Numeric:
          return Math.floor((10 * e + 2) / 3);
        case i.Alphanumeric:
          return Math.floor((11 * e + 1) / 2);
        case i.Byte:
          return 8 * e
        }
      }(t.mode, n)
    }

    function f(t) {
      return 32 === t || 36 === t || 37 === t || 42 === t || 43 === t || t >= 45 && t <= 47 || 58 === t ? 1 : t >= 48 && t <= 57 ? 2 : t >= 65 && t <= 90 ? 3 : 4
    }
    const h = [
      [0, 0],
      [10, 0],
      [5, 0],
      [10, 0],
      [15, 0],
      [0, 1],
      [10, 1],
      [5, 0],
      [10, 1],
      [15, 1],
      [0, 2],
      [10, 0],
      [5, 2],
      [10, 0],
      [15, 2],
      [0, 3],
      [10, 3],
      [5, 3],
      [10, 3],
      [15, 0]
    ];

    function d(t) {
      return {
        data: t,
        index: 0,
        ended: !1,
        state: 0,
        begin: 0
      }
    }

    function g(t) {
      let e = t;
      for(;;) {
        if(e.ended) return [null, e];
        const t = e.index;
        let n, r = e.ended,
          o = e.index;
        t >= e.data.length ? (n = 0, r = !0) : (n = f(e.data[t]), o++);
        const [u, c] = h[e.state + n], s = e.begin;
        let l;
        switch(c) {
        case 0:
          e = {
            ...e,
            index: o,
            ended: r,
            state: u
          };
          continue;
        case 1:
          l = i.Numeric;
          break;
        case 2:
          l = i.Alphanumeric;
          break;
        case 3:
          l = i.Byte
        }
        return [{
          mode: l,
          begin: s,
          end: t
        }, {
          ...e,
          index: o,
          ended: r,
          state: u,
          begin: t
        }]
      }
    }

    function w(t, e) {
      const [n, r] = g(t);
      return null === n ? {
        parser: r,
        lastSegment: null,
        lastSegmentSize: 0,
        version: e,
        ended: !0
      } : {
        parser: r,
        lastSegment: n,
        lastSegmentSize: a(n, e),
        version: e,
        ended: !1
      }
    }

    function m(t) {
      if(t.ended) return [null, t];
      let e = t;
      for(;;) {
        const [t, n] = g(e.parser);
        if(null === t) return [e.lastSegment, {
          ...e,
          parser: n,
          ended: !0
        }];
        const r = a(t, e.version),
          o = {
            mode: c(e.lastSegment.mode, t.mode),
            begin: e.lastSegment.begin,
            end: t.end
          },
          i = a(o, e.version);
        if(!(e.lastSegmentSize + r >= i)) return [e.lastSegment, {
          ...e,
          parser: n,
          lastSegment: t,
          lastSegmentSize: r
        }];
        e = {
          ...e,
          parser: n,
          lastSegment: o,
          lastSegmentSize: i
        }
      }
    }

    function p(t) {
      const e = [];
      let n = t;
      for(;;) {
        const [t, r] = m(n);
        if(null === t) break;
        e.push(t), n = r
      }
      return e
    }

    function b(t, e) {
      return t.reduce(((t, n) => t + a(n, e)), 0)
    }

    function y(t) {
      return 255 & t
    }
    const v = [
      [152, 128, 104, 72],
      [272, 224, 176, 128],
      [440, 352, 272, 208],
      [640, 512, 384, 288],
      [864, 688, 496, 368],
      [1088, 864, 608, 480],
      [1248, 992, 704, 528],
      [1552, 1232, 880, 688],
      [1856, 1456, 1056, 800],
      [2192, 1728, 1232, 976],
      [2592, 2032, 1440, 1120],
      [2960, 2320, 1648, 1264],
      [3424, 2672, 1952, 1440],
      [3688, 2920, 2088, 1576],
      [4184, 3320, 2360, 1784],
      [4712, 3624, 2600, 2024],
      [5176, 4056, 2936, 2264],
      [5768, 4504, 3176, 2504],
      [6360, 5016, 3560, 2728],
      [6888, 5352, 3880, 3080],
      [7456, 5712, 4096, 3248],
      [8048, 6256, 4544, 3536],
      [8752, 6880, 4912, 3712],
      [9392, 7312, 5312, 4112],
      [10208, 8e3, 5744, 4304],
      [10960, 8496, 6032, 4768],
      [11744, 9024, 6464, 5024],
      [12248, 9544, 6968, 5288],
      [13048, 10136, 7288, 5608],
      [13880, 10984, 7880, 5960],
      [14744, 11640, 8264, 6344],
      [15640, 12328, 8920, 6760],
      [16568, 13048, 9368, 7208],
      [17528, 13800, 9848, 7688],
      [18448, 14496, 10288, 7888],
      [19472, 15312, 10832, 8432],
      [20528, 15936, 11408, 8768],
      [21616, 16816, 12016, 9136],
      [22496, 17728, 12656, 9776],
      [23648, 18672, 13328, 10208]
    ];

    function A(t) {
      return {
        data: [],
        bitOffset: 0,
        version: t
      }
    }

    function M(t, e, n) {
      const r = t.bitOffset + e,
        o = t.data.length - 1,
        i = [...t.data];
      return 0 === t.bitOffset ? r <= 8 ? i.push(y(n << 8 - r)) : (i.push(y(n >> r - 8)), i.push(y(n << 16 - r))) : r <= 8 ? i[o] |= y(n << 8 - r) : r <= 16 ? (i[o] |= y(n >> r - 8), i.push(y(n << 16 - r))) : (i[o] |= y(n >> r - 8), i.push(y(n >> r - 16)), i.push(y(n << 24 - r))), {
        ...t,
        data: i,
        bitOffset: 7 & r
      }
    }

    function k(t, e, n) {
      if(e > 16 || n >= 1 << e) throw new Error("Data too long");
      return M(t, e, n)
    }

    function L(t) {
      return 0 === t.bitOffset ? 8 * t.data.length : 8 * (t.data.length - 1) + t.bitOffset
    }

    function S(t, e, n) {
      const r = u(e, t.version);
      return k(function (t, e) {
        const n = (t.version, 4);
        let r;
        switch(e) {
        case i.Numeric:
          r = 1;
          break;
        case i.Alphanumeric:
          r = 2;
          break;
        case i.Byte:
          r = 4
        }
        return k(t, n, r)
      }(t, e), r, n)
    }

    function D(t, e) {
      let n = S(t, i.Numeric, e.length);
      for(let t = 0; t < e.length; t += 3) {
        const r = e.slice(t, Math.min(t + 3, e.length));
        let o = 0;
        for(const t of r) o = 10 * o + (t - 48);
        n = M(n, 3 * r.length + 1, o)
      }
      return n
    }

    function B(t, e) {
      let n = S(t, i.Alphanumeric, e.length);
      for(let t = 0; t < e.length; t += 2) {
        const r = e.slice(t, Math.min(t + 2, e.length));
        let o = 0;
        for(const t of r) o = 45 * o + $(t);
        n = M(n, 5 * r.length + 1, o)
      }
      return n
    }

    function x(t, e) {
      let n = S(t, i.Byte, e.length);
      for(const t of e) n = M(n, 8, t);
      return n
    }

    function N(t, e) {
      const n = L(t),
        r = function (t, e) {
          return l(t.version, e, v)
        }(t, e);
      if(n > r) throw new Error("Data too long");
      let o = t;
      const i = Math.min(4, r - n);
      if(i > 0 && (o = M(o, i, 0)), L(o) < r) {
        const t = [236, 17],
          e = [...o.data],
          n = Math.floor(r / 8) - e.length;
        for(let r = 0; r < n; r++) e.push(t[r % 2]);
        o = {
          ...o,
          data: e,
          bitOffset: 0
        }
      }
      if(L(o) < r) {
        const t = [...o.data];
        t.push(0), o = {
          ...o,
          data: t
        }
      }
      return o
    }

    function U(t, e, n) {
      let r = t;
      for(const t of n) {
        const n = e.slice(t.begin, t.end);
        switch(t.mode) {
        case i.Numeric:
          r = D(r, n);
          break;
        case i.Alphanumeric:
          r = B(r, n);
          break;
        case i.Byte:
          r = x(r, n)
        }
      }
      return r
    }

    function $(t) {
      return t >= 48 && t <= 57 ? t - 48 : t >= 65 && t <= 90 ? t - 65 + 10 : 32 === t ? 36 : 36 === t ? 37 : 37 === t ? 38 : 42 === t ? 39 : 43 === t ? 40 : 45 === t ? 41 : 46 === t ? 42 : 47 === t ? 43 : 58 === t ? 44 : 0
    }

    function O(t, e) {
      let n = 0,
        r = 39;
      for(; r > 1;) {
        const o = Math.floor(r / 2),
          i = n + o;
        n = v[i][e] > t ? n : i, r -= o
      }
      return n = v[n][e] >= t ? n : n + 1, n + 1
    }
    const z = new Uint8Array([1, 2, 4, 8, 16, 32, 64, 128, 29, 58, 116, 232, 205, 135, 19, 38, 76, 152, 45, 90, 180, 117, 234, 201, 143, 3, 6, 12, 24, 48, 96, 192, 157, 39, 78, 156, 37, 74, 148, 53, 106, 212, 181, 119, 238, 193, 159, 35, 70, 140, 5, 10, 20, 40, 80, 160, 93, 186, 105, 210, 185, 111, 222, 161, 95, 190, 97, 194, 153, 47, 94, 188, 101, 202, 137, 15, 30, 60, 120, 240, 253, 231, 211, 187, 107, 214, 177, 127, 254, 225, 223, 163, 91, 182, 113, 226, 217, 175, 67, 134, 17, 34, 68, 136, 13, 26, 52, 104, 208, 189, 103, 206, 129, 31, 62, 124, 248, 237, 199, 147, 59, 118, 236, 197, 151, 51, 102, 204, 133, 23, 46, 92, 184, 109, 218, 169, 79, 158, 33, 66, 132, 21, 42, 84, 168, 77, 154, 41, 82, 164, 85, 170, 73, 146, 57, 114, 228, 213, 183, 115, 230, 209, 191, 99, 198, 145, 63, 126, 252, 229, 215, 179, 123, 246, 241, 255, 227, 219, 171, 75, 150, 49, 98, 196, 149, 55, 110, 220, 165, 87, 174, 65, 130, 25, 50, 100, 200, 141, 7, 14, 28, 56, 112, 224, 221, 167, 83, 166, 81, 162, 89, 178, 121, 242, 249, 239, 195, 155, 43, 86, 172, 69, 138, 9, 18, 36, 72, 144, 61, 122, 244, 245, 247, 243, 251, 235, 203, 139, 11, 22, 44, 88, 176, 125, 250, 233, 207, 131, 27, 54, 108, 216, 173, 71, 142, 1]),
      E = new Uint8Array([255, 0, 1, 25, 2, 50, 26, 198, 3, 223, 51, 238, 27, 104, 199, 75, 4, 100, 224, 14, 52, 141, 239, 129, 28, 193, 105, 248, 200, 8, 76, 113, 5, 138, 101, 47, 225, 36, 15, 33, 53, 147, 142, 218, 240, 18, 130, 69, 29, 181, 194, 125, 106, 39, 249, 185, 201, 154, 9, 120, 77, 228, 114, 166, 6, 191, 139, 98, 102, 221, 48, 253, 226, 152, 37, 179, 16, 145, 34, 136, 54, 208, 148, 206, 143, 150, 219, 189, 241, 210, 19, 92, 131, 56, 70, 64, 30, 66, 182, 163, 195, 72, 126, 110, 107, 58, 40, 84, 250, 133, 186, 61, 202, 94, 155, 159, 10, 21, 121, 43, 78, 212, 229, 172, 115, 243, 167, 87, 7, 112, 192, 247, 140, 128, 99, 13, 103, 74, 222, 237, 49, 197, 254, 24, 227, 165, 153, 119, 38, 184, 180, 124, 17, 68, 146, 217, 35, 32, 137, 46, 55, 63, 209, 91, 149, 188, 207, 205, 144, 135, 151, 178, 220, 252, 190, 97, 242, 86, 211, 171, 20, 42, 93, 158, 132, 60, 57, 83, 71, 109, 65, 162, 31, 45, 67, 216, 183, 123, 164, 118, 196, 23, 73, 236, 127, 12, 111, 246, 108, 161, 59, 82, 41, 157, 85, 170, 251, 96, 134, 177, 187, 204, 62, 90, 203, 89, 95, 176, 156, 169, 160, 81, 11, 245, 22, 235, 122, 117, 44, 215, 79, 174, 213, 233, 230, 231, 173, 232, 116, 214, 244, 234, 168, 80, 88, 175]);

    function q(t, e) {
      return 0 === t || 0 === e ? 0 : z[(E[t] + E[e]) % 255]
    }

    function H(t) {
      let e = new Uint8Array([1]);
      for(let n = 1; n < t; n++) {
        const t = z[n],
          r = new Uint8Array(e.length + 1);
        r[0] = e[0] ^ t;
        for(let n = 1; n < e.length; n++) r[n] = e[n] ^ q(t, e[n - 1]);
        r[e.length] = q(t, e[e.length - 1]), e = r
      }
      const n = new Uint8Array(e.length);
      for(let t = 0; t < e.length; t++) n[t] = E[e[t]];
      return n
    }
    const I = [];
    ! function () {
      if(!(I.length > 0)) {
        I.push(new Uint8Array([]));
        for(let t = 1; t <= 68; t++) I.push(H(t))
      }
    }();
    const Q = [
        [7, 10, 13, 17],
        [10, 16, 22, 28],
        [15, 26, 18, 22],
        [20, 18, 26, 16],
        [26, 24, 18, 22],
        [18, 16, 24, 28],
        [20, 18, 18, 26],
        [24, 22, 22, 26],
        [30, 22, 20, 24],
        [18, 26, 24, 28],
        [20, 30, 28, 24],
        [24, 22, 26, 28],
        [26, 22, 24, 22],
        [30, 24, 20, 24],
        [22, 24, 30, 24],
        [24, 28, 24, 30],
        [28, 28, 28, 28],
        [30, 26, 28, 28],
        [28, 26, 26, 26],
        [28, 26, 30, 28],
        [28, 26, 28, 30],
        [28, 28, 30, 24],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [26, 28, 30, 30],
        [28, 28, 28, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30],
        [30, 28, 30, 30]
      ],
      C = [
        [
          [19, 1, 0, 0],
          [16, 1, 0, 0],
          [13, 1, 0, 0],
          [9, 1, 0, 0]
        ],
        [
          [34, 1, 0, 0],
          [28, 1, 0, 0],
          [22, 1, 0, 0],
          [16, 1, 0, 0]
        ],
        [
          [55, 1, 0, 0],
          [44, 1, 0, 0],
          [17, 2, 0, 0],
          [13, 2, 0, 0]
        ],
        [
          [80, 1, 0, 0],
          [32, 2, 0, 0],
          [24, 2, 0, 0],
          [9, 4, 0, 0]
        ],
        [
          [108, 1, 0, 0],
          [43, 2, 0, 0],
          [15, 2, 16, 2],
          [11, 2, 12, 2]
        ],
        [
          [68, 2, 0, 0],
          [27, 4, 0, 0],
          [19, 4, 0, 0],
          [15, 4, 0, 0]
        ],
        [
          [78, 2, 0, 0],
          [31, 4, 0, 0],
          [14, 2, 15, 4],
          [13, 4, 14, 1]
        ],
        [
          [97, 2, 0, 0],
          [38, 2, 39, 2],
          [18, 4, 19, 2],
          [14, 4, 15, 2]
        ],
        [
          [116, 2, 0, 0],
          [36, 3, 37, 2],
          [16, 4, 17, 4],
          [12, 4, 13, 4]
        ],
        [
          [68, 2, 69, 2],
          [43, 4, 44, 1],
          [19, 6, 20, 2],
          [15, 6, 16, 2]
        ],
        [
          [81, 4, 0, 0],
          [50, 1, 51, 4],
          [22, 4, 23, 4],
          [12, 3, 13, 8]
        ],
        [
          [92, 2, 93, 2],
          [36, 6, 37, 2],
          [20, 4, 21, 6],
          [14, 7, 15, 4]
        ],
        [
          [107, 4, 0, 0],
          [37, 8, 38, 1],
          [20, 8, 21, 4],
          [11, 12, 12, 4]
        ],
        [
          [115, 3, 116, 1],
          [40, 4, 41, 5],
          [16, 11, 17, 5],
          [12, 11, 13, 5]
        ],
        [
          [87, 5, 88, 1],
          [41, 5, 42, 5],
          [24, 5, 25, 7],
          [12, 11, 13, 7]
        ],
        [
          [98, 5, 99, 1],
          [45, 7, 46, 3],
          [19, 15, 20, 2],
          [15, 3, 16, 13]
        ],
        [
          [107, 1, 108, 5],
          [46, 10, 47, 1],
          [22, 1, 23, 15],
          [14, 2, 15, 17]
        ],
        [
          [120, 5, 121, 1],
          [43, 9, 44, 4],
          [22, 17, 23, 1],
          [14, 2, 15, 19]
        ],
        [
          [113, 3, 114, 4],
          [44, 3, 45, 11],
          [21, 17, 22, 4],
          [13, 9, 14, 16]
        ],
        [
          [107, 3, 108, 5],
          [41, 3, 42, 13],
          [24, 15, 25, 5],
          [15, 15, 16, 10]
        ],
        [
          [116, 4, 117, 4],
          [42, 17, 0, 0],
          [22, 17, 23, 6],
          [16, 19, 17, 6]
        ],
        [
          [111, 2, 112, 7],
          [46, 17, 0, 0],
          [24, 7, 25, 16],
          [13, 34, 0, 0]
        ],
        [
          [121, 4, 122, 5],
          [47, 4, 48, 14],
          [24, 11, 25, 14],
          [15, 16, 16, 14]
        ],
        [
          [117, 6, 118, 4],
          [45, 6, 46, 14],
          [24, 11, 25, 16],
          [16, 30, 17, 2]
        ],
        [
          [106, 8, 107, 4],
          [47, 8, 48, 13],
          [24, 7, 25, 22],
          [15, 22, 16, 13]
        ],
        [
          [114, 10, 115, 2],
          [46, 19, 47, 4],
          [22, 28, 23, 6],
          [16, 33, 17, 4]
        ],
        [
          [122, 8, 123, 4],
          [45, 22, 46, 3],
          [23, 8, 24, 26],
          [15, 12, 16, 28]
        ],
        [
          [117, 3, 118, 10],
          [45, 3, 46, 23],
          [24, 4, 25, 31],
          [15, 11, 16, 31]
        ],
        [
          [116, 7, 117, 7],
          [45, 21, 46, 7],
          [23, 1, 24, 37],
          [15, 19, 16, 26]
        ],
        [
          [115, 5, 116, 10],
          [47, 19, 48, 10],
          [24, 15, 25, 25],
          [15, 23, 16, 25]
        ],
        [
          [115, 13, 116, 3],
          [46, 2, 47, 29],
          [24, 42, 25, 1],
          [15, 23, 16, 28]
        ],
        [
          [115, 17, 0, 0],
          [46, 10, 47, 23],
          [24, 10, 25, 35],
          [15, 19, 16, 35]
        ],
        [
          [115, 17, 116, 1],
          [46, 14, 47, 21],
          [24, 29, 25, 19],
          [15, 11, 16, 46]
        ],
        [
          [115, 13, 116, 6],
          [46, 14, 47, 23],
          [24, 44, 25, 7],
          [16, 59, 17, 1]
        ],
        [
          [121, 12, 122, 7],
          [47, 12, 48, 26],
          [24, 39, 25, 14],
          [15, 22, 16, 41]
        ],
        [
          [121, 6, 122, 14],
          [47, 6, 48, 34],
          [24, 46, 25, 10],
          [15, 2, 16, 64]
        ],
        [
          [122, 17, 123, 4],
          [46, 29, 47, 14],
          [24, 49, 25, 10],
          [15, 24, 16, 46]
        ],
        [
          [122, 4, 123, 18],
          [46, 13, 47, 32],
          [24, 48, 25, 14],
          [15, 42, 16, 32]
        ],
        [
          [117, 20, 118, 4],
          [47, 40, 48, 7],
          [24, 43, 25, 22],
          [15, 10, 16, 67]
        ],
        [
          [118, 19, 119, 6],
          [47, 18, 48, 31],
          [24, 34, 25, 34],
          [15, 20, 16, 61]
        ]
      ];

    function R(t) {
      const e = t[t.length - 1].length,
        n = [];
      for(let r = 0; r < e; r++)
        for(const e of t) r < e.length && n.push(e[r]);
      return n
    }

    function T(t) {
      return 2 === t || 4 === t
    }

    function j(t) {
      return T(t) ? r.Dark : r.Light
    }

    function F(t, e) {
      return 0 === t || 3 === t ? e ? 2 : 1 : 4 === t ? e ? 1 : 2 : t
    }

    function G(t, e, n) {
      const r = e < 0 ? e + t.width : e;
      return (n < 0 ? n + t.width : n) * t.width + r
    }

    function J(t, e, n) {
      return t.modules[G(t, e, n)]
    }

    function K(t, e, n, o) {
      const i = o === r.Dark ? 2 : 1,
        u = [...t.modules];
      return u[G(t, e, n)] = i, {
        ...t,
        modules: u
      }
    }

    function P(t, e, n, o) {
      const i = o === r.Dark ? 4 : 3,
        u = [...t.modules];
      return u[G(t, e, n)] = i, {
        ...t,
        modules: u
      }
    }

    function V(t, e, n) {
      const o = e >= 0 ? -3 : -4,
        i = e >= 0 ? 4 : 3,
        u = n >= 0 ? 4 : 3;
      let c = t;
      for(let t = n >= 0 ? -3 : -4; t <= u; t++)
        for(let u = o; u <= i; u++) {
          let o;
          o = 4 === Math.abs(u) || 4 === Math.abs(t) ? r.Light : 3 === Math.abs(u) || 3 === Math.abs(t) ? r.Dark : 2 === Math.abs(u) || 2 === Math.abs(t) ? r.Light : r.Dark, c = K(c, e + u, n + t, o)
        }
      return c
    }

    function W(t, e, n) {
      let o = t;
      for(let t = -2; t <= 2; t++)
        for(let i = -2; i <= 2; i++) o = K(o, e + i, n + t, 2 === Math.abs(i) || 2 === Math.abs(t) || 0 === i && 0 === t ? r.Dark : r.Light);
      return o
    }

    function X(t, e) {
      const n = [...t.modules];
      for(let r = 0; r < t.width; r++)
        for(let o = 0; o < t.width; o++) {
          const i = n[r * t.width + o];
          if(3 === i || 4 === i) {
            const u = Z(e, o, r);
            n[r * t.width + o] = F(i, u)
          }
        }
      let o = {
        ...t,
        modules: n
      };
      return o = function (t, e) {
        let n = t;
        for(let o = 0; o < 15; o++) {
          const i = 1 == (e >> 14 - o & 1) ? r.Dark : r.Light;
          n = o < 6 ? K(n, o, 8, i) : o < 8 ? K(n, o + 1, 8, i) : K(n, 8, 8 === o ? 7 : 14 - o, i), n = o < 7 ? K(n, 8, t.width - 1 - o, i) : K(n, t.width - 15 + o, 8, i)
        }
        return n
      }(o, function (t, e) {
        const n = (1 ^ t) << 3 | e;
        let r = n << 10;
        for(let t = 0; t < 5; t++) r & 1 << 14 - t && (r ^= 1335 << 4 - t);
        return 21522 ^ (n << 10 | r)
      }(t.ecLevel, e)), t.version >= 7 && (o = function (t, e) {
        let n = t;
        for(let o = 0; o < 18; o++) {
          const i = 1 == (e >> 17 - o & 1) ? r.Dark : r.Light,
            u = 5 - Math.floor(o / 3),
            c = t.width - 9 - o % 3,
            s = t.width - 9 - o % 3,
            l = 5 - Math.floor(o / 3);
          n = K(n, u, c, i), n = K(n, s, l, i)
        }
        return n
      }(o, function (t) {
        return [0, 0, 0, 0, 0, 0, 31892, 34236, 39577, 42195, 48118, 51042, 55367, 58893, 63784, 68472, 70749, 76311, 79154, 84390, 87683, 92361, 96236, 102084, 102881, 110507, 110734, 117786, 119615, 126325, 127568, 133589, 136944, 141498, 145311, 150283, 152622, 158308, 161089, 167017][t - 1] || 0
      }(t.version))), o
    }

    function Y(t) {
      let e = 0;
      for(let n = 0; n < t.width; n++) {
        let r = null,
          o = 0;
        for(let i = 0; i < t.width; i++) {
          const u = T(t.modules[n * t.width + i]);
          u === r ? o++ : (o >= 5 && (e += o - 2), r = u, o = 1)
        }
        o >= 5 && (e += o - 2)
      }
      for(let n = 0; n < t.width; n++) {
        let r = null,
          o = 0;
        for(let i = 0; i < t.width; i++) {
          const u = T(t.modules[i * t.width + n]);
          u === r ? o++ : (o >= 5 && (e += o - 2), r = u, o = 1)
        }
        o >= 5 && (e += o - 2)
      }
      for(let n = 0; n < t.width - 1; n++)
        for(let r = 0; r < t.width - 1; r++) {
          const o = T(t.modules[n * t.width + r]),
            i = T(t.modules[n * t.width + r + 1]),
            u = T(t.modules[(n + 1) * t.width + r]),
            c = T(t.modules[(n + 1) * t.width + r + 1]);
          o === i && i === u && u === c && (e += 3)
        }
      return e += Math.floor(t.width * t.width * .5), e
    }

    function Z(t, e, n) {
      switch(t) {
      case 0:
        return (e + n) % 2 == 0;
      case 1:
        return n % 2 == 0;
      case 2:
        return e % 3 == 0;
      case 3:
        return (e + n) % 3 == 0;
      case 4:
        return (Math.floor(n / 2) + Math.floor(e / 3)) % 2 == 0;
      case 5:
        return e * n % 2 + e * n % 3 == 0;
      case 6:
        return (e * n % 2 + e * n % 3) % 2 == 0;
      case 7:
        return ((e + n) % 2 + e * n % 3) % 2 == 0;
      default:
        return !1
      }
    }
    const _ = [null, null, [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
      ],
      tt = function (t) {
        const {
          data: e,
          ec: n = o.M
        } = t, i = function (t, e) {
          for(const n of [9, 26, 40]) {
            const r = p(w(d(t), n)),
              o = b(r, n);
            if(o <= l(n, e, v)) {
              let n = A(O(o, e));
              return n = U(n, t, r), n = N(n, e), n
            }
          }
          throw new Error("Data too long")
        }("string" == typeof e ? (new TextEncoder).encode(e) : e, n), u = function (t) {
          return t.version
        }(i), [c, a] = function (t, e, n) {
          const [r, o, i] = l(e, n, C), u = r * o, c = [];
          for(let e = 0; e < u; e += r) c.push(t.slice(e, e + r));
          if(i > 0)
            for(let e = u; e < t.length; e += i) c.push(t.slice(e, e + i));
          const s = l(e, n, Q),
            a = c.map((t => Array.from(function (t, e) {
              const n = t.length,
                r = I[e],
                o = new Uint8Array(e + n);
              o.set(t);
              for(let t = 0; t < n; t++) {
                const e = o[t];
                if(0 === e) continue;
                const n = E[e];
                for(let e = 0; e < r.length; e++) o[t + 1 + e] ^= z[(r[e] + n) % 255]
              }
              return o.slice(n)
            }(t, s))));
          return [new Uint8Array(R(c.map((t => Array.from(t))))), new Uint8Array(R(a))]
        }(function (t) {
          return new Uint8Array(t.data)
        }(i), u, n);
        let f = function (t, e) {
          const n = s(t);
          return {
            version: t,
            ecLevel: e,
            width: n,
            modules: new Array(n * n).fill(0)
          }
        }(u, n);
        f = function (t) {
          let e = t;
          e = V(e, 3, 3), e = V(e, -4, 3), e = V(e, 3, -4);
          for(let n = 8; n < t.width - 8; n++) {
            const t = n % 2 == 0 ? r.Dark : r.Light;
            e = K(e, n, 6, t), e = K(e, 6, n, t)
          }
          e = K(e, 8, t.width - 8, r.Dark);
          const n = function (t) {
              return _[t] ?? []
            }(t.version),
            o = n.length - 1;
          for(let t = 0; t < n.length; t++) {
            const r = n[t];
            for(let i = 0; i < n.length; i++) {
              const u = n[i];
              0 === i && 0 === t || i === o && 0 === t || 0 === i && t === o || (e = W(e, u, r))
            }
          }
          for(let t = 0; t <= 8; t++) 0 === J(e, t, 8) && (e = K(e, t, 8, r.Light)), 0 === J(e, 8, t) && (e = K(e, 8, t, r.Light));
          for(let n = 0; n < 7; n++) 0 === J(e, 8, t.width - 1 - n) && (e = K(e, 8, t.width - 1 - n, r.Light));
          for(let n = 0; n < 8; n++) 0 === J(e, t.width - 8 + n, 8) && (e = K(e, t.width - 8 + n, 8, r.Light));
          if(t.version >= 7)
            for(let n = 0; n < 6; n++)
              for(let o = 0; o < 3; o++) e = K(e, n, t.width - 11 + o, r.Light), e = K(e, t.width - 11 + o, n, r.Light);
          return e
        }(f), f = function (t, e, n) {
          const o = new Uint8Array(e.length + n.length);
          o.set(e), o.set(n, e.length);
          let i = t,
            u = 0,
            c = !0,
            s = t.width - 1;
          for(; s > 0;) {
            6 === s && s--;
            for(let e = 0; e < t.width; e++) {
              const n = c ? t.width - 1 - e : e;
              for(const t of [0, -1]) {
                const e = s + t;
                0 === J(i, e, n) && (i = P(i, e, n, 1 == (u < 8 * o.length ? o[Math.floor(u / 8)] >> 7 - u % 8 & 1 : 0) ? r.Dark : r.Light), u++)
              }
            }
            c = !c, s -= 2
          }
          return i
        }(f, c, a), f = function (t) {
          let e = 0,
            n = 1 / 0;
          for(let r = 0; r < 8; r++) {
            const o = Y(X(t, r));
            o < n && (n = o, e = r)
          }
          return X(t, e)
        }(f);
        const h = s(u),
          g = function (t) {
            return t.modules.map(j)
          }(f),
          m = [];
        for(let t = 0; t < h; t++) {
          const e = [];
          for(let n = 0; n < h; n++) e.push(g[t * h + n] === r.Dark);
          m.push(e)
        }
        return {
          matrix: m,
          width: h,
          version: u,
          ec: n
        }
      }({
        data: t,
        ec: o.L
      }),
      et = tt.width * e + pad * 2;
    let nt = "";
    for(let t = 0; t < tt.width; t++)
      for(let n = 0; n < tt.width; n++) tt.matrix[t][n] && (nt += `M${n*e+pad} ${t*e+pad}h${e}v${e}h-${e}z`);
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${et}" height="${et}" viewBox="0 0 ${et} ${et}"><rect width="100%" height="100%" fill="#fff"/><path d="${nt}" fill="#000"/><image href="${dev.logo}" x="42%" y="42%" width="16%" height="16%" preserveAspectRatio="xMidYMid meet"/></svg>`)
  }

  function cropi(aspectRatio = 1, quality = 4, imageSource) {
    return new Promise(async (resolve) => {
      try {
        const imageSrc = imageSource || await getImage(5);
        if(!imageSrc) return resolve(null);

        // Overlay de fondo oscuro a pantalla completa
        const overlay = $('<div data-css="w:100% h:100% ds:flex ps:fixed t:0 l:0 zi:9000 bg:rgba(0,0,0,0.8)">', "body").shadow();
        const closeOverlay = () => overlay.remove();

        // Contenedor con el aspect ratio objetivo (área de recorte)
        const container = $('<div data-css="m:auto ov:hidden ps:relative">', overlay).css({
          aspectRatio: aspectRatio,
          width: `min(90vw, calc(90vh * ${aspectRatio}))`,
          maxWidth: "98vw",
          maxHeight: "98vh",
          border: "solid 1px #0088CC",
          touchAction: "none"
        });

        // Cuadrícula de fondo (guías visuales 3x3)
        $('<div data-css="ps:absolute t:0 l:0 w:100% h:100% pe:none zi:2">', container).css({
          backgroundImage: "linear-gradient(to right, rgba(255,255,255,.6) 1px, transparent 1px)," +
            "linear-gradient(to bottom, rgba(255,255,255,.6) 1px, transparent 1px)",
          backgroundSize: "33.2% 33.2%"
        });

        // Imagen que se va a recortar
        $('<img data-css="ps:absolute t:0 l:0">', container)
          .attr("src", imageSrc)
          .css({
            transformOrigin: "0 0",
            touchAction: "none",
            willChange: "transform",
            userSelect: "none",
            cursor: "grab"
          })
          .on("error", () => {
            closeOverlay();
            resolve(null);
          })
          .on("contextmenu", function (e) {
            e.preventDefault()
          })
          .on("load", function () {
            try {
              const containerRect = container[0].getBoundingClientRect();
              const containerWidth = containerRect.width;
              const containerHeight = containerRect.height;
              const naturalWidth = this.naturalWidth;
              const naturalHeight = this.naturalHeight;
              const imageAspectRatio = naturalWidth / naturalHeight;
              const $image = $(this);

              // Dimensiones iniciales: la imagen "cubre" todo el contenedor
              let imageWidth, imageHeight;
              if(containerWidth / containerHeight > imageAspectRatio) {
                imageWidth = containerWidth;
                imageHeight = containerWidth / imageAspectRatio;
              } else {
                imageHeight = containerHeight;
                imageWidth = containerHeight * imageAspectRatio;
              }

              let offsetX = (containerWidth - imageWidth) / 2;
              let offsetY = (containerHeight - imageHeight) / 2;

              // Asegura que la imagen no se salga del contenedor (salvo que sea menor)
              const clampPosition = () => {
                offsetX = imageWidth <= containerWidth ?
                  (containerWidth - imageWidth) / 2 :
                  Math.min(0, Math.max(containerWidth - imageWidth, offsetX));
                offsetY = imageHeight <= containerHeight ?
                  (containerHeight - imageHeight) / 2 :
                  Math.min(0, Math.max(containerHeight - imageHeight, offsetY));
              };

              const applyTransform = () => $image.css({
                width: imageWidth + "px",
                height: imageHeight + "px",
                transform: `translate(${offsetX}px, ${offsetY}px)`
              });

              applyTransform();

              // Estado de los punteros activos (para pinch-zoom y arrastre)
              const activePointers = new Map();

              let initialPinchDistance = 0;
              let initialPinchImageWidth = 0;
              let initialPinchImageHeight = 0;
              let initialPinchOffsetX = 0;
              let initialPinchOffsetY = 0;

              let dragStartX = 0;
              let dragStartY = 0;
              let dragStartOffsetX = 0;
              let dragStartOffsetY = 0;

              let pointerDownX = 0;
              let pointerDownY = 0;
              let totalPointerMovement = 0;

              let isDragging = false;

              const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
              const midpoint = (a, b) => ({
                x: (a.x + b.x) / 2,
                y: (a.y + b.y) / 2
              });

              $image.on("pointerdown", (event) => {
                event.preventDefault();
                try {
                  $image[0].setPointerCapture?.(event.pointerId);
                } catch (_) {}

                activePointers.set(event.pointerId, {
                  x: event.clientX,
                  y: event.clientY
                });

                if(activePointers.size === 1) {
                  // Comienza un arrastre de un solo dedo
                  isDragging = true;
                  dragStartX = event.clientX;
                  dragStartY = event.clientY;
                  dragStartOffsetX = offsetX;
                  dragStartOffsetY = offsetY;
                  totalPointerMovement = 0;
                  pointerDownX = event.clientX;
                  pointerDownY = event.clientY;
                  $image.css("cursor", "grabbing");
                } else if(activePointers.size === 2) {
                  // Comienza un pinch-zoom
                  isDragging = false;
                  const [p1, p2] = [...activePointers.values()];
                  initialPinchDistance = distance(p1, p2);
                  initialPinchImageWidth = imageWidth;
                  initialPinchImageHeight = imageHeight;
                  initialPinchOffsetX = offsetX;
                  initialPinchOffsetY = offsetY;
                }
              });

              $image.on("pointermove", (event) => {
                event.preventDefault();
                if(!activePointers.has(event.pointerId)) return;

                activePointers.set(event.pointerId, {
                  x: event.clientX,
                  y: event.clientY
                });

                if(activePointers.size === 1 && isDragging) {
                  // Arrastre simple
                  const deltaX = event.clientX - dragStartX;
                  const deltaY = event.clientY - dragStartY;
                  totalPointerMovement =
                    Math.abs(event.clientX - pointerDownX) +
                    Math.abs(event.clientY - pointerDownY);
                  offsetX = dragStartOffsetX + deltaX;
                  offsetY = dragStartOffsetY + deltaY;
                  clampPosition();
                  applyTransform();
                } else if(activePointers.size === 2 && initialPinchDistance > 0) {
                  // Pinch-zoom con dos dedos
                  totalPointerMovement = 999;
                  const [p1, p2] = [...activePointers.values()];
                  const scale = distance(p1, p2) / initialPinchDistance;

                  let newWidth = initialPinchImageWidth * scale;
                  let newHeight = newWidth / imageAspectRatio;

                  // No permitir zoom-out por debajo del tamaño del contenedor
                  const minScale = Math.max(containerWidth / newWidth, containerHeight / newHeight, 1);
                  newWidth *= minScale;
                  newHeight *= minScale;

                  const currentContainerRect = container[0].getBoundingClientRect();
                  const center = midpoint(p1, p2);
                  const pivotRatioX =
                    (center.x - currentContainerRect.left - initialPinchOffsetX) / initialPinchImageWidth;
                  const pivotRatioY =
                    (center.y - currentContainerRect.top - initialPinchOffsetY) / initialPinchImageHeight;

                  offsetX = center.x - currentContainerRect.left - pivotRatioX * newWidth;
                  offsetY = center.y - currentContainerRect.top - pivotRatioY * newHeight;
                  imageWidth = newWidth;
                  imageHeight = newHeight;
                  clampPosition();
                  applyTransform();
                }
              });

              const handlePointerEnd = (event) => {
                activePointers.delete(event.pointerId);
                try {
                  $image[0].releasePointerCapture?.(event.pointerId);
                } catch (_) {}

                if(activePointers.size === 0) {
                  isDragging = false;
                  $image.css("cursor", "grab");
                } else if(activePointers.size === 1) {
                  // Queda un dedo: seguimos arrastrando desde su posición
                  const [remaining] = [...activePointers.values()];
                  isDragging = true;
                  dragStartX = remaining.x;
                  dragStartY = remaining.y;
                  dragStartOffsetX = offsetX;
                  dragStartOffsetY = offsetY;
                  initialPinchDistance = 0;
                }
              };

              $image.on("pointerup", handlePointerEnd);
              $image.on("pointercancel", handlePointerEnd);

              // Zoom con la rueda del mouse
              $image.on("wheel", (event) => {
                event.preventDefault();
                const currentContainerRect = container[0].getBoundingClientRect();
                const zoomFactor = event.deltaY < 0 ? 1.1 : 0.9;
                const cursorX = event.clientX - currentContainerRect.left;
                const cursorY = event.clientY - currentContainerRect.top;
                const pivotRatioX = (cursorX - offsetX) / imageWidth;
                const pivotRatioY = (cursorY - offsetY) / imageHeight;

                let newWidth = imageWidth * zoomFactor;
                let newHeight = newWidth / imageAspectRatio;

                const minScale = Math.max(containerWidth / newWidth, containerHeight / newHeight, 1);
                if(minScale > 1) {
                  newWidth *= minScale;
                  newHeight *= minScale;
                }

                offsetX = cursorX - pivotRatioX * newWidth;
                offsetY = cursorY - pivotRatioY * newHeight;
                imageWidth = newWidth;
                imageHeight = newHeight;
                clampPosition();
                applyTransform();
              }, {
                passive: false
              });

              // Tap/click para confirmar el recorte (solo si no fue un arrastre)
              $image.on("click", async (event) => {
                if(totalPointerMovement > 8) return;

                try {
                  const imageRect = this.getBoundingClientRect();
                  const currentContainerRect = container[0].getBoundingClientRect();
                  const imageLeftInContainer = imageRect.left - currentContainerRect.left;
                  const imageTopInContainer = imageRect.top - currentContainerRect.top;
                  const scaleX = naturalWidth / imageRect.width;
                  const scaleY = naturalHeight / imageRect.height;
                  const pixelRatio = window.devicePixelRatio || 1;

                  // Renderiza el área visible del contenedor en un canvas
                  const canvas = document.createElement("canvas");
                  canvas.width = currentContainerRect.width * pixelRatio;
                  canvas.height = currentContainerRect.height * pixelRatio;
                  const ctx = canvas.getContext("2d");
                  ctx.scale(pixelRatio, pixelRatio);

                  ctx.drawImage(
                    this,
                    -imageLeftInContainer * scaleX,
                    -imageTopInContainer * scaleY,
                    currentContainerRect.width * scaleX,
                    currentContainerRect.height * scaleY,
                    0,
                    0,
                    currentContainerRect.width,
                    currentContainerRect.height
                  );

                  container.remove()
                  overlay.html('<label data-css="m:auto cl:#fff fw:900">Procesando...</label>')
                  await _yield()
                  closeOverlay();
                  resolve(await spin(resize(canvas.toDataURL("image/webp", 1), quality)));
                } catch (_) {
                  closeOverlay();
                  resolve(null);
                }
              });
            } catch (_) {
              closeOverlay();
              resolve(null);
            }
          });
      } catch (_) {
        resolve(null);
      }
    });
  }

  function webp(elm) {
    async function generate(element) {
      const scale = 5;
      const rect = element.getBoundingClientRect();
      const width = Math.ceil(rect.width);
      const height = Math.ceil(rect.height);
      if(!width || !height) throw new Error('Elemento sin dimensiones');

      const clone = element.cloneNode(true);
      await inlineStyles(element, clone);

      clone.style.margin = 0
      const xhtml = htmlToXhtml(clone.outerHTML);

      const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <foreignObject x="0" y="0" width="${width}" height="${height}">
    <div xmlns="http://www.w3.org/1999/xhtml"
         style="width:${width}px;height:${height}px;overflow:hidden;background:transparent">
      ${xhtml}
    </div>
  </foreignObject>
</svg>`;

      const img = await loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));

      const canvas = document.createElement('canvas');
      canvas.width = width * scale;
      canvas.height = height * scale;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const dataURL = canvas.toDataURL('image/webp', 1);
      if(!dataURL || dataURL === 'data:,') {
        throw new Error('htmlWebp: toDataURL falló (canvas tainted o formato no soportado)');
      }

      return dataURL
    }

    const _imgCache = new Map()

    async function toDataURL(url) {
      if(!url) return url
      if(url.startsWith('data:')) return url
      if(_imgCache.has(url)) return _imgCache.get(url)

      const p = (async () => {
        const res = await fetch(url, {
          mode: 'cors',
          credentials: 'omit'
        })
        if(!res.ok) throw new Error('fetch ' + res.status)
        const blob = await res.blob()
        return await new Promise((resolve, reject) => {
          const fr = new FileReader()
          fr.onload = () => resolve(fr.result)
          fr.onerror = () => reject(fr.error)
          fr.readAsDataURL(blob)
        })
      })()

      _imgCache.set(url, p)
      try {
        const dataUrl = await p
        _imgCache.set(url, dataUrl)
        return dataUrl
      } catch (e) {
        _imgCache.delete(url)
        throw e
      }
    }

    function extractUrls(cssValue) {
      const urls = []
      const re = /url\((['"]?)(.*?)\1\)/g
      let m
      while((m = re.exec(cssValue))) urls.push(m[2])
      return urls
    }

    async function inlineCssUrls(cssValue) {
      if(!cssValue || cssValue.indexOf('url(') === -1) return cssValue
      const urls = extractUrls(cssValue)
      if(!urls.length) return cssValue
      let out = cssValue
      for(const u of urls) {
        if(u.startsWith('data:')) continue
        try {
          const dataUrl = await toDataURL(u)
          out = out.split(`url(${u})`).join(`url("${dataUrl}")`)
          out = out.split(`url('${u}')`).join(`url("${dataUrl}")`)
          out = out.split(`url("${u}")`).join(`url("${dataUrl}")`)
        } catch (_) {
          /* deja la URL original si falla */
        }
      }
      return out
    }

    async function inlineImages(root) {
      const imgs = root.querySelectorAll('img[src], source[srcset]')
      for(const img of imgs) {
        if(img.tagName === 'IMG') {
          const src = img.getAttribute('src')
          if(src && !src.startsWith('data:')) {
            try {
              img.setAttribute('src', await toDataURL(src))
            } catch (_) {}
          }
          const srcset = img.getAttribute('srcset')
          if(srcset) {
            // srcset externo no se puede incrustar fácilmente; lo eliminamos
            // para que el navegador use solo el src (ya incrustado).
            img.removeAttribute('srcset')
          }
        } else if(img.tagName === 'SOURCE') {
          const srcset = img.getAttribute('srcset')
          if(srcset && /^https?:|^\/\//.test(srcset.trim())) {
            img.removeAttribute('srcset')
          }
        }
      }
    }

    async function inlineStyles(src, tgt) {
      const SKIP = new Set(['content', 'counter-increment', 'counter-reset', 'quotes']);
      const srcAll = [src, ...src.querySelectorAll('*')];
      const tgtAll = [tgt, ...tgt.querySelectorAll('*')];
      for(let i = 0; i < srcAll.length; i++) {
        const cs = getComputedStyle(srcAll[i]);
        let s = '';
        for(let j = 0; j < cs.length; j++) {
          const p = cs[j];
          if(SKIP.has(p)) continue;
          let v = cs.getPropertyValue(p);
          if(v && v.indexOf('url(') !== -1) {
            try {
              v = await inlineCssUrls(v);
            } catch (_) {}
          }
          s += p + ':' + v + ';';
        }
        tgtAll[i].setAttribute('style', s);
      }
      await inlineImages(tgt);
    }

    function htmlToXhtml(html) {
      const doc = new DOMParser().parseFromString(
        '<div id="__root__">' + html + '</div>', 'text/html'
      );
      const root = doc.getElementById('__root__');
      const ser = new XMLSerializer();
      let out = '';
      for(const n of root.childNodes) out += ser.serializeToString(n);
      return out;
    }

    function loadImage(src) {
      return new Promise((res, rej) => {
        const img = new Image();
        img.onload = () => res(img);
        img.onerror = () => rej(new Error('No se pudo cargar el SVG como imagen'));
        img.src = src;
      });
    }
    return spin(generate(elm[0] || elm))
  }

  function tyc(t = [], callback) {
    const tyc = $('<div data-css="ta:left cl:#000 ds:flex bg:#0009 w:100% h:100% ps:fixed t:0 l:0 zi:900">', "body").shadow()
    const tdu = $(`<div data-css="shadow:md ovy:auto p:1rem br:0.5rem m:auto bg:#fff w:90% mxw:18rem"><h3 data-css="mb:1rem">Términos de uso</h3></div>`, tyc).shadow()
    t.forEach(c => $('<p data-css="mb:1rem line:1 fs:0.8rem"></p>', tdu).text(c))
    $('<p data-css="fs:0.7rem fw:900 line:1">Estos términos pueden cambiar en cualquier momento sin previo aviso</p>', tdu)
    $('<a data-css="ds:inline-block mt:1rem p:0.3rem fs:0.8rem br:0.4rem cl:#fff fw:700 shadow:sm bg:#0088CC">Acepto</a>', tdu).click(() => {
      tyc.remove()
      callback && callback()
    })
  }

  function jsform(title, json, fn, data = {}) {
    const accept = ["tel", "text", "number"]
    const overlay = $(`<div data-css="ta:left w:100% h:100% bg:#0007 ps:fixed t:0 l:0 zi:600 ds:flex"></div>`, "body").shadow()
    const form = $(`<div data-reveal data-css="m:auto w:14rem mxh:90% ovy:auto bg:#dcdcdc cl:#000 p:1rem gap:0.5rem jc:center br:0.5rem shadow:sm"><p data-css="fw:900 fs:1.5rem ta:center">${title||'jsForm'}</p></div>`, overlay).shadow()
    for(const i in json) {
      const name = i.toLowerCase()
      const value = json[i]
      if(!accept.includes(value))
        throw "invalid jsform value " + value;
      !data[name] && (data[name] = null)
      $(`<label data-css="ps:relative t:0.5rem bg:#dcdcdc ta:center ds:inline-block mnw:50% br:0_0_0.5rem_0 fw:600 p:0.3rem">${i}</label>`, form)
      $(`<input data-css="w:100% bs:none fs:1.1rem p:0.7rem pb:0.4rem br:0.4rem cl:#0088CC shadow:inset" value="${data[name]||''}" type="${value}">`, form).on("input", function () {
        data[name] = this.value
      })
    }
    $('<button data-css="fw:900 w:100% fs:1.2rem mt:1rem p:0.3rem shadow:sm bg:#07d cl:#fff br:0.5rem bs:none">Continuar</button>', form).click(function (e) {
      e.preventDefault()
      overlay.remove()
      fn(data)
    })
  }

  /* ###### */
  (async function (RADIO, src) {
    async function recorte(src, size) {
      const canvas = $(`<canvas width="${size}" height="${size}">`)[0]
      const ctx = canvas.getContext("2d")
      const r = size * RADIO
      if(typeof ctx.roundRect === "function") {
        ctx.beginPath()
        ctx.roundRect(0, 0, size, size, r)
        ctx.clip()
      }
      ctx.fillStyle = "#0003"
      ctx.fillRect(0, 0, size, size)
      ctx.drawImage(src, 0, 0, size, size)
      return {
        src: canvas.toDataURL("image/webp"),
        sizes: `${size}x${size}`,
        type: 'image/webp'
      }
    }
    Object.assign(new Image(), {
      async onload() {
        !$('[rel="icon"]')[0] && $('<link rel="icon">', 'head').attr('href', (await recorte(this, 128)).src);
        !$('[rel="manifest"]')[0] && script.dataset.pwa != null && $('<link rel="manifest">', 'head').attr('href', 'data:application/json;base64,' + btoa(JSON.stringify({
          start_url: "",
          name: script.dataset.pwa || document.title || location.hostname,
          display: "minimal-ui", //standalone
          icons: [await recorte(this, 192), await recorte(this, 512)],
          theme_color: "#191919",
          background_color: "#121212"
        }))) && $(window).on('beforeinstallprompt', function (evt) {
          evt.preventDefault()
          const btn = $('<div data-reveal data-css="ps:fixed t:0 l:0 bg:green m:0.5rem cl:#fff br:0.5rem ds:flex shadow:sm p:0.2rem"><i-con>app</i-con>Install</div>', "body").click(function () {
            this.remove()
            evt.prompt()
          })
          setTimeout(() => btn.remove(), 5000)
        })
      },
      onerror() {
        console.error(`image set for data-ico is not accesible:\n${src}`)
        this.src = logo
      },
      src
    })
  })(0.22, script.dataset.ico || logo)

  new MutationObserver(async (mutations) => {
    for(const mutation of mutations) {
      for(const node of mutation.addedNodes) {
        if(node.nodeType !== 1)
          continue;
        const $node = $(node);
        if('BODY' === node.tagName) {
          $node.css({
            '-ms-text-size-adjust': '100%',
            '-webkit-text-size-adjust': '100%',
          }).dcss('m:0 p:0 line:1.2 w:100% h:100% ov:auto ff:montserrat,-apple-system,BlinkMacSystemFont,sans-serif')
          spin(new Promise((resolve) => $(window).on('load', resolve)), true);
        }
        if('IMG' === node.tagName) {
          if($node.data("qr"))
            $node.src(qr($node.data("qr")))
          if($node.data("icon")) {
            const name = $node.data("icon")
            $node.src(name == "logo" ? logo : icon(name))
          }
        }
        if('SCRIPT' === node.tagName && node.type === 'text/readme') {
          let md = node.textContent
          if(node.src) {
            try {
              const get = await spin(fetch(node.src))
              if(get.ok) {
                md = await get.text()
              } else
                throw `# Error ${get.status}\nFailed fetch to **${node.src}**`
            } catch (error) {
              md = error?.message ?? error
            }
          }
          $(`<div data-read data-css="ww:break-word ${node.dataset.css||''}">${markdown(md)}</div>`).after(node).html()
          node.remove()
        }
        $node.data('css') != null && $node.dcss($node.data('css'))
        $node.data('reveal') != null && $node.reveal()
        $node.data('gale') != null && !async function (div) {
          await new Promise(r => setTimeout(r, 0))
          const all = div.dcss("sst:x_mandatory ps:relative animate:0ms t:0 l:0 ds:flex p:0 flexs:0 ov:hidden ovx:auto w:100% cl:#fff").children().length - 9
          const more = all > 0 && $('<div data-css="ps:absolute b:0 r:0 ds:flex items:center w:33.33% ratio:1 bg:#fff9 cl:#0f1419 zi:50"><span data-css="m:auto fs:1.3rem fw:900 ff:montserrat">+' + all, div)
          const w = div[0].getBoundingClientRect().width
          const btn = $('<div data-css="ps:fixed t:0 l:0 m:0.5rem bg:#e4002b cl:#fff p:0.3rem br:1rem pe:none zi:90000"><i-con>close</i-con></div>', 'body').shadow()
          div.click(function (e) {
            const isOpen = div.data('open')
            div.data('open', isOpen ? null : true).dcss(isOpen ? "flexw:nowrap bg:rgba(0,0,0,0.9) h:100% mxh:100% ps:fixed zi:9000 items:center" : `flexw:wrap bg:none h:auto ps:relative zi:1 items:start flexs:1 mxh:${w}px `).find('img').each(function (d) {
              $(d).dcss(isOpen ? "ssa:center sss:always flexs:0 w:100% h:100% fit:contain ratio:auto p:0.5rem" : "w:33.33% h:auto flexs:1 ratio:1 fit:cover p:0.1rem");
            })
            more && more.css('display', isOpen ? "none" : "flex")
            e.target?.src && isOpen && e.target.scrollIntoView()
            btn.css("display", isOpen ? "flex" : "none")
          }).shadow().click()
        }($node)
        $node.data('read') != null && ! function (c) {
          const p = $('<div data-css="h:0.2rem animate:100ms ps:fixed t:0 l:0 bg:#07d zi:1000 shadow:sm">', c).shadow()
          c.on('scroll', function () {
            p.css("width", this.scrollTop * 100 / (this.scrollHeight - this.offsetHeight) + "%")
          })
        }($node)
      }
    }
  }).observe(document, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['data-css', 'data-reveal', 'data-gale', 'data-qr', 'data-icon', 'data-read', 'data-open'],
  })

  $('<link rel="stylesheet">', 'head').href(`data:text/css;utf-8,@font-face{src: url(${host}font.woff2);font-family:'Montserrat';font-style:normal;font-display:swap;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD} ::-webkit-scrollbar{display:none}::-webkit-scrollbar-thumb{background-clip:content-box}`);
  !$('[name="viewport"]')[0] && $('<meta name="viewport" content="width=device-width, initial-scale=1.0 maximum-scale=1.0">', "head")
  $("html").dcss("ds:flex ov:hidden w:100% h:100%").css({
    overscrollBehavior: "contain",
    touchAction: "none",
    fontSize: "clamp(1.18rem, 4.1vw, 1.25rem)"
  })

  $(document).on("DOMContentLoaded", () => {
    customElements.define('i-con', class extends HTMLElement {
      async connectedCallback() {
        const name = this.textContent.trim();
        if(!svgs[name])
          return;
        Object.assign(this.style, {
          width: '1em',
          height: '1em',
          verticalAlign: '-0.15em',
          display: 'inline-block',
          backgroundColor: 'currentColor',
          maskImage: `url(${icon(name)})`,
          maskRepeat: 'no-repeat',
          maskSize: '1em 1em',
        })
      }
    })
  })

  Object.defineProperty(self, 'dev', {
    value: Object.assign(function (k) {
      return void 0
    }, {
      host,
      src: script.src,
      isMobile,
      urlParam: Object.fromEntries(new URLSearchParams(location.search.replace(/\/$/, ''))),
      logo,

      store,
      spin,
      confirma,
      tyc,
      jsform,
      $,
      toast,
      getFile,
      getImage,
      downloadFile,
      resize,
      newhtml,
      github,
      jwk: JWK,
      cropi,
      webp
    }),
    configurable: false,
    writable: false
  })
}
