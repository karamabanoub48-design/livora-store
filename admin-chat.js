(function(){
if(typeof V==="undefined"||typeof sb==="undefined")return;
var st=document.createElement("style");
st.textContent='#wa{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:#efeae2;direction:rtl;font-family:inherit;color:#111}'
+'#wa *{box-sizing:border-box}'
+'#wa .h{background:#075e54;color:#fff;display:flex;align-items:center;gap:10px;padding:8px 10px;flex:none}'
+'#wa .h button{background:none!important;border:0!important;color:#fff!important;font-size:24px;padding:4px 8px!important;min-width:0!important;height:auto!important;width:auto!important;box-shadow:none!important}'
+'#wa .av{width:42px;height:42px;border-radius:50%;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:20px;flex:none}'
+'#wa .nm{font-weight:700;font-size:17px;line-height:1.2}#wa .sb{font-size:12px;opacity:.85}'
+'#wa .l{flex:1;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:6px;-webkit-overflow-scrolling:touch}'
+'#wa .m{max-width:84%;padding:7px 10px 4px;border-radius:10px;line-height:1.65;font-size:16px;white-space:pre-wrap;word-break:break-word;box-shadow:0 1px 1px rgba(0,0,0,.13)}'
+'#wa .m.u{align-self:flex-start;background:#d9fdd3;border-top-right-radius:2px}'
+'#wa .m.a{align-self:flex-end;background:#fff;border-top-left-radius:2px}'
+'#wa .m .t{font-size:11px;color:#667781;text-align:left;margin-top:2px;white-space:normal}'
+'#wa .m img.ph{display:block;max-width:100%;width:220px;border-radius:8px;margin-bottom:4px;cursor:pointer}'
+'#wa .hd{font-size:13px;color:#54656f;margin:2px 0 4px;font-style:italic}'
+'#wa .vb{display:flex;align-items:center;gap:8px;min-width:200px;direction:ltr;padding:4px 0}'
+'#wa .vb button{width:38px;height:38px;border-radius:50%!important;background:#00a884!important;color:#fff!important;border:0!important;font-size:15px;padding:0!important;min-width:0!important;flex:none}'
+'#wa .vb .br{flex:1;height:5px;background:#cfd8dc;border-radius:3px;overflow:hidden}#wa .vb .br i{display:block;height:100%;width:0;background:#00a884}'
+'#wa .vb .du{font-size:12px;color:#667781;min-width:32px}'
+'#wa .pcrd{display:flex;gap:8px;background:#f0f2f5;border-radius:8px;padding:6px;margin-top:6px;align-items:center}'
+'#wa .pcrd img{width:72px;height:72px;object-fit:cover;border-radius:6px;cursor:pointer;flex:none}'
+'#wa .pcrd .n{font-weight:700;font-size:15px;line-height:1.4}#wa .pcrd .o{color:#a33;text-decoration:line-through;font-size:13px}#wa .pcrd .s{color:#157a3c;font-weight:700}'
+'#wa .chp{border-top:1px solid #e5e5e5;margin-top:8px;padding-top:6px}'
+'#wa .chp .pc{background:#fff8e1;border-radius:8px;padding:8px;margin:6px 0;font-size:15px}#wa .chp .pc b{display:block}'
+'#wa .chp .o{color:#a33;text-decoration:line-through;word-break:break-word}#wa .chp .n{color:#157a3c;word-break:break-word}'
+'#wa .chp .ab{display:flex;gap:8px;margin-top:6px}#wa .chp .ab button{flex:1;height:44px;border-radius:8px!important;font-size:16px;border:0!important;font-family:inherit}'
+'#wa .chp .ab .ok{background:#00a884!important;color:#fff!important}#wa .chp .ab .no{background:#e4e6e9!important;color:#111!important}'
+'#wa .chp .am{margin-top:6px;font-size:14px}#wa .chp .am button{background:#e4e6e9!important;border:0!important;border-radius:8px!important;padding:6px 12px!important;font-family:inherit}'
+'#wa .sp{background:none!important;border:0!important;color:#54656f!important;font-size:13px;padding:2px 0!important;cursor:pointer;font-family:inherit;min-width:0!important;height:auto!important}'
+'#wa .pv{display:flex;gap:8px;padding:6px 10px;background:#f0f2f5;flex:none;overflow-x:auto}#wa .pv span{position:relative;flex:none}#wa .pv img{width:60px;height:60px;object-fit:cover;border-radius:8px}'
+'#wa .pv a{position:absolute;top:-6px;left:-6px;background:#333;color:#fff;border-radius:50%;width:20px;height:20px;text-align:center;line-height:20px;font-size:12px;text-decoration:none}'
+'#wa .b{display:flex;gap:8px;padding:8px;align-items:flex-end;background:#f0f2f5;flex:none;padding-bottom:max(8px,env(safe-area-inset-bottom))}'
+'#wa .in{flex:1;display:flex;align-items:flex-end;background:#fff;border-radius:24px;padding:4px 6px;gap:4px;min-height:48px}'
+'#wa .in textarea{flex:1;border:0!important;outline:0!important;resize:none;font-size:16px;font-family:inherit;padding:10px 6px!important;max-height:110px;background:transparent!important;min-height:40px;direction:rtl;box-shadow:none!important}'
+'#wa .in button{background:none!important;border:0!important;font-size:22px;padding:0 6px!important;height:40px!important;min-width:0!important;width:auto!important;color:#54656f!important;box-shadow:none!important}'
+'#wa .wfab{width:48px!important;height:48px!important;border-radius:50%!important;background:#00a884!important;color:#fff!important;border:0!important;font-size:22px;padding:0!important;min-width:0!important;flex:none}'
+'#wa .rc{flex:1;display:flex;align-items:center;gap:10px;background:#fff;border-radius:24px;padding:0 14px;min-height:48px}'
+'#wa .rc .dot{width:12px;height:12px;border-radius:50%;background:#e53935;animation:wab 1s infinite}@keyframes wab{50%{opacity:.2}}'
+'#wa .rc button{background:none!important;border:0!important;font-size:22px;margin-inline-start:auto;padding:0 4px!important;min-width:0!important;width:auto!important;height:auto!important}'
+'#wa .typ span{display:inline-block;width:7px;height:7px;border-radius:50%;background:#90a4ae;margin:0 2px;animation:wab 1s infinite}'
+'#wa_lb{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center}#wa_lb img{max-width:96%;max-height:92%}';
document.head.appendChild(st);
var ak={set_price:"السعر قبل الخصم",set_sale_price:"سعر البيع",set_stock:"الكمية",set_listed:"إظهار/إخفاء",set_name:"الاسم",set_description:"الوصف",set_category:"القسم"};
function shrink(file){return new Promise(function(res,rej){var im=new Image(),u=URL.createObjectURL(file);im.onload=function(){var s=Math.min(1,1280/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);var d=c.toDataURL("image/jpeg",.82);res({k:"img",m:"image/jpeg",d:d.split(",")[1],u:d})};im.onerror=function(){rej(new Error("صورة غير مدعومة"))};im.src=u})}
function b64(blob){return new Promise(function(res){var r=new FileReader();r.onload=function(){res(String(r.result).split(",")[1])};r.readAsDataURL(blob)})}
function pcm2wav(b){var bin=atob(b),n=bin.length,buf=new ArrayBuffer(44+n),v=new DataView(buf),i;function w(o,s){for(var j=0;j<s.length;j++)v.setUint8(o+j,s.charCodeAt(j))}
w(0,"RIFF");v.setUint32(4,36+n,true);w(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,24000,true);v.setUint32(28,48000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,n,true);var u8=new Uint8Array(buf);for(i=0;i<n;i++)u8[44+i]=bin.charCodeAt(i);return{blob:new Blob([buf],{type:"audio/wav"}),dur:n/48000}}
function imgUrl(u){if(!u)return"";try{if(u[0]==="{"){var o=JSON.parse(u);u=o.url||o.src||""}return new URL(u,location.origin).href}catch(e){return""}}
function hm(){var d=new Date(),h=d.getHours(),m=d.getMinutes();return(h%12||12)+":"+(m<10?"0":"")+m+(h<12?" ص":" م")}
function fmt(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+(s%60<10?"0":"")+(s%60)}
var cur=null;
function voice(url,dur){var d=document.createElement("div");d.className="vb";d.innerHTML='<button type="button">▶</button><div class="br"><i></i></div><span class="du">'+fmt(dur||0)+'</span>';var a=new Audio(url),b=d.querySelector("button"),bar=d.querySelector("i"),du=d.querySelector(".du");
a.onloadedmetadata=function(){if(isFinite(a.duration))du.textContent=fmt(a.duration)};
a.ontimeupdate=function(){if(a.duration)bar.style.width=(a.currentTime/a.duration*100)+"%"};
a.onended=function(){b.textContent="▶";bar.style.width="0"};
b.onclick=function(){if(a.paused){if(cur&&cur!==a)cur.pause();cur=a;a.play();b.textContent="⏸"}else{a.pause();b.textContent="▶"}};
a.onpause=function(){b.textContent="▶"};return d}
function lightbox(u){var d=document.createElement("div");d.id="wa_lb";d.innerHTML='<img src="'+u+'" alt="">';d.onclick=function(){d.remove()};document.body.appendChild(d)}
var KEY="lv_chat_v2";
V.aimgr=async function(){
 var old=document.getElementById("wa");if(old)old.remove();
 var root=document.createElement("div");root.id="wa";
 root.innerHTML='<div class="h"><button type="button" id="wa_bk" aria-label="رجوع">→</button><div class="av">ل</div><div><div class="nm">مدير المتجر الذكي</div><div class="sb" id="wa_st">متصل</div></div></div>'
 +'<div class="l" id="wa_l"></div><div class="pv" id="wa_pv" style="display:none"></div>'
 +'<div class="b" id="wa_b"><div class="in"><button type="button" id="wa_cam" aria-label="صورة">📷</button><textarea id="wa_i" rows="1" placeholder="اكتب رسالة"></textarea></div><button type="button" class="wfab" id="wa_fab" aria-label="تسجيل">🎤</button></div>'
 +'<input type="file" id="wa_f" accept="image/*" multiple style="display:none">';
 document.body.appendChild(root);
 var L=$("wa_l"),I=$("wa_i"),F=$("wa_fab"),files=[],busy=false,rec=null,chunks=[],t0=0,tk=null,hist=[],cancel=false;
 function hc(){if(location.hash!=="#aimgr"){root.remove();removeEventListener("hashchange",hc)}}
 addEventListener("hashchange",hc);
 $("wa_bk").onclick=function(){root.remove();removeEventListener("hashchange",hc);go("home")};
 function bub(who,html,time){var d=document.createElement("div");d.className="m "+who;d.innerHTML=html+'<div class="t">'+(time||hm())+'</div>';L.appendChild(d);L.scrollTop=L.scrollHeight;return d}
 function save(){try{var a=[].slice.call(L.querySelectorAll(".m[data-s]")).slice(-40).map(function(e){return{w:e.classList.contains("u")?"u":"a",t:e.dataset.s,h:e.dataset.h}});localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
 function note(d,txt){d.dataset.s=txt;d.dataset.h=hm()}
 function setSt(s){$("wa_st").textContent=s}
 function mode(){var has=I.value.trim()||files.length;F.textContent=has?"➤":"🎤";F.setAttribute("aria-label",has?"إرسال":"تسجيل");F.style.transform=has?"scaleX(-1)":"none"}
 function pv(){var p=$("wa_pv");var im=files.filter(function(f){return f.k==="img"});p.style.display=im.length?"flex":"none";p.innerHTML=im.map(function(f,i){return'<span><img src="'+f.u+'" alt=""><a href="#" data-x="'+i+'">x</a></span>'}).join("");p.querySelectorAll("[data-x]").forEach(function(a){a.onclick=function(e){e.preventDefault();files.splice(+a.dataset.x,1);pv();mode()}})}
 try{var sv=JSON.parse(localStorage.getItem(KEY)||"[]");sv.forEach(function(x){var d=bub(x.w,esc(x.t),x.h);note(d,x.t);hist.push({r:x.w,t:x.t})});hist=hist.slice(-8)}catch(e){}
 if(!L.children.length){bub("a","أهلاً يا أبانوب 👋\nأنا مدير المتجر. ابعتلي رسالة أو صورة أو سجّل صوت، وأنا هجاوبك وأجهزلك أي تعديل تطلبه. مفيش حاجة بتتغير غير لما تضغط موافق.")}
 $("wa_f").onchange=async function(){var fs=Array.from(this.files).slice(0,3);for(var i=0;i<fs.length;i++){if(files.filter(function(x){return x.k==="img"}).length>=3)break;try{files.push(await shrink(fs[i]))}catch(e){bub("a","الصورة دي مش مدعومة.")}}this.value="";pv();mode()};
 function speak(text,btn){if(btn){btn.disabled=true;btn.textContent="⏳ بيجهز الصوت..."}
  return sb.rpc("ai_chat_tts",{p_text:text}).then(function(x){var pcm=x&&x.data&&x.data.pcm;if(!pcm){if(btn){btn.disabled=false;btn.textContent="🔊 اسمعها"}return}var w=pcm2wav(pcm),url=URL.createObjectURL(w.blob);var d=bub("a","");d.insertBefore(voice(url,w.dur),d.firstChild);window.__lastTts=w.blob;if(btn)btn.remove()}).catch(function(){if(btn){btn.disabled=false;btn.textContent="🔊 اسمعها"}})}
 async function send(vfile){
  if(busy)return;var t=I.value.trim();var fl=files.slice();if(vfile)fl.push(vfile);if(!t&&!fl.length)return;
  busy=true;files=[];pv();I.value="";I.style.height="auto";mode();
  var html="";fl.filter(function(f){return f.k==="img"}).forEach(function(f,i){html+='<img class="ph" src="'+f.u+'" alt="">'});
  var ub=bub("u",html+(t?esc(t):""));ub.querySelectorAll("img.ph").forEach(function(im){im.onclick=function(){lightbox(im.src)}});
  if(vfile){ub.insertBefore(voice(vfile.u,vfile.dur),ub.firstChild)}
  if(t)note(ub,t);
  var w=bub("a",'<span class="typ"><span></span><span></span><span></span></span>');setSt(vfile?"بيسمع...":"بيكتب...");
  var r;
  try{var q=await sb.rpc("ai_chat_ask",{p_msg:t,p_hist:hist.slice(-8),p_files:fl.map(function(f){return{m:f.m,d:f.d}})});if(q.error)throw q.error;r=q.data}
  catch(e){w.innerHTML='حصل خطأ ('+esc(e.message||e)+'). جرب تاني.<div class="t">'+hm()+'</div>';setSt("متصل");busy=false;return}
  setSt("متصل");
  var pr=r.proposals||[];
  if(r.heard){var hd=document.createElement("div");hd.className="hd";hd.textContent="🎤 سمعت: "+r.heard;ub.insertBefore(hd,vfile?ub.children[1]:ub.firstChild);note(ub,"🎤 "+r.heard)}
  var ans=r.answer||"";hist.push({r:"u",t:(r.heard?r.heard+" ":"")+t},{r:"a",t:ans});
  var h=esc(ans);
  if(r.cards&&r.cards.length)h+=r.cards.map(function(c){var u=imgUrl(c.image);return'<div class="pcrd">'+(u?'<img src="'+esc(u)+'" alt="">':"")+'<div><div class="n">'+esc(c.name)+'</div>'+(c.sale_price&&c.price&&+c.sale_price<+c.price?'<div class="o">'+esc(c.price)+' ج</div><div class="s">'+esc(c.sale_price)+' ج</div>':'<div class="s">'+esc(c.sale_price||c.price||"")+' ج</div>')+'</div></div>'}).join("");
  if(pr.length)h+='<div class="chp"><b>تغييرات مقترحة ('+pr.length+'). لسه ما اتنفذتش:</b>'+pr.map(function(p){return'<div class="pc"><b>'+esc(p.name)+' - '+esc(ak[p.action]||p.action)+'</b><div class="o">'+esc(p.old||"(فاضي)")+'</div><div class="n">'+esc(p.new===""?"(إزالة)":p.new)+'</div>'+(p.reason?'<small>'+esc(p.reason)+'</small>':'')+'</div>'}).join("")+'<div class="ab"><button type="button" class="ok" data-ap>موافق، نفّذ</button><button type="button" class="no" data-rj>رفض</button></div><div class="am"></div></div>';
  w.innerHTML=h+'<div class="t">'+hm()+'</div>';note(w,ans);
  w.querySelectorAll(".pcrd img").forEach(function(im){im.onclick=function(){lightbox(im.src)}});
  var m=w.querySelector(".am"),ap=w.querySelector("[data-ap]"),rj=w.querySelector("[data-rj]");
  if(ap){ap.onclick=async function(){ap.disabled=rj.disabled=true;var x=await sb.rpc("ai_chat_apply",{p_batch:r.batch});if(x.error){m.textContent="خطأ: "+x.error.message;return}m.innerHTML='تم تنفيذ '+x.data.applied+' تغيير'+(x.data.skipped?' (وتخطي '+x.data.skipped+')':'')+'. <button type="button">تراجع</button>';var u=m.querySelector("button");u.onclick=async function(){u.disabled=true;var y=await sb.rpc("ai_chat_undo",{p_batch:r.batch});m.textContent=y.error?"خطأ: "+y.error.message:"تم التراجع عن "+y.data.undone}};
   rj.onclick=async function(){ap.disabled=rj.disabled=true;await sb.rpc("ai_mgr_reject",{p_batch:r.batch});m.textContent="اترفض"}}
  save();L.scrollTop=L.scrollHeight;
  if(ans&&!pr.length){var plain=ans.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu,"");if(vfile){speak(plain)}else{var sp=document.createElement("button");sp.type="button";sp.className="sp";sp.textContent="🔊 اسمعها";w.insertBefore(sp,w.querySelector(".t"));sp.onclick=function(){speak(plain,sp)}}}
  busy=false}
 function stopTimer(){clearInterval(tk);tk=null}
 function recUI(on){var b=$("wa_b");if(on){b.innerHTML='<div class="rc"><span class="dot"></span><span id="wa_tm">0:00</span><span>بيسجّل... اضغط ➤ للإرسال</span><button type="button" id="wa_cx" aria-label="إلغاء">🗑</button></div><button type="button" class="wfab" id="wa_snd" aria-label="إرسال">➤</button>';$("wa_snd").style.transform="scaleX(-1)";$("wa_snd").onclick=function(){stopRec(false)};$("wa_cx").onclick=function(){stopRec(true)}}
  else{b.innerHTML='<div class="in"><button type="button" id="wa_cam" aria-label="صورة">📷</button><textarea id="wa_i" rows="1" placeholder="اكتب رسالة"></textarea></div><button type="button" class="wfab" id="wa_fab" aria-label="تسجيل">🎤</button>';I=$("wa_i");F=$("wa_fab");wire()}}
 function wire(){I.oninput=function(){I.style.height="auto";I.style.height=Math.min(110,I.scrollHeight)+"px";mode()};$("wa_cam").onclick=function(){$("wa_f").click()};I.onkeydown=function(e){if(e.key==="Enter"&&!e.shiftKey&&innerWidth>700){e.preventDefault();send()}};F.onclick=fab;mode()}
 function stopRec(c){cancel=c;stopTimer();if(rec&&rec.state!=="inactive")rec.stop()}
 async function startRec(){
  if(!navigator.mediaDevices||!window.MediaRecorder){bub("a","المتصفح ده مش بيدعم التسجيل الصوتي. اكتب رسالتك.");return}
  var s;try{s=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){bub("a","مقدرتش أفتح الميكروفون. اسمح للمتصفح بالميكروفون من إعدادات الموقع وجرب تاني.");return}
  var mt=["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg"].find(function(x){return MediaRecorder.isTypeSupported(x)})||"";
  rec=new MediaRecorder(s,mt?{mimeType:mt}:{});chunks=[];cancel=false;
  rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
  rec.onstop=async function(){s.getTracks().forEach(function(x){x.stop()});var dur=(Date.now()-t0)/1000,type=(rec.mimeType||mt||"audio/webm");rec=null;recUI(false);if(cancel)return;
   var blob=new Blob(chunks,{type:type});if(dur<1||blob.size<1500){bub("a","التسجيل قصير أوي ومسمعتش حاجة. اضغط 🎤 وتكلم كام ثانية وبعدين اضغط ➤.");return}
   if(blob.size>6e6){bub("a","التسجيل طويل. سجل رسالة أقصر.");return}
   send({k:"aud",m:type.split(";")[0],d:await b64(blob),u:URL.createObjectURL(blob),dur:dur})};
  rec.start();t0=Date.now();recUI(true);tk=setInterval(function(){var e=$("wa_tm");if(e)e.textContent=fmt((Date.now()-t0)/1000);if(Date.now()-t0>120000)stopRec(false)},500)}
 function fab(){if(I.value.trim()||files.length)send();else if(!busy)startRec()}
 wire();
};
})();
