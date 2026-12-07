/* Livora - image zoom: tap a product photo to open it full size */
(function () {
  var CSS = '.lz{position:fixed;z-index:99999;background:rgba(8,10,16,.96);display:flex;align-items:center;justify-content:center;overflow:hidden;touch-action:pan-y}'
    + '.lz-i{max-width:94%;max-height:88%;width:auto;height:auto;object-fit:contain;display:block;user-select:none;-webkit-user-select:none}'
    + '.lz-x{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.2);color:#fff;font-size:26px;line-height:1;cursor:pointer;padding:0}'
    + '.lz-p,.lz-n{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.2);color:#fff;font-size:26px;line-height:1;cursor:pointer;padding:0}'
    + '.lz-p{left:8px}.lz-n{right:8px}.lz-c{position:absolute;bottom:12px;left:0;right:0;text-align:center;color:#cfd4dc;font-size:13px;direction:ltr}'
    + '.pimg img#gmain{cursor:zoom-in}.pimg .zoomh{position:absolute;bottom:8px;left:8px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:4px 9px;border-radius:999px;pointer-events:none;z-index:2}'
    + '.desc img,.rich img{cursor:zoom-in}'
    + 'body.lz-open{overflow:hidden}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  var box = null, cur = 0, list = [];

  function vp() {
    var d = document.documentElement;
    return { w: d.clientWidth || window.innerWidth, h: d.clientHeight || window.innerHeight };
  }

  function fit() {
    if (!box) return;
    var v = vp();
    box.style.width = v.w + 'px';
    box.style.height = v.h + 'px';
    box.style.right = '0px';
    box.style.top = '0px';
    box.style.left = 'auto';
    box.style.bottom = 'auto';
  }

  function gallery() {
    var t = [].map.call(document.querySelectorAll('#thumbs button'), function (b) { return b.dataset.src; });
    if (t.length) return t;
    var m = document.getElementById('gmain');
    return m ? [m.src] : [];
  }

  function show(i) {
    if (!list.length) return;
    cur = (i + list.length) % list.length;
    box.querySelector('.lz-i').src = list[cur];
    var many = list.length > 1;
    box.querySelector('.lz-p').style.display = many ? '' : 'none';
    box.querySelector('.lz-n').style.display = many ? '' : 'none';
    box.querySelector('.lz-c').textContent = many ? (cur + 1) + ' / ' + list.length : '';
  }

  function close() {
    if (!box) return;
    if (box.parentNode) box.parentNode.removeChild(box);
    box = null;
    document.body.classList.remove('lz-open');
  }

  function open(src, imgs) {
    if (box) close();
    list = (imgs && imgs.length) ? imgs.slice() : [src];
    cur = Math.max(0, list.indexOf(src));
    box = document.createElement('div');
    box.className = 'lz';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'ØªÙØ¨ÙØ± Ø§ÙØµÙØ±Ø©');
    box.innerHTML = '<button type="button" class="lz-x" aria-label="Ø¥ØºÙØ§Ù">Ã</button>'
      + '<img class="lz-i" alt="">'
      + '<button type="button" class="lz-p" aria-label="Ø§ÙØ³Ø§Ø¨Ù">â¹</button>'
      + '<button type="button" class="lz-n" aria-label="Ø§ÙØªØ§ÙÙ">âº</button>'
      + '<div class="lz-c"></div>';
    document.body.appendChild(box);
    document.body.classList.add('lz-open');
    fit();
    show(cur);
    box.querySelector('.lz-x').addEventListener('click', function (e) { e.stopPropagation(); close(); });
    box.querySelector('.lz-p').addEventListener('click', function (e) { e.stopPropagation(); show(cur - 1); });
    box.querySelector('.lz-n').addEventListener('click', function (e) { e.stopPropagation(); show(cur + 1); });
    box.addEventListener('click', function (e) { if (e.target === box || e.target.className === 'lz-i') close(); });
    var x0 = null;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 45 && list.length > 1) show(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', function () { setTimeout(fit, 250); });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var m = t.closest('#gmain');
    if (m) { e.preventDefault(); open(m.src, gallery()); return; }
    var d = t.closest('.desc img, .rich img');
    if (d && !t.closest('.lz')) { e.preventDefault(); open(d.src, []); }
  });

  function hint() {
    var p = document.querySelector('.pimg');
    if (!p || p.querySelector('.zoomh') || !document.getElementById('gmain')) return;
    var s = document.createElement('span');
    s.className = 'zoomh';
    s.textContent = 'ð Ø§Ø¶ØºØ· ÙÙØªÙØ¨ÙØ±';
    p.appendChild(s);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hint); else hint();
})();

