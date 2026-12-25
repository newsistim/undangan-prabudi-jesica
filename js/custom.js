// === inline script 7 ===
var _0x1cbde2=_0xcc13;(function(_0x2aae72,_0x168f65){var _0x11c670=_0xcc13,_0x46b0da=_0x2aae72();while(!![]){try{var _0x2aad06=parseInt(_0x11c670(0x78))/0x1*(-parseInt(_0x11c670(0x74))/0x2)+-parseInt(_0x11c670(0x77))/0x3+-parseInt(_0x11c670(0x72))/0x4*(-parseInt(_0x11c670(0x75))/0x5)+-parseInt(_0x11c670(0x7a))/0x6+-parseInt(_0x11c670(0x73))/0x7+-parseInt(_0x11c670(0x6c))/0x8*(parseInt(_0x11c670(0x6b))/0x9)+parseInt(_0x11c670(0x66))/0xa;if(_0x2aad06===_0x168f65)break;else _0x46b0da['push'](_0x46b0da['shift']());}catch(_0x5233ce){_0x46b0da['push'](_0x46b0da['shift']());}}}(_0x3d2a,0x51163));let delaySection=0x0;const isEditorActive=document[_0x1cbde2(0x6d)][_0x1cbde2(0x7b)][_0x1cbde2(0x88)](_0x1cbde2(0x67));document[_0x1cbde2(0x70)](_0x1cbde2(0x6e),()=>{var _0x178b56=_0x1cbde2;document[_0x178b56(0x7f)](_0x178b56(0x82))[_0x178b56(0x79)](_0x178b56(0x65)),document[_0x178b56(0x7f)](_0x178b56(0x7d))[_0x178b56(0x68)]['display']=_0x178b56(0x76),delaySection=document[_0x178b56(0x7f)]('.kolomPertama')['dataset'][_0x178b56(0x6a)];});!isEditorActive&&(disableScrolling(),document[_0x1cbde2(0x6d)]['style']['overflowY']=_0x1cbde2(0x86),document['body'][_0x1cbde2(0x68)][_0x1cbde2(0x81)]=_0x1cbde2(0x7c));function _0xcc13(_0x47b767,_0x55214e){var _0x3d2a80=_0x3d2a();return _0xcc13=function(_0xcc13d6,_0x3ea9a8){_0xcc13d6=_0xcc13d6-0x65;var _0x23ec8a=_0x3d2a80[_0xcc13d6];return _0x23ec8a;},_0xcc13(_0x47b767,_0x55214e);}function _0x3d2a(){var _0x124e4e=['690228tZCJYv','254536uCaeft','removeAttribute','1216386CUNmdp','classList','100vh','.kolomPertama','song','querySelector','onclick','heigth','.motionSection\x20.elementor-background-video-container\x20video','play','onscroll','unset','hidden','scrollY','contains','scrollTo','autoplay','18061960TjSjHd','elementor-editor-active','style','getElementById','delayTime','2610JgrRBs','14408uLYXHq','body','DOMContentLoaded','overflowY','addEventListener','scrollX','325064jfiZkn','638134nRAlbE','4DgvGqi','5pvXRIt','none'];_0x3d2a=function(){return _0x124e4e;};return _0x3d2a();}document[_0x1cbde2(0x69)]('btnOpens')[_0x1cbde2(0x80)]=function(){var _0x387712=_0x1cbde2;document[_0x387712(0x6d)][_0x387712(0x68)][_0x387712(0x6f)]=_0x387712(0x85),enableScrolling(),myFunction();};function myFunction(){playAudio(),setTimeout(()=>{var _0x29a3f3=_0xcc13;document['querySelector'](_0x29a3f3(0x82))[_0x29a3f3(0x83)]();},0x64),setTimeout(()=>{var _0x2ba787=_0xcc13;document[_0x2ba787(0x7f)](_0x2ba787(0x7d))[_0x2ba787(0x68)]['display']='block';},delaySection);}function disableScrolling(){var _0x384069=_0x1cbde2,_0x4f875b=window[_0x384069(0x71)],_0x232a28=window[_0x384069(0x87)];window[_0x384069(0x84)]=function(){var _0xab112b=_0x384069;window[_0xab112b(0x89)](_0x4f875b,_0x232a28);};}function enableScrolling(){window['onscroll']=function(){};}function playAudio(){var _0x47d18c=_0x1cbde2;document[_0x47d18c(0x6d)][_0x47d18c(0x88)](document[_0x47d18c(0x69)]('song'))&&document[_0x47d18c(0x69)](_0x47d18c(0x7e))[_0x47d18c(0x83)]();}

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
document.querySelector('.kolomPertama').setAttribute("data-delay-time", 8800);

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
  if (btn && kp) {
    btn.addEventListener('click', function () {
      kp.style.display = 'flex';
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
