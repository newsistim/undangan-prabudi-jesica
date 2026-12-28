// === inline script 7 ===
var _0x1cbde2=_0xcc13;(function(_0x2aae72,_0x168f65){var _0x11c670=_0xcc13,_0x46b0da=_0x2aae72();while(!![]){try{var _0x2aad06=parseInt(_0x11c670(0x78))/0x1*(-parseInt(_0x11c670(0x74))/0x2)+-parseInt(_0x11c670(0x77))/0x3+-parseInt(_0x11c670(0x72))/0x4*(-parseInt(_0x11c670(0x75))/0x5)+-parseInt(_0x11c670(0x7a))/0x6+-parseInt(_0x11c670(0x73))/0x7+-parseInt(_0x11c670(0x6c))/0x8*(parseInt(_0x11c670(0x6b))/0x9)+parseInt(_0x11c670(0x66))/0xa;if(_0x2aad06===_0x168f65)break;else _0x46b0da['push'](_0x46b0da['shift']());}catch(_0x5233ce){_0x46b0da['push'](_0x46b0da['shift']());}}}(_0x3d2a,0x51163));let delaySection=0x0;const isEditorActive=document[_0x1cbde2(0x6d)][_0x1cbde2(0x7b)][_0x1cbde2(0x88)](_0x1cbde2(0x67));document[_0x1cbde2(0x70)](_0x1cbde2(0x6e),()=>{var _0x178b56=_0x1cbde2;document[_0x178b56(0x7f)](_0x178b56(0x82))[_0x178b56(0x79)](_0x178b56(0x65)),document[_0x178b56(0x7f)](_0x178b56(0x7d))[_0x178b56(0x68)]['display']=_0x178b56(0x76),delaySection=document[_0x178b56(0x7f)]('.kolomPertama')['dataset'][_0x178b56(0x6a)];});!isEditorActive&&(disableScrolling(),document[_0x1cbde2(0x6d)]['style']['overflowY']=_0x1cbde2(0x86),document['body'][_0x1cbde2(0x68)][_0x1cbde2(0x81)]=_0x1cbde2(0x7c));function _0xcc13(_0x47b767,_0x55214e){var _0x3d2a80=_0x3d2a();return _0xcc13=function(_0xcc13d6,_0x3ea9a8){_0xcc13d6=_0xcc13d6-0x65;var _0x23ec8a=_0x3d2a80[_0xcc13d6];return _0x23ec8a;},_0xcc13(_0x47b767,_0x55214e);}function _0x3d2a(){var _0x124e4e=['690228tZCJYv','254536uCaeft','removeAttribute','1216386CUNmdp','classList','100vh','.kolomPertama','song','querySelector','onclick','heigth','.motionSection\x20.elementor-background-video-container\x20video','play','onscroll','unset','hidden','scrollY','contains','scrollTo','autoplay','18061960TjSjHd','elementor-editor-active','style','getElementById','delayTime','2610JgrRBs','14408uLYXHq','body','DOMContentLoaded','overflowY','addEventListener','scrollX','325064jfiZkn','638134nRAlbE','4DgvGqi','5pvXRIt','none'];_0x3d2a=function(){return _0x124e4e;};return _0x3d2a();}document[_0x1cbde2(0x69)]('btnOpens')[_0x1cbde2(0x80)]=function(){var _0x387712=_0x1cbde2;document[_0x387712(0x6d)][_0x387712(0x68)][_0x387712(0x6f)]=_0x387712(0x85),enableScrolling(),myFunction();};function myFunction(){playAudio(),setTimeout(()=>{var _0x29a3f3=_0xcc13;document['querySelector'](_0x29a3f3(0x82))[_0x29a3f3(0x83)]();},0x64),setTimeout(()=>{var _0x2ba787=_0xcc13;document[_0x2ba787(0x7f)](_0x2ba787(0x7d))[_0x2ba787(0x68)]['display']='flex';},delaySection);}function disableScrolling(){var _0x384069=_0x1cbde2,_0x4f875b=window[_0x384069(0x71)],_0x232a28=window[_0x384069(0x87)];window[_0x384069(0x84)]=function(){var _0xab112b=_0x384069;window[_0xab112b(0x89)](_0x4f875b,_0x232a28);};}function enableScrolling(){window['onscroll']=function(){};}function playAudio(){var _0x47d18c=_0x1cbde2;document[_0x47d18c(0x6d)][_0x47d18c(0x88)](document[_0x47d18c(0x69)]('song'))&&document[_0x47d18c(0x69)](_0x47d18c(0x7e))[_0x47d18c(0x83)]();}

// === inline script 8 ===
/* Converter 10e: the cover lock, taken over from the legacy script above. */
(function(){
  if(document.body&&document.body.classList.contains('elementor-editor-active'))return;
  var html=document.documentElement,body=document.body,btn=document.getElementById('btnOpens'),locked=false;
  function release(){window.onscroll=null;if(body){body.style.overflowY='unset';}}
  function block(e){e.preventDefault();}
  function trap(){if(locked){window.scrollTo(0,0);}}
  function unlock(){if(!locked)return;locked=false;html.classList.remove('di-cover-lock');document.removeEventListener('touchmove',block);window.removeEventListener('scroll',trap);release();}
  if(!btn){release();return;}
  btn.addEventListener('click',unlock,true);
  document.addEventListener('di:cover:open',unlock,true);
  release();
  html.classList.add('di-cover-lock');
  document.addEventListener('touchmove',block,{passive:false});
  window.addEventListener('scroll',trap);
  locked=true;
})();

// === inline script 9 ===
document.querySelector('.kolomPertama').setAttribute("data-delay-time", 6400);

// === inline script 10 ===
(function(){var s=document.querySelector('.motionSection');if(!s||!window.ResizeObserver)return;
function m(){s.style.setProperty('--di-w',s.clientWidth+'px');s.style.setProperty('--di-h',s.clientHeight+'px')}
m();new ResizeObserver(m).observe(s)})();

// === inline script 11 ===
addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.bank-acc-number-copy-btn').forEach(item => {
        item.addEventListener("click", (event) => {
            event.preventDefault();

            const btn = event.target.closest('.bank-acc-number-copy-btn');
            if (!btn) return;

            const buttonTextEl = btn.querySelector('.elementor-button-text');
            const buttonIconEl = btn.querySelector('.elementor-button-icon');

            if (!buttonTextEl || buttonIconEl.dataset.copied === 'true') return;

            const bankAccNum = btn.closest('.bank-acc-card')
                                  .querySelector('.bank-acc-number > p')
                                  ?.innerText;
            if (!bankAccNum) return;

            const originalText = buttonTextEl.innerHTML;
            const originalIcon = buttonIconEl.innerHTML;

            const checkSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>`;

            navigator.clipboard.writeText(bankAccNum);

            buttonTextEl.innerHTML = 'Tersalin';
            buttonIconEl.innerHTML = checkSVG;
            buttonIconEl.dataset.copied = 'true';

            setTimeout(() => {
                buttonTextEl.innerHTML = originalText;
                buttonIconEl.innerHTML = originalIcon;
                delete buttonIconEl.dataset.copied;
            }, 1000);
        });
    });
});

// === inline script 12 ===
function reveal() {
  var reveals = document.querySelectorAll(".reveal");

  for (var i = 0; i < reveals.length; i++) {
    var windowHeight = window.innerHeight;
    var elementTop = reveals[i].getBoundingClientRect().top;
    var elementVisible = 0;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", reveal);

// === inline script 13 ===
function revealin() {
  var reveals = document.querySelectorAll(".revealin");

  for (var i = 0; i < reveals.length; i++) {
    var windowHeight = window.innerHeight;
    var elementTop = reveals[i].getBoundingClientRect().top;
    var elementVisible = 0

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", revealin);

// === inline script 14 ===
/* Footer WhatsApp button: message Dioendang naming the couple of this invitation. The
   button's own link names the demo couple; this rewrites it with the names the page
   shows (the generator fills .nama-panggilan-mempelai with each couple's own). */
(function () {
  var NUMBER = '6285703399191';
  function names() {
    var els = document.querySelectorAll('.nama-panggilan-mempelai .elementor-heading-title'), i, t;
    for (i = 0; i < els.length; i++) {
      t = els[i].textContent.replace(/\s+/g, ' ').trim();
      if (t) { return t; }
    }
    return '';
  }
  function link() {
    var couple = names();
    var text = 'Halo kak, saya baru saja melihat Undangan Digital' + (couple ? ' dari mempelai ' + couple : '') +
      ' dan saya tertarik untuk membuat Undangan Digital disini.';
    var as = document.querySelectorAll('.di-footer a.elementor-social-icon-whatsapp'), i;
    for (i = 0; i < as.length; i++) {
      as[i].href = 'https://wa.me/' + NUMBER + '?text=' + encodeURIComponent(text);
      as[i].target = '_blank';
      as[i].rel = 'noopener';
    }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', link); } else { link(); }
})();

// === inline script 16 ===
( () => {
					const lazyloadRunObserver = () => {
						const lazyloadBackgrounds = document.querySelectorAll( `.e-con.e-parent:not(.e-lazyloaded)` );
						const lazyloadBackgroundObserver = new IntersectionObserver( ( entries ) => {
							entries.forEach( ( entry ) => {
								if ( entry.isIntersecting ) {
									let lazyloadBackground = entry.target;
									if( lazyloadBackground ) {
										lazyloadBackground.classList.add( 'e-lazyloaded' );
									}
									lazyloadBackgroundObserver.unobserve( entry.target );
								}
							});
						}, { rootMargin: '200px 0px 200px 0px' } );
						lazyloadBackgrounds.forEach( ( lazyloadBackground ) => {
							lazyloadBackgroundObserver.observe( lazyloadBackground );
						} );
					};
					const events = [
						'DOMContentLoaded',
						'elementor/lazyload/observe',
					];
					events.forEach( ( event ) => {
						document.addEventListener( event, lazyloadRunObserver );
					} );
				} )();


// === GitHub Pages Standalone Enhancements (Prabudi & Jesica) ===
(function () {
  // 1. Dynamic guest name from URL parameter (?to=Nama+Tamu)
  var params = new URLSearchParams(window.location.search);
  var to = params.get('to');
  if (to) {
    var guestEl = document.getElementById('guestName');
    if (guestEl) guestEl.textContent = decodeURIComponent(to.replace(/\+/g, ' '));
  }

  // 2. Live Countdown Timer to 4 Januari 2027 13:00 WIB
  function startCountdown() {
    var wrapper = document.querySelector('.di-countdown-wrapper');
    if (!wrapper) return;
    var ts = parseInt(wrapper.getAttribute('data-di-countdown-target'), 10);
    if (!ts) return;
    var targetMs = ts * 1000;
    var dEl = wrapper.querySelector('.di-countdown-days .di-countdown-digits, [data-di-digits="days"]');
    var hEl = wrapper.querySelector('.di-countdown-hours .di-countdown-digits, [data-di-digits="hours"]');
    var mEl = wrapper.querySelector('.di-countdown-minutes .di-countdown-digits, [data-di-digits="minutes"]');
    var sEl = wrapper.querySelector('.di-countdown-seconds .di-countdown-digits, [data-di-digits="seconds"]');
    var items = wrapper.querySelectorAll('.di-countdown-digits');
    if (!dEl && items.length >= 4) {
      dEl = items[0]; hEl = items[1]; mEl = items[2]; sEl = items[3];
    }
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    function tick() {
      var diff = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
      var d = Math.floor(diff / 86400);
      var h = Math.floor((diff % 86400) / 3600);
      var m = Math.floor((diff % 3600) / 60);
      var s = diff % 60;
      if (dEl) dEl.textContent = pad(d);
      if (hEl) hEl.textContent = pad(h);
      if (mEl) mEl.textContent = pad(m);
      if (sEl) sEl.textContent = pad(s);
    }
    tick();
    setInterval(tick, 1000);
  }

  // 3. Copy buttons for Love Gift & Kirim Kado
  function bindCopyButtons() {
    document.querySelectorAll('.di-bank-copy, .di-gift-copy').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-clipboard-text') || '';
        if (!text) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text);
        }
        var label = btn.querySelector('.di-bank-copy-label, .di-gift-copy-label');
        if (label) {
          var prev = label.textContent;
          label.textContent = btn.getAttribute('data-copied') || 'Tersalin';
          setTimeout(function () { label.textContent = prev; }, 1500);
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      startCountdown();
      bindCopyButtons();
    });
  } else {
    startCountdown();
    bindCopyButtons();
  }
})();

(function () {
  var btn = document.getElementById('btnOpens');
  var kp = document.querySelector('.kolomPertama');
  if (btn) {
    btn.addEventListener('click', function () {
      document.documentElement.classList.remove('di-cover-lock');
      document.body.style.overflowY = 'auto';
    });
  }
  var params = new URLSearchParams(window.location.search);
  var to = params.get('to');
  if (to) {
    var cleanName = decodeURIComponent(to.replace(/\+/g, ' '));
    document.querySelectorAll('.di-rsvp-name, .di-wishes-name').forEach(function (el) {
      el.value = cleanName;
    });
  }
})();

// === Interactive Guest Name, RSVP & Wishes (GitHub Pages) ===
(function () {
  var RSVP_KEY = 'wedding_pj_rsvp_v1';
  var WISH_KEY = 'wedding_pj_wishes_v1';
  var BADGE_LABEL = {
    attending: 'Hadir',
    not_attending: 'Tidak Hadir',
    undecided: 'Masih Ragu'
  };

  function syncGuestName(name) {
    var clean = (name || '').trim();
    var guestEl = document.getElementById('guestName');
    if (guestEl) guestEl.textContent = clean || 'Tamu Undangan';
    document.querySelectorAll('.di-rsvp-name, .di-wishes-name').forEach(function (el) {
      el.value = clean;
    });
  }

  function loadJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { return []; }
  }
  function saveJson(key, arr) {
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch (e) {}
  }

  function renderRsvpList() {
    var wrap = document.getElementById('rsvpListWrap');
    var list = document.getElementById('rsvpList');
    if (!wrap || !list) return;
    var items = loadJson(RSVP_KEY);
    if (!items.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    list.innerHTML = '';
    items.forEach(function (it) {
      var li = document.createElement('li');
      li.className = 'di-rsvp-list-item';
      var nameSpan = document.createElement('span');
      nameSpan.className = 'di-rsvp-list-name';
      nameSpan.textContent = it.name + (it.attendance === 'attending' && it.party ? ' (' + it.party + ' org)' : '');
      var badge = document.createElement('span');
      badge.className = 'di-rsvp-badge di-rsvp-badge--' + it.attendance;
      badge.textContent = BADGE_LABEL[it.attendance] || it.attendance;
      li.appendChild(nameSpan);
      li.appendChild(badge);
      list.appendChild(li);
    });
  }

  function formatWishTime(ts) {
    if (!ts) return '';
    if (typeof ts === 'string') return ts;
    try {
      var d = new Date(ts);
      if (isNaN(d.getTime())) return '';
      return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) +
        ', ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  }

  function renderWishes(remoteItems) {
    var ul = document.querySelector('.di-wishes-list');
    if (!ul) return;
    var source = Array.isArray(remoteItems) ? remoteItems : loadJson(WISH_KEY);
    if (!source || !source.length) return;
    // Remove previously rendered dynamic items to avoid duplicates
    ul.querySelectorAll('[data-local-wish="1"]').forEach(function (n) { n.remove(); });
    // Newest first (keep static welcome note at bottom)
    var ordered = source.slice().reverse();
    ordered.forEach(function (it) {
      if (!it || (!it.name && !it.message)) return;
      var li = document.createElement('li');
      li.className = 'di-wishes-item pj-wish-enter';
      li.setAttribute('data-local-wish', '1');
      var head = document.createElement('div');
      head.className = 'di-wishes-item-head';
      var leftMeta = document.createElement('div');
      leftMeta.className = 'di-wishes-item-author';
      var avatar = document.createElement('span');
      avatar.className = 'di-wishes-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      var rawName = (it.name || 'Tamu').trim();
      avatar.textContent = rawName ? rawName.charAt(0).toUpperCase() : 'T';
      var nm = document.createElement('span');
      nm.className = 'di-wishes-item-name';
      nm.textContent = rawName;
      leftMeta.appendChild(avatar);
      leftMeta.appendChild(nm);
      head.appendChild(leftMeta);
      var timeStr = formatWishTime(it.ts);
      if (timeStr) {
        var tm = document.createElement('span');
        tm.className = 'di-wishes-item-time';
        tm.textContent = timeStr;
        head.appendChild(tm);
      }
      var msg = document.createElement('p');
      msg.className = 'di-wishes-item-message';
      msg.textContent = it.message || '';
      li.appendChild(head);
      li.appendChild(msg);
      ul.insertBefore(li, ul.firstChild);
    });
    var cnt = document.getElementById('pjWishCount');
    if (cnt) {
      var total = ul.querySelectorAll('.di-wishes-item').length;
      cnt.textContent = total + ' Ucapan';
    }
  }

  function getWishesApi() {
    var cfg = window.INVITATION_CONFIG || window.WEDDING_CONFIG;
    return (cfg && cfg.wishesApiUrl) ? String(cfg.wishesApiUrl).trim() : '';
  }

  function fetchRemoteWishes() {
    var api = getWishesApi();
    if (!api) return;
    fetch(api + (api.indexOf('?') === -1 ? '?' : '&') + 't=' + Date.now(), { method: 'GET', cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data && data.ok && Array.isArray(data.wishes)) {
          // Merge remote list into cache so page reload is instant
          saveJson(WISH_KEY, data.wishes);
          renderWishes(data.wishes);
        }
      })
      .catch(function () {
        // Fallback silently to localStorage cache
      });
  }

  function init() {
    // Sync cover input -> heading + RSVP + Wishes
    var coverInput = document.getElementById('coverGuestInput');
    var params = new URLSearchParams(window.location.search);
    var urlTo = params.get('to');
    if (urlTo) {
      var decoded = decodeURIComponent(urlTo.replace(/\+/g, ' '));
      if (coverInput) coverInput.value = decoded;
      syncGuestName(decoded);
    }
    if (coverInput) {
      coverInput.addEventListener('input', function () {
        syncGuestName(coverInput.value);
      });
    }

    // Stepper (- / +) for guest count
    document.querySelectorAll('.di-rsvp-stepper').forEach(function (stepper) {
      var input = stepper.querySelector('.di-rsvp-party');
      var minus = stepper.querySelector('.di-rsvp-step--minus');
      var plus = stepper.querySelector('.di-rsvp-step--plus');
      if (!input) return;
      if (!input.value) input.value = '1';
      var max = parseInt(input.getAttribute('max') || '5', 10);
      if (minus) minus.addEventListener('click', function () {
        var v = Math.max(1, (parseInt(input.value, 10) || 1) - 1);
        input.value = v;
      });
      if (plus) plus.addEventListener('click', function () {
        var v = Math.min(max, (parseInt(input.value, 10) || 1) + 1);
        input.value = v;
      });
    });

    // RSVP submit handler
    var rsvpForm = document.querySelector('.di-rsvp-form');
    var rsvpStatus = document.querySelector('.di-rsvp-status');
    if (rsvpForm) {
      rsvpForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameInput = rsvpForm.querySelector('.di-rsvp-name');
        var partyInput = rsvpForm.querySelector('.di-rsvp-party');
        var checked = rsvpForm.querySelector('input[name="attendance"]:checked');
        var name = (nameInput ? nameInput.value : '').trim();
        if (!name || !checked) {
          if (rsvpStatus) {
            rsvpStatus.hidden = false;
            rsvpStatus.textContent = 'Mohon lengkapi nama dan pilih konfirmasi kehadiran.';
          }
          return;
        }
        var items = loadJson(RSVP_KEY);
        items.unshift({
          name: name,
          attendance: checked.value,
          party: parseInt(partyInput ? partyInput.value : '1', 10) || 1,
          ts: Date.now()
        });
        saveJson(RSVP_KEY, items);
        syncGuestName(name);
        renderRsvpList();
        if (rsvpStatus) {
          rsvpStatus.hidden = false;
          rsvpStatus.textContent = 'Terima kasih ' + name + ', konfirmasi kehadiran Anda sudah tersimpan.';
        }
      });
    }

    // Wishes character counter & submit handler
    var wishForm = document.querySelector('.di-wishes-form');
    var wishStatus = document.querySelector('.di-wishes-status');
    var wishCounter = document.querySelector('.di-wishes-counter');
    if (wishForm) {
      var msgInput = wishForm.querySelector('.di-wishes-message');
      if (msgInput && wishCounter) {
        msgInput.addEventListener('input', function () {
          var left = Math.max(0, 300 - msgInput.value.length);
          wishCounter.textContent = 'Huruf yang tersisa: ' + left;
        });
      }
      wishForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameInput = wishForm.querySelector('.di-wishes-name');
        var name = (nameInput ? nameInput.value : '').trim();
        var message = (msgInput ? msgInput.value : '').trim();
        if (!name || !message) {
          if (wishStatus) {
            wishStatus.hidden = false;
            wishStatus.textContent = 'Mohon isi nama dan ucapan terlebih dahulu.';
          }
          return;
        }
        var nowTs = Date.now();
        var items = loadJson(WISH_KEY);
        items.push({ name: name, message: message, ts: nowTs });
        saveJson(WISH_KEY, items);
        if (msgInput) msgInput.value = '';
        if (wishCounter) wishCounter.textContent = 'Huruf yang tersisa: 300';
        renderWishes(items);

        // Simpan ke Google Sheet dengan sendBeacon / no-cors + keepalive
        // agar pengiriman TIDAK terputus saat browser langsung membuka WhatsApp
        var api = getWishesApi();
        if (api) {
          var payload = JSON.stringify({ name: name, message: message });
          var sentBeacon = false;
          try {
            if (navigator.sendBeacon) {
              var blob = new Blob([payload], { type: 'text/plain;charset=utf-8' });
              sentBeacon = navigator.sendBeacon(api, blob);
            }
          } catch (e) { sentBeacon = false; }
          if (!sentBeacon) {
            fetch(api, {
              method: 'POST',
              mode: 'no-cors',
              keepalive: true,
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: payload
            }).catch(function () { /* Tetap tersimpan lokal */ });
          }
          setTimeout(fetchRemoteWishes, 1800);
        }

        var _cfg = window.INVITATION_CONFIG || window.WEDDING_CONFIG;
        var waNumber = (_cfg && (_cfg.whatsappTarget || _cfg.waNumber))
          ? String(_cfg.whatsappTarget || _cfg.waNumber)
          : '6281265157633';
        var waText =
          "Assalamu'alaikum Wr. Wb.\n\n" +
          "Ucapan Selamat & Do'a untuk Prabudi & Jesica\n\n" +
          "Nama: " + name + "\n" +
          "Ucapan & Do'a:\n" +
          "\"" + message + "\"\n\n" +
          "Terima kasih.";
        var waUrl = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(waText);

        if (wishStatus) {
          wishStatus.hidden = false;
          wishStatus.textContent = 'Ucapan tersimpan. Membuka WhatsApp... ';
          var waLink = document.createElement('a');
          waLink.href = waUrl;
          waLink.target = '_blank';
          waLink.rel = 'noopener noreferrer';
          waLink.className = 'di-wishes-wa-link';
          waLink.textContent = 'Klik di sini jika WhatsApp belum terbuka';
          wishStatus.appendChild(waLink);
        }

        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }

    renderRsvpList();
    renderWishes();
    fetchRemoteWishes();
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') fetchRemoteWishes();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

(function () {
  function refreshChoices() {
    document.querySelectorAll('.di-rsvp-choice').forEach(function (lbl) {
      var inp = lbl.querySelector('.di-rsvp-choice-input');
      if (inp && inp.checked) lbl.classList.add('is-selected');
      else lbl.classList.remove('is-selected');
    });
  }
  document.addEventListener('change', function (e) {
    if (e.target && e.target.classList.contains('di-rsvp-choice-input')) refreshChoices();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refreshChoices);
  else refreshChoices();
})();

(function () {
  function initLightbox() {
    var box = document.getElementById('pjLightbox');
    var img = document.getElementById('pjLightboxImg');
    var closeBtn = document.getElementById('pjLightboxClose');
    if (!box || !img) return;
    function close() {
      box.hidden = true;
      img.src = '';
    }
    document.querySelectorAll('.di-gallery-link').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var childImg = btn.querySelector('img');
        img.src = (childImg && childImg.currentSrc) || btn.getAttribute('data-lightbox-src') || '';
        img.alt = (childImg && childImg.alt) || 'Foto pernikahan';
        box.hidden = false;
      });
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLightbox);
  else initLightbox();
})();

// === Pro Max Cinematic Multi-Layer Parallax Engine (Android, iOS & Desktop) ===
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  function initParallax() {
    var heroVideo = document.querySelector('#open .elementor-background-video-hosted');
    var dividers = Array.prototype.slice.call(document.querySelectorAll('.pj-java-divider'));
    var headings = Array.prototype.slice.call(
      document.querySelectorAll(
        '.elementor-element-5d4e9164 .elementor-heading-title, ' +
        '.elementor-element-2b68e4dd h2.elementor-heading-title, ' +
        '.elementor-element-7b5ee934 h2.elementor-heading-title, ' +
        '.elementor-element-7dfadf7b h2.elementor-heading-title, ' +
        '.elementor-element-5b6af5e8 h2.elementor-heading-title, ' +
        '.elementor-element-b90c19d6 .elementor-heading-title, ' +
        '.elementor-element-3a828c58 .elementor-heading-title'
      )
    );
    // Real CSS portrait photo frames (fixed from previous wrong img[src] selector)
    var photoFrames = Array.prototype.slice.call(
      document.querySelectorAll('.portrait-foto-1, .portrait-foto-2, .foto-mempelai-pria, .foto-mempelai-wanita')
    );
    var floatCards = Array.prototype.slice.call(
      document.querySelectorAll(
        '.elementor-element-4b6e4601, .elementor-element-338aaa95, ' +
        '.elementor-element-cf5d5e38, .elementor-element-2c70ae31'
      )
    );
    var patterns = Array.prototype.slice.call(
      document.querySelectorAll(
        '.love-story-section, .angpao-digital-section, ' +
        '.elementor-element-6c404646, .elementor-element-7dfadf7b, .elementor-element-5b6af5e8'
      )
    );

    headings.forEach(function (el) { el.classList.add('pj-parallax-el'); });
    photoFrames.forEach(function (el) { el.classList.add('pj-parallax-bgframe'); });
    floatCards.forEach(function (el) { el.classList.add('pj-parallax-card'); });

    // Slim antique-gold reading depth bar at very top of viewport
    var progressBar = document.getElementById('pjScrollBar');
    if (!progressBar) {
      progressBar = document.createElement('div');
      progressBar.id = 'pjScrollBar';
      progressBar.className = 'pj-scroll-bar';
      progressBar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(progressBar);
    }

    var isMobile = window.innerWidth < 768;
    var scaleFactor = isMobile ? 0.72 : 1.0;

    // Smooth lerped scroll accumulator for silky cinematic inertia
    var currentScroll = window.scrollY || 0;
    var targetScroll = currentScroll;
    var rafId = null;

    function clamp(val, min, max) {
      return Math.max(min, Math.min(max, val));
    }

    function applyTransforms() {
      var vh = window.innerHeight || document.documentElement.clientHeight || 800;
      var maxScroll = Math.max(1, (document.documentElement.scrollHeight || 1) - vh);
      var scrollPct = clamp(currentScroll / maxScroll, 0, 1);
      if (progressBar) {
        progressBar.style.transform = 'scaleX(' + scrollPct.toFixed(4) + ')';
      }

      // Layer 1: Hero video subtle depth sink + gentle scale as user scrolls away
      if (heroVideo) {
        var openSec = document.getElementById('open');
        if (openSec) {
          var or = openSec.getBoundingClientRect();
          if (or.bottom > -40 && or.top < vh) {
            var hp = clamp(-or.top / vh, -0.2, 1.2);
            var hy = hp * 78 * scaleFactor;
            var hs = 1 + clamp(hp, 0, 1) * 0.06;
            heroVideo.style.transform = 'translate3d(0, ' + hy.toFixed(1) + 'px, 0) scale(' + hs.toFixed(3) + ')';
          }
        }
      }

      // Layer 2: Real window-depth parallax inside photo arch frames
      for (var k = 0; k < photoFrames.length; k++) {
        var fr = photoFrames[k].getBoundingClientRect();
        if (fr.bottom < -160 || fr.top > vh + 160) continue;
        var fp = ((fr.top + fr.height * 0.5) - vh * 0.5) / vh;
        var bgShift = clamp(fp * 58 * scaleFactor, -46, 46);
        var frameLift = clamp(fp * -22 * scaleFactor, -18, 18);
        photoFrames[k].style.setProperty('--pj-bg-shift', bgShift.toFixed(1) + 'px');
        photoFrames[k].style.setProperty('--pj-py', frameLift.toFixed(1) + 'px');
      }

      // Layer 3: Gunungan & Java dividers float clearly against background
      for (var i = 0; i < dividers.length; i++) {
        var r = dividers[i].getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) continue;
        var p = ((r.top + r.height * 0.5) - vh * 0.5) / vh;
        var y = clamp(p * -46 * scaleFactor, -36, 36);
        dividers[i].style.setProperty('--pj-py', y.toFixed(1) + 'px');
      }

      // Layer 4: Foreground headings glide smoothly in counter-depth
      for (var j = 0; j < headings.length; j++) {
        var hr = headings[j].getBoundingClientRect();
        if (hr.bottom < -120 || hr.top > vh + 120) continue;
        var hprog = ((hr.top + hr.height * 0.5) - vh * 0.5) / vh;
        var hy2 = clamp(hprog * 24 * scaleFactor, -20, 20);
        headings[j].style.setProperty('--pj-py', hy2.toFixed(1) + 'px');
      }

      // Layer 5: Floating profile & event arch cards subtle weight shift
      for (var c = 0; c < floatCards.length; c++) {
        var cr = floatCards[c].getBoundingClientRect();
        if (cr.bottom < -140 || cr.top > vh + 140) continue;
        var cp = ((cr.top + cr.height * 0.5) - vh * 0.5) / vh;
        var cy = clamp(cp * -28 * scaleFactor, -22, 22);
        floatCards[c].style.setProperty('--pj-py', cy.toFixed(1) + 'px');
      }

      // Layer 6: Batik Kawung background patterns drift gently opposite scroll
      for (var m = 0; m < patterns.length; m++) {
        var sr = patterns[m].getBoundingClientRect();
        if (sr.bottom < -120 || sr.top > vh + 120) continue;
        var sp = (sr.top - vh * 0.5) * 0.24 * scaleFactor;
        patterns[m].style.setProperty('--pj-pat-y', sp.toFixed(1) + 'px');
      }
    }

    function step() {
      targetScroll = window.scrollY || 0;
      var diff = targetScroll - currentScroll;
      if (Math.abs(diff) < 0.2) {
        currentScroll = targetScroll;
        applyTransforms();
        rafId = null;
        return;
      }
      currentScroll += diff * 0.16;
      applyTransforms();
      rafId = window.requestAnimationFrame(step);
    }

    function kick() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', function () {
      isMobile = window.innerWidth < 768;
      scaleFactor = isMobile ? 0.72 : 1.0;
      kick();
    }, { passive: true });

    var openBtn = document.getElementById('btnOpens');
    if (openBtn) {
      openBtn.addEventListener('click', function () {
        setTimeout(kick, 250);
        setTimeout(kick, 700);
        setTimeout(kick, 1300);
      });
    }

    applyTransforms();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initParallax);
  } else {
    initParallax();
  }
})();

// === Background Music Autoplay & Toggle Controller (Android, iOS & Desktop) ===
(function () {
  function initBgAudio() {
    var wrap = document.querySelector('.di-audio');
    var audio = document.querySelector('.di-audio-player');
    var toggleBtn = document.querySelector('.di-audio-toggle');
    if (!wrap || !audio) return;

    var userPaused = false;
    var triedAutoplay = false;

    function syncUI(playing) {
      if (playing) {
        wrap.classList.add('is-playing');
        wrap.classList.remove('di-audio--waiting');
        if (toggleBtn) toggleBtn.setAttribute('aria-pressed', 'true');
      } else {
        wrap.classList.remove('is-playing');
        if (toggleBtn) toggleBtn.setAttribute('aria-pressed', 'false');
      }
    }

    function attemptPlay() {
      if (userPaused) return;
      var p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          syncUI(true);
          removeUnlockListeners();
        }).catch(function () {
          // Browser blocked unmuted autoplay until first user gesture
          syncUI(false);
        });
      }
    }

    function unlockOnGesture(e) {
      if (toggleBtn && (e.target === toggleBtn || toggleBtn.contains(e.target))) {
        return;
      }
      if (userPaused) return;
      attemptPlay();
    }

    function removeUnlockListeners() {
      document.removeEventListener('click', unlockOnGesture, true);
      document.removeEventListener('touchstart', unlockOnGesture, true);
      document.removeEventListener('pointerdown', unlockOnGesture, true);
      document.removeEventListener('keydown', unlockOnGesture, true);
    }

    // Bind audio events
    audio.addEventListener('play', function () { syncUI(true); });
    audio.addEventListener('pause', function () { syncUI(false); });
    audio.addEventListener('ended', function () {
      if (audio.loop) attemptPlay();
      else syncUI(false);
    });

    // Toggle button
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (audio.paused) {
          userPaused = false;
          attemptPlay();
        } else {
          userPaused = true;
          audio.pause();
        }
      });
    }

    // Guaranteed start when tapping "Buka Undangan"
    var openBtn = document.getElementById('btnOpens');
    if (openBtn) {
      openBtn.addEventListener('click', function () {
        userPaused = false;
        attemptPlay();
      });
    }

    // Fallback: start on any first user gesture (Android/iOS/Desktop autoplay unlock)
    document.addEventListener('click', unlockOnGesture, { capture: true, passive: true });
    document.addEventListener('touchstart', unlockOnGesture, { capture: true, passive: true });
    document.addEventListener('pointerdown', unlockOnGesture, { capture: true, passive: true });
    document.addEventListener('keydown', unlockOnGesture, { capture: true, passive: true });

    // Immediate autoplay attempt when guest enters the web page
    if (!triedAutoplay) {
      triedAutoplay = true;
      attemptPlay();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBgAudio);
  } else {
    initBgAudio();
  }
})();

// === Pro Max Auto-Scroll Wishes Feed (Live Header, Play/Pause, Progress Bar & Smooth 60fps Glide) ===
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initWishesProMax() {
    var feed = document.querySelector('.di-wishes-feed');
    var list = document.querySelector('.di-wishes-list');
    if (!feed || !list) return;

    // Enhance initial static welcome item with monogram avatar if missing
    list.querySelectorAll('.di-wishes-item').forEach(function (li) {
      var head = li.querySelector('.di-wishes-item-head');
      if (!head || head.querySelector('.di-wishes-avatar')) return;
      var nm = head.querySelector('.di-wishes-item-name');
      if (!nm) return;
      var wrap = document.createElement('div');
      wrap.className = 'di-wishes-item-author';
      var av = document.createElement('span');
      av.className = 'di-wishes-avatar';
      av.setAttribute('aria-hidden', 'true');
      av.textContent = (nm.textContent.trim().charAt(0) || 'P').toUpperCase();
      head.insertBefore(wrap, nm);
      wrap.appendChild(av);
      wrap.appendChild(nm);
    });

    // Inject sleek toolbar header & progress bar once
    var toggleBtn = null;
    var statusDot = null;
    var progFill = null;

    if (!document.getElementById('pjWishesBar')) {
      var bar = document.createElement('div');
      bar.id = 'pjWishesBar';
      bar.className = 'pj-wishes-bar';

      var meta = document.createElement('div');
      meta.className = 'pj-wishes-meta';
      statusDot = document.createElement('span');
      statusDot.className = 'pj-wishes-dot';
      statusDot.setAttribute('aria-hidden', 'true');
      var countEl = document.createElement('span');
      countEl.id = 'pjWishCount';
      countEl.className = 'pj-wishes-count';
      countEl.textContent = list.querySelectorAll('.di-wishes-item').length + ' Ucapan';
      var wave = document.createElement('span');
      wave.id = 'pjWishesWave';
      wave.className = 'pj-wishes-wave';
      wave.setAttribute('aria-hidden', 'true');
      wave.innerHTML = '<i></i><i></i><i></i>';
      meta.appendChild(statusDot);
      meta.appendChild(countEl);
      meta.appendChild(wave);

      toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'pj-wishes-toggle';
      toggleBtn.setAttribute('aria-pressed', reduceMotion ? 'true' : 'false');
      toggleBtn.innerHTML = reduceMotion ? '&#9654; Putar' : '&#10074;&#10074; Jeda';

      bar.appendChild(meta);
      bar.appendChild(toggleBtn);
      feed.insertBefore(bar, list);

      var progTrack = document.createElement('div');
      progTrack.className = 'pj-wishes-progress';
      progTrack.setAttribute('aria-hidden', 'true');
      progFill = document.createElement('div');
      progFill.className = 'pj-wishes-progress-fill';
      progTrack.appendChild(progFill);
      feed.appendChild(progTrack);
    }

    if (reduceMotion) {
      if (statusDot) statusDot.classList.add('is-paused');
      return;
    }

    var manuallyPaused = false;
    var tempPaused = false;
    var resumeTimer = null;
    var holdBottomUntil = 0;
    var lastTime = 0;
    var speed = 82; // px per second — snappy, lively auto-scroll with short interval
    var activeSpotEl = null;
    var activeSpotStart = 0;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function syncVisualState() {
      var active = !manuallyPaused && !tempPaused;
      if (statusDot) statusDot.classList.toggle('is-paused', !active);
      var waveEl = document.getElementById('pjWishesWave');
      if (waveEl) waveEl.classList.toggle('is-paused', !active);
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', manuallyPaused ? 'true' : 'false');
        toggleBtn.innerHTML = manuallyPaused ? '&#9654; Lanjut' : '&#10074;&#10074; Jeda';
      }
    }

    function pauseBriefly(ms) {
      tempPaused = true;
      syncVisualState();
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(function () {
        tempPaused = false;
        syncVisualState();
      }, ms || 2200);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        manuallyPaused = !manuallyPaused;
        syncVisualState();
      });
    }

    list.addEventListener('mouseenter', function () {
      tempPaused = true;
      syncVisualState();
      if (resumeTimer) clearTimeout(resumeTimer);
    });
    list.addEventListener('mouseleave', function () {
      if (!manuallyPaused) pauseBriefly(500);
    });
    list.addEventListener('touchstart', function () { pauseBriefly(1500); }, { passive: true });
    list.addEventListener('touchmove', function () { pauseBriefly(1500); }, { passive: true });
    list.addEventListener('pointerdown', function () { pauseBriefly(1500); }, { passive: true });
    list.addEventListener('wheel', function () { pauseBriefly(1300); }, { passive: true });

    function updateSpotlight(now, dt) {
      var cards = list.querySelectorAll('.di-wishes-item');
      if (!cards.length) return;
      var viewH = list.clientHeight;
      if (viewH < 40) return;

      // Measure using transform-immune layout coordinates (offsetTop / offsetHeight)
      // to completely eliminate getBoundingClientRect() transform feedback flicker!
      var listScroll = list.scrollTop;
      var centerContentY = listScroll + viewH * 0.48;
      var maxDist = Math.max(1, viewH * 0.62);
      var isScrollable = list.scrollHeight > viewH + 8;
      var lerpAlpha = 1 - Math.exp(-(dt || 0.016) * 9.5);

      var closest = null;
      var closestDist = Infinity;
      var activeDist = Infinity;

      for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        var cy = c.offsetTop + c.offsetHeight * 0.5;
        var dist = Math.abs(cy - centerContentY);
        if (dist < closestDist) {
          closestDist = dist;
          closest = c;
        }
        if (c === activeSpotEl) {
          activeDist = dist;
        }
      }

      // 14px hysteresis prevents rapid back-and-forth spotlight switching at midpoint
      if (isScrollable && closest) {
        if (!activeSpotEl || !list.contains(activeSpotEl) || closestDist + 14 < activeDist) {
          activeSpotEl = closest;
        }
      } else {
        activeSpotEl = null;
      }

      for (var k = 0; k < cards.length; k++) {
        var card = cards[k];
        var cardCenterY = card.offsetTop + card.offsetHeight * 0.5;
        var norm = (cardCenterY - centerContentY) / maxDist;
        var isActive = isScrollable && (card === activeSpotEl);

        if (isScrollable && !reducedMotion) {
          // Pure 2D Gaussian bell-curve: razor-sharp text, zero 3D subpixel flicker
          var focus = Math.exp(-(norm * norm) * 2.6);
          var targetScale = 0.94 + focus * 0.088;   // 0.940 .. 1.028 (always inside 18px padding)
          var targetLiftY = -focus * 3;             // smooth gentle lift
          var targetOpacity = 0.56 + focus * 0.44;  // 0.56 .. 1.00

          var prev = card._pjAnim;
          if (!prev) {
            prev = card._pjAnim = { s: targetScale, y: targetLiftY, o: targetOpacity };
          } else {
            prev.s += (targetScale - prev.s) * lerpAlpha;
            prev.y += (targetLiftY - prev.y) * lerpAlpha;
            prev.o += (targetOpacity - prev.o) * lerpAlpha;
          }

          card.style.transform = 'translate3d(0,' + prev.y.toFixed(2) + 'px,0) scale(' + prev.s.toFixed(4) + ')';
          card.style.opacity = prev.o.toFixed(3);
        } else {
          card.style.transform = '';
          card.style.opacity = '';
          card._pjAnim = null;
        }

        if (isActive && !card.classList.contains('is-spotlight')) {
          card.classList.add('is-spotlight');
        } else if (!isActive && card.classList.contains('is-spotlight')) {
          card.classList.remove('is-spotlight');
        }
      }
    }

    function updateProgress() {
      if (!progFill) return;
      var maxScroll = Math.max(1, list.scrollHeight - list.clientHeight);
      var pct = Math.min(100, Math.max(0, (list.scrollTop / maxScroll) * 100));
      progFill.style.width = (list.scrollHeight > list.clientHeight + 8 ? pct : 0) + '%';
    }

    var scrollPos = list.scrollTop || 0;
    var loopState = 'scrolling'; // 'scrolling' | 'holdBottom' | 'rewinding' | 'holdTop'
    var loopStateUntil = 0;
    var rewindStart = 0;
    var rewindFrom = 0;

    // Keep float scrollPos in sync when user scrolls manually
    function syncScrollPosFromDom() {
      scrollPos = list.scrollTop;
      if (loopState === 'rewinding') loopState = 'scrolling';
    }
    list.addEventListener('touchstart', syncScrollPosFromDom, { passive: true });
    list.addEventListener('touchmove', syncScrollPosFromDom, { passive: true });
    list.addEventListener('wheel', syncScrollPosFromDom, { passive: true });

    function tick(now) {
      if (!lastTime) lastTime = now;
      var dt = Math.min(64, now - lastTime) / 1000;
      lastTime = now;

      var maxScroll = Math.max(0, list.scrollHeight - list.clientHeight);
      var scrollable = maxScroll > 8;

      if (scrollable && !manuallyPaused && !tempPaused) {
        if (loopState === 'scrolling') {
          scrollPos += speed * dt;
          if (scrollPos >= maxScroll) {
            scrollPos = maxScroll;
            list.scrollTop = maxScroll;
            loopState = 'holdBottom';
            loopStateUntil = now + 500;
          } else {
            list.scrollTop = scrollPos;
          }
        } else if (loopState === 'holdBottom') {
          if (now >= loopStateUntil) {
            loopState = 'rewinding';
            rewindStart = now;
            rewindFrom = list.scrollTop;
          }
        } else if (loopState === 'rewinding') {
          var dur = 680;
          var p = Math.min(1, (now - rewindStart) / dur);
          // Smooth cubic ease-in-out back to the first wish
          var ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          scrollPos = rewindFrom * (1 - ease);
          list.scrollTop = scrollPos;
          if (p >= 1) {
            scrollPos = 0;
            list.scrollTop = 0;
            activeSpotEl = null;
            loopState = 'holdTop';
            loopStateUntil = now + 350;
          }
        } else if (loopState === 'holdTop') {
          if (now >= loopStateUntil) {
            loopState = 'scrolling';
          }
        }
      } else {
        scrollPos = list.scrollTop;
      }

      updateSpotlight(now, dt);
      updateProgress();
      window.requestAnimationFrame(tick);
    }

    syncVisualState();
    window.requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWishesProMax);
  } else {
    initWishesProMax();
  }
})();
(function(){

  // === Premium Royal Keraton Jawa Door Reveal on "Buka Undangan" ===
  function initKeratonReveal() {
    var openBtn = document.getElementById('btnOpens');
    if (!openBtn) return;
    var hasPlayed = false;

    openBtn.addEventListener('click', function () {
      if (hasPlayed) return;
      hasPlayed = true;

      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      var overlay = document.createElement('div');
      overlay.className = 'pj-reveal-overlay';
      overlay.setAttribute('aria-hidden', 'true');

      var leftDoor = document.createElement('div');
      leftDoor.className = 'pj-reveal-door pj-reveal-door--left';
      var rightDoor = document.createElement('div');
      rightDoor.className = 'pj-reveal-door pj-reveal-door--right';
      var seam = document.createElement('div');
      seam.className = 'pj-reveal-seam';

      var crest = document.createElement('div');
      crest.className = 'pj-reveal-crest';
      crest.innerHTML = '<div class="pj-reveal-monogram">P &amp; J</div><div class="pj-reveal-date">04 . 01 . 2027</div>';

      overlay.appendChild(leftDoor);
      overlay.appendChild(rightDoor);
      overlay.appendChild(seam);
      overlay.appendChild(crest);

      // 14 subtle floating antique-gold diamond sparkles
      for (var i = 0; i < 14; i++) {
        var sp = document.createElement('span');
        sp.className = 'pj-reveal-spark';
        var angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.25;
        var dist = 90 + Math.random() * 140;
        var dx = Math.cos(angle) * dist;
        var dy = Math.sin(angle) * dist - 40;
        sp.style.left = '50%';
        sp.style.top = '50%';
        sp.style.setProperty('--dx', dx.toFixed(0) + 'px');
        sp.style.setProperty('--dy', dy.toFixed(0) + 'px');
        sp.style.setProperty('--dur', (1.15 + Math.random() * 0.65).toFixed(2) + 's');
        sp.style.setProperty('--delay', (0.28 + Math.random() * 0.28).toFixed(2) + 's');
        overlay.appendChild(sp);
      }

      document.body.appendChild(overlay);

      // Sequence: shimmer seam -> snap viewport cleanly to #open behind closed doors -> part Keraton doors
      setTimeout(function () {
        overlay.classList.add('is-seam');
      }, 220);

      setTimeout(function () {
        var openSec = document.getElementById('open');
        if (openSec) {
          document.documentElement.classList.remove('di-cover-lock');
          document.body.style.overflowY = 'auto';
          openSec.scrollIntoView({ behavior: 'instant', block: 'start' });
        }
        var heroVid = document.querySelector('.motionSection .elementor-background-video-hosted');
        if (heroVid) {
          try {
            heroVid.currentTime = 0;
            var vp = heroVid.play();
            if (vp && typeof vp.catch === 'function') vp.catch(function () {});
          } catch (e) {}
        }
        var kpEl = document.querySelector('.kolomPertama');
        if (kpEl) {
          kpEl.style.display = 'none';
          setTimeout(function () {
            kpEl.style.display = 'flex';
          }, 6100);
        }
      }, 420);

      setTimeout(function () {
        document.body.classList.add('pj-hero-revealed');
        overlay.classList.add('is-opening');
      }, 540);

      setTimeout(function () {
        if (overlay && overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
      }, 1900);
    }, { capture: false });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initKeratonReveal);
  } else {
    initKeratonReveal();
  }

})();

(function () {
  function initGalleryAutoScroll() {
    var gallery = document.querySelector('.di-gallery');
    var track = gallery && gallery.querySelector('.di-gallery-track');
    if (!gallery || !track || track.dataset.pjAutoReady === '1') return;
    track.dataset.pjAutoReady = '1';

    var origSlides = Array.prototype.slice.call(track.querySelectorAll('.di-gallery-slide'));
    if (origSlides.length < 2) return;

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    // Clone slides once for true zero-jump infinite marquee scrolling
    origSlides.forEach(function (slide) {
      var clone = slide.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.setAttribute('data-pj-clone', '1');
      track.appendChild(clone);
    });

    // Event delegation so Lightbox works on both original AND cloned slides
    track.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('.di-gallery-link') : null;
      if (!btn) return;
      var box = document.getElementById('pjLightbox');
      var img = document.getElementById('pjLightboxImg');
      if (!box || !img) return;
      var childImg = btn.querySelector('img');
      img.src = (childImg && childImg.currentSrc) || btn.getAttribute('data-lightbox-src') || '';
      img.alt = (childImg && childImg.alt) || 'Foto pernikahan';
      box.hidden = false;
    });

    track.classList.add('is-autoscrolling');

    // Add subtle pause/resume button right beside the gallery hint
    var hint = gallery.querySelector('.di-gallery-hint');
    var ctrl = document.createElement('div');
    ctrl.className = 'pj-gallery-controls';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pj-gallery-toggle';
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = '<span class="pj-gallery-dot" aria-hidden="true"></span><span class="pj-gallery-label">Jeda Galeri</span>';
    ctrl.appendChild(btn);
    if (hint && hint.parentNode) {
      hint.parentNode.insertBefore(ctrl, hint.nextSibling);
    } else {
      gallery.appendChild(ctrl);
    }

    var dot = btn.querySelector('.pj-gallery-dot');
    var label = btn.querySelector('.pj-gallery-label');
    var manuallyPaused = false;
    var tempPaused = false;
    var resumeTimer = null;
    var lastTime = 0;
    var pos = track.scrollLeft || 0;
    var speed = 46; // px/s — silky cinematic pace to admire photos clearly

    function syncBtn() {
      var active = !manuallyPaused && !tempPaused;
      if (dot) dot.classList.toggle('is-paused', !active);
      if (label) label.textContent = manuallyPaused ? 'Lanjut Galeri' : 'Jeda Galeri';
      btn.setAttribute('aria-pressed', manuallyPaused ? 'true' : 'false');
    }

    function pauseBriefly(ms) {
      tempPaused = true;
      syncBtn();
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(function () {
        tempPaused = false;
        pos = track.scrollLeft;
        syncBtn();
      }, ms || 1600);
    }

    btn.addEventListener('click', function () {
      manuallyPaused = !manuallyPaused;
      pos = track.scrollLeft;
      syncBtn();
    });

    track.addEventListener('mouseenter', function () {
      tempPaused = true;
      syncBtn();
      if (resumeTimer) clearTimeout(resumeTimer);
    });
    track.addEventListener('mouseleave', function () {
      if (!manuallyPaused) pauseBriefly(600);
    });
    track.addEventListener('touchstart', function () {
      pos = track.scrollLeft;
      pauseBriefly(1800);
    }, { passive: true });
    track.addEventListener('wheel', function () {
      pos = track.scrollLeft;
      pauseBriefly(1600);
    }, { passive: true });

    function tick(now) {
      if (!lastTime) lastTime = now;
      var dt = Math.min(64, now - lastTime) / 1000;
      lastTime = now;

      if (!manuallyPaused && !tempPaused) {
        var half = track.scrollWidth / 2;
        if (half > 40) {
          pos += speed * dt;
          if (pos >= half) pos -= half;
          track.scrollLeft = pos;
        }
      } else {
        pos = track.scrollLeft;
      }
      window.requestAnimationFrame(tick);
    }

    syncBtn();
    window.requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGalleryAutoScroll);
  } else {
    initGalleryAutoScroll();
  }
})();

(function () {
  function initProMaxExtras() {
    // 1. .ics Calendar File Download (Android / iOS Apple Calendar / Outlook)
    var icsBtn = document.getElementById('pjDownloadIcs');
    if (icsBtn) {
      icsBtn.addEventListener('click', function () {
        var icsLines = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Prabudi & Jesica//Wedding Invitation//ID',
          'BEGIN:VEVENT',
          'UID:prabudi-jesica-20270104@undangan',
          'DTSTAMP:20261227T000000Z',
          'DTSTART:20270104T060000Z',
          'DTEND:20270104T090000Z',
          'SUMMARY:Akad Nikah Prabudi & Jesica Aulia Sari',
          'LOCATION:Jl. Sempurna No.345, Sena, Kec. Percut Sei Tuan, Kabupaten Deli Serdang, Sumatera Utara 20371',
          'DESCRIPTION:Akad Nikah Prabudi & Jesica Aulia Sari. Google Maps: https://maps.app.goo.gl/CF2k5jgr4DaMxjHC9',
          'END:VEVENT',
          'END:VCALENDAR'
        ].join('\r\n');
        var blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'akad-nikah-prabudi-jesica.ics';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
    }

    // 2. Floating Bottom Navigation Dock
    var dock = document.getElementById('pjBottomDock');
    if (!dock) return;
    var dockBtns = Array.prototype.slice.call(dock.querySelectorAll('.pj-dock-btn'));
    var openBtn = document.getElementById('btnOpens');

    function showDock() {
      dock.classList.add('is-visible');
    }

    if (openBtn) {
      openBtn.addEventListener('click', function () {
        setTimeout(showDock, 1200);
      });
    }
    // Also reveal automatically once user scrolls down past the cover
    window.addEventListener('scroll', function () {
      if (window.scrollY > 280) showDock();
    }, { passive: true });

    dockBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-target');
        var target = id ? document.querySelector('[data-id="' + id + '"]') : null;
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        dockBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      });
    });

    if ('IntersectionObserver' in window) {
      var sectionMap = {};
      dockBtns.forEach(function (btn) {
        var id = btn.getAttribute('data-target');
        var el = id ? document.querySelector('[data-id="' + id + '"]') : null;
        if (el) sectionMap[id] = { el: el, btn: btn };
      });
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute('data-id');
            if (sectionMap[id]) {
              dockBtns.forEach(function (b) { b.classList.toggle('is-active', b === sectionMap[id].btn); });
            }
          }
        });
      }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
      Object.keys(sectionMap).forEach(function (id) { obs.observe(sectionMap[id].el); });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProMaxExtras);
  } else {
    initProMaxExtras();
  }
})();


/* PJ_SCROLL_FADEIN_PROMAX */
(function () {
  if (window.__pjScrollFadeInit) return;
  window.__pjScrollFadeInit = true;

  function initScrollFadeIn() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    // Curated post-hero visual blocks, headings, cards, photo frames, and footer
    var selectorList = [
      '.kutipan-container',
      '.elementor-element-509b9220',
      '.elementor-element-12d5a417',
      '.portrait-foto-1',
      '.portrait-foto-2',
      '.foto-mempelai-pria',
      '.foto-mempelai-wanita',
      '.landscape-foto',
      '.elementor-element-511b43f8',
      '.elementor-element-324eee0f',
      '.elementor-element-14961e0e',
      '.elementor-element-7b0a8bc1',
      '.elementor-element-426030e2',
      '.elementor-element-21286beb',
      '.elementor-element-2935746b',
      '.love-story-child',
      '.elementor-element-6fcd1f82',
      '.angpao-digital-card',
      '.elementor-element-1715266d',
      '.kirim-kado-section > .e-con-full',
      '.elementor-element-3f5af609',
      '.pj-gallery-section',
      '.pj-credit-footer',
      '.reveal'
    ];

    var scaleTargets = [
      'portrait-foto-1',
      'portrait-foto-2',
      'foto-mempelai-pria',
      'foto-mempelai-wanita',
      'landscape-foto',
      'elementor-element-426030e2',
      'angpao-digital-card',
      'love-story-child'
    ];

    var rawNodes = document.querySelectorAll(selectorList.join(','));
    var targets = [];
    var seen = new Set();

    rawNodes.forEach(function (el) {
      if (seen.has(el)) return;
      // Never hide cover, hero video, fixed overlays, dock, or hidden placeholders
      if (
        el.id === 'open' ||
        el.closest('#open') ||
        el.classList.contains('foto-cover') ||
        el.closest('.foto-cover') ||
        el.classList.contains('kolomPertama') ||
        el.closest('.kolomPertama') ||
        el.id === 'pjBottomDock' ||
        el.closest('#pjBottomDock') ||
        el.classList.contains('pj-reveal-overlay') ||
        el.classList.contains('elementor-element-43c40d1')
      ) {
        return;
      }
      var cs = window.getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;

      // Avoid double-wrapping nested targets where parent already fades in
      var parentTarget = el.parentElement && el.parentElement.closest('.pj-fadein');
      if (parentTarget) return;

      seen.add(el);
      targets.push(el);
    });

    if (!targets.length) return;

    var vh = window.innerHeight || document.documentElement.clientHeight || 800;

    targets.forEach(function (el) {
      el.classList.add('pj-fadein');
      var isScale = scaleTargets.some(function (cls) { return el.classList.contains(cls); });
      if (isScale) {
        el.classList.add('pj-fadein-scale');
      } else if (el.classList.contains('pj-credit-footer')) {
        el.classList.add('pj-fadein-soft');
      }

      // Reveal immediately if already scrolled past or inside initial viewport
      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96 && rect.bottom > 0) {
        el.classList.add('is-visible');
      }
    });

    function revealElement(el, delayMs) {
      if (el.classList.contains('is-visible')) return;
      if (delayMs > 0) {
        el.style.setProperty('--pj-delay', Math.min(delayMs, 360) + 'ms');
      }
      el.classList.add('is-visible');
    }

    // Primary engine: IntersectionObserver (zero scroll-jank 60fps)
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        var visibleBatch = [];
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.boundingClientRect.top < (window.innerHeight || 800) * 0.92) {
            visibleBatch.push(entry.target);
            observer.unobserve(entry.target);
          }
        });
        visibleBatch.forEach(function (el, idx) {
          revealElement(el, idx * 80);
        });
      }, {
        root: null,
        rootMargin: '0px 0px -36px 0px',
        threshold: 0.06
      });

      targets.forEach(function (el) {
        if (!el.classList.contains('is-visible')) {
          observer.observe(el);
        }
      });
    }

    // Lightweight passive fallback so fast-scrolls never leave anything stuck invisible
    var ticking = false;
    function checkPassedElements() {
      var winH = window.innerHeight || document.documentElement.clientHeight || 800;
      var batch = 0;
      targets.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        var rect = el.getBoundingClientRect();
        if (rect.top <= winH * 0.94) {
          revealElement(el, batch * 65);
          batch++;
        }
      });
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(checkPassedElements);
      }
    }, { passive: true });

    window.addEventListener('resize', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(checkPassedElements);
      }
    }, { passive: true });

    var btnOpen = document.getElementById('btnOpens');
    if (btnOpen) {
      btnOpen.addEventListener('click', function () {
        setTimeout(checkPassedElements, 900);
        setTimeout(checkPassedElements, 1800);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollFadeIn);
  } else {
    initScrollFadeIn();
  }
})();
