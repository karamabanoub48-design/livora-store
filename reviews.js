(function(){
if(window.__lvReviews)return;window.__lvReviews=1;
var sec=document.getElementById("rv");if(!sec)return;
var pid=sec.getAttribute("data-pid");
function go(){
var U=window.SUPABASE_URL,K=window.SUPABASE_KEY;if(!U||!K)return;
var H={apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json"};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function stars(n,sz){n=Math.round((+n||0)*2)/2;var o="";for(var i=1;i<=5;i++){o+='<span class="rv-s'+(n>=i?" on":(n>=i-.5?" half":""))+'" style="font-size:'+(sz||18)+'px">&#9733;</span>'}return'<span class="rv-st" dir="ltr">'+o+'</span>'}
var st=document.createElement("style");st.textContent="#rv{margin:28px 0;padding:18px;background:#fff;border:1px solid #eee;border-radius:12px}#rv h2{margin:0 0 12px}.rv-st{display:inline-block;white-space:nowrap}.rv-s{color:#d9d9d9}.rv-s.on{color:#f5a623}.rv-s.half{background:linear-gradient(90deg,#f5a623 50%,#d9d9d9 50%);-webkit-background-clip:text;background-clip:text;color:transparent}.rv-sum{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:14px}.rv-sum>div{background:#faf7f2;border-radius:10px;padding:10px;text-align:center}.rv-sum b{display:block;font-size:22px;margin:2px 0}.rv-sum small{color:#777}.rv-item{border-top:1px solid #eee;padding:10px 0}.rv-item p{margin:4px 0;white-space:pre-wrap}.rv-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0}.rv-pick .rv-s{cursor:pointer;font-size:30px;padding:0 2px}.rv-form input,.rv-form textarea{width:100%;box-sizing:border-box;padding:10px;border:1px solid #ddd;border-radius:8px;font-family:inherit;font-size:15px;margin:6px 0}.rv-form .btn{margin-top:10px;width:100%}.rv-msg{margin-top:10px;font-weight:600}.rv-top{display:inline-block;margin:4px 0;color:#555;text-decoration:none;font-size:15px}";document.head.appendChild(st);
var T0=Date.now(),val={rp:0,rpr:0,rs:0};
var dev=null;try{dev=localStorage.getItem("lv_dev");if(!dev){dev="d"+Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem("lv_dev",dev)}}catch(e){dev="d"+Math.random().toString(36).slice(2)+Date.now().toString(36)}
var done=false;try{done=!!localStorage.getItem("lv_rated_"+pid)}catch(e){}
function pick(key,label){return'<div class="rv-row"><span>'+label+'</span><span class="rv-pick" data-k="'+key+'" dir="ltr">'+[1,2,3,4,5].map(function(i){return'<span class="rv-s" data-v="'+i+'" role="button" aria-label="'+i+'">&#9733;</span>'}).join("")+'</span></div>'}
function draw(S,list){
 var has=S&&S.n>0;
 var h='<h2>تقييمات العملاء</h2><div class="rv-sum"><div><small>المنتج</small><b>'+(S&&S.p?S.p:"-")+'</b>'+(S&&S.p?stars(S.p):"")+'<small>'+(S?S.n:0)+' تقييم</small></div><div><small>الأسعار</small><b>'+(S&&S.pr?S.pr:"-")+'</b>'+(S&&S.pr?stars(S.pr):"")+'<small>'+(S?S.n:0)+' تقييم</small></div><div><small>الموقع</small><b>'+(S&&S.s?S.s:"-")+'</b>'+(S&&S.s?stars(S.s):"")+'<small>'+(S?S.sn:0)+' تقييم</small></div></div>';
 if(list&&list.length)h+=list.map(function(r){return'<div class="rv-item"><b>'+esc(r.name||"عميل")+'</b> '+stars(r.r_product,15)+(r.comment?'<p>'+esc(r.comment)+'</p>':"")+'</div>'}).join("");
 else h+='<p class="muted">لسه مفيش تقييمات. كن أول من يقيّم.</p>';
 if(done)h+='<p class="rv-msg">شكراً لتقييمك. هيظهر بعد المراجعة.</p>';
 else h+='<div class="rv-form" id="rvf"><h3>قيّم تجربتك</h3>'+pick("rp","المنتج")+pick("rpr","الأسعار")+pick("rs","الموقع")+'<input id="rvn" maxlength="60" placeholder="اسمك (اختياري)"><textarea id="rvc" rows="3" maxlength="600" placeholder="رأيك (اختياري)"></textarea><input id="rvh" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:0;top:0;opacity:0;height:1px;width:1px;pointer-events:none;overflow:hidden"><button class="btn" id="rvb" type="button">إرسال التقييم</button><div class="rv-msg" id="rvm"></div></div>';
 sec.innerHTML=h;
 var top=document.querySelector(".pinfo h1");
 if(top&&has&&!document.getElementById("rvtop")){var a=document.createElement("a");a.id="rvtop";a.className="rv-top";a.href="#rv";a.innerHTML=stars(S.p,17)+" <b>"+S.p+"</b> ("+S.n+" تقييم)";top.parentNode.insertBefore(a,top.nextSibling)}
 sec.querySelectorAll(".rv-pick").forEach(function(g){g.addEventListener("click",function(e){var s=e.target.closest("[data-v]");if(!s)return;var v=+s.getAttribute("data-v");val[g.getAttribute("data-k")]=v;g.querySelectorAll(".rv-s").forEach(function(x){x.classList.toggle("on",+x.getAttribute("data-v")<=v)})})});
 var b=document.getElementById("rvb");if(b)b.addEventListener("click",function(){
  var m=document.getElementById("rvm");
  if(!val.rp||!val.rpr||!val.rs){m.textContent="اختار تقييم للمنتج والأسعار والموقع (نجوم).";return}
  if(Date.now()-T0<4000){m.textContent="استنى ثواني وجرب تاني.";return}
  b.disabled=true;m.textContent="جاري الإرسال...";
  fetch(U+"/rest/v1/rpc/submit_review",{method:"POST",headers:H,body:JSON.stringify({p_product:pid,p_rp:val.rp,p_rpr:val.rpr,p_rs:val.rs,p_name:document.getElementById("rvn").value,p_comment:document.getElementById("rvc").value,p_dev:dev,p_hp:document.getElementById("rvh").value})}).then(function(r){return r.json()}).then(function(x){
   if(x==="ok"){try{localStorage.setItem("lv_rated_"+pid,"1")}catch(e){}done=true;document.getElementById("rvf").innerHTML='<p class="rv-msg">شكراً لتقييمك. هيظهر بعد المراجعة.</p>'}
   else{b.disabled=false;m.textContent=x==="dup"?"انت قيّمت المنتج ده قبل كده. شكراً.":x==="limit"?"حاول بعد شوية.":"تعذر الإرسال. اتأكد إن التعليق من غير روابط."}
  }).catch(function(){b.disabled=false;m.textContent="حصلت مشكلة. جرب تاني."});
 });
}
Promise.all([
 fetch(U+"/rest/v1/rpc/review_stats",{method:"POST",headers:H,body:JSON.stringify({p_product:pid})}).then(function(r){return r.json()}),
 fetch(U+"/rest/v1/reviews?select=name,comment,r_product,created_at&product_id=eq."+encodeURIComponent(pid)+"&status=eq.approved&order=created_at.desc&limit=10",{headers:H}).then(function(r){return r.json()})
]).then(function(a){draw(a[0],Array.isArray(a[1])?a[1]:[])}).catch(function(){draw(null,[])});
}
if(window.SUPABASE_URL)go();else{var s=document.createElement("script");s.src="/config.js";s.onload=go;document.head.appendChild(s)}
})();

