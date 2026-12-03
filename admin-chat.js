(function(){
if(typeof V==="undefined"||typeof sb==="undefined")return;
var st=document.createElement("style");st.textContent="#ch_l{margin:10px 0;height:min(62vh,520px);overflow:auto;padding:4px}.chm{margin:8px 0;padding:10px 12px;border-radius:14px;max-width:92%;white-space:pre-wrap;line-height:1.7;word-break:break-word}.chm.u{background:#f3ece6;margin-inline-start:auto;border-bottom-left-radius:4px}.chm.a{background:#fff;border:1px solid #e5ded8;border-bottom-right-radius:4px}.chm img{max-width:120px;max-height:120px;border-radius:8px;margin:4px 4px 0 0}.chm .hd{color:#7c3f1d;font-size:13px;margin-bottom:6px}.chp{border-top:1px solid #e5ded8;margin-top:10px;padding-top:8px}.chp .pc{background:#faf7f2;border-radius:10px;padding:8px;margin:6px 0;font-size:14px}.chp .pc b{display:block}.chp .pc .o{color:#a33;text-decoration:line-through;word-break:break-word}.chp .pc .n{color:#157a3c;word-break:break-word}.chb{display:flex;gap:8px;position:sticky;bottom:0;background:#fff;padding:8px 0;align-items:flex-end}.chb textarea{flex:1;min-height:44px;max-height:120px;font-size:16px;padding:10px;border-radius:12px;border:1px solid #ddd;font-family:inherit}.chb button{min-width:48px;height:48px;font-size:20px;border-radius:12px}.chb .rec{background:#c0392b;color:#fff}.cha{display:flex;gap:6px;flex-wrap:wrap}.cha span{background:#eee;border-radius:10px;padding:4px 10px;font-size:13px}";document.head.appendChild(st);
var ak={set_price:"السعر قبل الخصم",set_sale_price:"سعر البيع",set_stock:"الكمية",set_listed:"إظهار/إخفاء",set_name:"الاسم",set_description:"الوصف",set_category:"القسم"};
function shrink(file){return new Promise(function(res,rej){var im=new Image(),u=URL.createObjectURL(file);im.onload=function(){var s=Math.min(1,1280/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res({m:"image/jpeg",d:c.toDataURL("image/jpeg",.82).split(",")[1],u:c.toDataURL("image/jpeg",.5)})};im.onerror=function(){rej(new Error("صورة غير مدعومة"))};im.src=u})}
function b64(blob){return new Promise(function(res){var r=new FileReader();r.onload=function(){res(String(r.result).split(",")[1])};r.readAsDataURL(blob)})}
V.aimgr=async function(){
 var v=$("view"),hist=[],files=[],rec=null,chunks=[],busy=false;
 v.innerHTML='<div class="box"><h3>مدير المتجر الذكي (شات)</h3><p class="hint">اكتب أو سجّل رسالة صوتية أو ابعت صورة. بيجاوب من بيانات المتجر الحقيقية، وبيقترح تعديلات (أسعار، كميات، إظهار/إخفاء، أسماء، أوصاف، أقسام). أي تعديل بيتعرض الأول بالقيمة القديمة والجديدة ومش بيتنفذ غير لما تضغط "موافق، نفّذ"، وتقدر تتراجع عنه. مش بيحذف حاجة.</p><div id="ch_l"></div><div class="cha" id="ch_a"></div><div class="chb"><button type="button" class="gray" id="ch_img" title="صورة">📷</button><button type="button" class="gray" id="ch_mic" title="تسجيل صوتي">🎤</button><textarea id="ch_i" rows="1" placeholder="اكتب رسالتك"></textarea><button type="button" id="ch_s">إرسال</button></div><input type="file" id="ch_f" accept="image/*" multiple style="display:none"></div>';
 var L=$("ch_l");
 function add(who,html){var d=document.createElement("div");d.className="chm "+who;d.innerHTML=html;L.appendChild(d);L.scrollTop=1e6;return d}
 function chips(){$("ch_a").innerHTML=files.map(function(f,i){return '<span>'+(f.m.indexOf("audio")===0?"🎤 رسالة صوتية":"📷 صورة "+(i+1))+' <a href="#" data-x="'+i+'">x</a></span>'}).join("");$("ch_a").querySelectorAll("[data-x]").forEach(function(a){a.onclick=function(e){e.preventDefault();files.splice(+a.dataset.x,1);chips()}})}
 add("a","أهلاً. اسألني عن المبيعات والمخزون والأسعار، أو اطلب تعديل منتجات. تقدر تبعت صورة أو تسجل رسالة صوتية.");
 $("ch_img").onclick=function(){$("ch_f").click()};
 $("ch_f").onchange=async function(){var fs=Array.from(this.files).slice(0,3);for(var i=0;i<fs.length;i++){if(files.filter(function(x){return x.m.indexOf("image")===0}).length>=3)break;try{files.push(await shrink(fs[i]))}catch(e){alert(e.message)}}this.value="";chips()};
 $("ch_mic").onclick=async function(){var b=this;
  if(rec){rec.stop();return}
  if(!navigator.mediaDevices||!window.MediaRecorder){alert("المتصفح ده مش بيدعم التسجيل الصوتي. اكتب رسالتك.");return}
  try{var s=await navigator.mediaDevices.getUserMedia({audio:true});var mt=["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg"].find(function(t){return MediaRecorder.isTypeSupported(t)})||"";rec=new MediaRecorder(s,mt?{mimeType:mt}:{});chunks=[];
   rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
   rec.onstop=async function(){s.getTracks().forEach(function(t){t.stop()});var blob=new Blob(chunks,{type:rec.mimeType||"audio/webm"});rec=null;b.classList.remove("rec");b.textContent="🎤";
    if(blob.size>6e6){alert("التسجيل طويل. سجل رسالة أقصر.");return}if(blob.size<1500){add("a","التسجيل قصير أوي ومسمعتش حاجة. اضغط 🎤 وتكلم كام ثانية وبعدين اضغط ⏹.");return}
    files=files.filter(function(x){return x.m.indexOf("audio")!==0});files.push({m:(blob.type||"audio/webm").split(";")[0],d:await b64(blob)});chips()};
   rec.start();b.classList.add("rec");b.textContent="⏹"}catch(e){alert("مقدرتش أفتح الميكروفون. اسمح للمتصفح بالميكروفون.")}};
 async function send(){
  if(busy)return;var t=$("ch_i").value.trim();if(!t&&!files.length)return;
  if(rec){rec.stop();await new Promise(function(r){setTimeout(r,600)})}
  busy=true;$("ch_s").disabled=true;var fl=files.slice();files=[];chips();$("ch_i").value="";
  add("u",(fl.filter(function(f){return f.m.indexOf("image")===0}).map(function(f){return '<img src="data:image/jpeg;base64,'+f.d.slice(0,0)+'" alt="">'}).join(""))+(fl.some(function(f){return f.m.indexOf("audio")===0})?"🎤 رسالة صوتية ":"")+esc(t)).querySelectorAll("img").forEach(function(im,i){var imgs=fl.filter(function(f){return f.m.indexOf("image")===0});if(imgs[i])im.src=imgs[i].u});
  var w=add("a","بيفكر...");var r;
  try{var q=await sb.rpc("ai_chat_ask",{p_msg:t,p_hist:hist.slice(-8),p_files:fl.map(function(f){return{m:f.m,d:f.d}})});if(q.error)throw q.error;r=q.data}catch(e){w.textContent="خطأ: "+(e.message||e);busy=false;$("ch_s").disabled=false;return}
  hist.push({r:"u",t:(r.heard?r.heard+" ":"")+t},{r:"a",t:r.answer||""});
  var h=(r.heard?'<div class="hd">🎤 سمعت: '+esc(r.heard)+'</div>':'')+esc(r.answer||"");
  if(r.proposals&&r.proposals.length){h+='<div class="chp"><b>تغييرات مقترحة ('+r.proposals.length+'). لسه ما اتنفذتش:</b>'+r.proposals.map(function(p){return '<div class="pc"><b>'+esc(p.name)+' - '+esc(ak[p.action]||p.action)+'</b><div class="o">'+esc(p.old||"(فاضي)")+'</div><div class="n">'+esc(p.new===""?"(إزالة)":p.new)+'</div>'+(p.reason?'<small>'+esc(p.reason)+'</small>':'')+'</div>'}).join("")+'<div class="chb" style="position:static"><button type="button" data-ap="'+esc(r.batch)+'" style="flex:1;font-size:16px">موافق، نفّذ</button><button type="button" class="gray" data-rj="'+esc(r.batch)+'" style="flex:1;font-size:16px">رفض</button></div><div class="am_m"></div></div>'}
  w.innerHTML=h;var m=w.querySelector(".am_m"),ap=w.querySelector("[data-ap]"),rj=w.querySelector("[data-rj]");
  if(ap){ap.onclick=async function(){ap.disabled=rj.disabled=true;var x=await sb.rpc("ai_chat_apply",{p_batch:r.batch});if(x.error){m.textContent="خطأ: "+x.error.message;return}m.innerHTML='تم تنفيذ '+x.data.applied+' تغيير'+(x.data.skipped?' (وتخطي '+x.data.skipped+')':'')+'. <button class="sm gray" type="button">تراجع</button>';var u=m.querySelector("button");u.onclick=async function(){u.disabled=true;var y=await sb.rpc("ai_chat_undo",{p_batch:r.batch});m.textContent=y.error?"خطأ: "+y.error.message:"تم التراجع عن "+y.data.undone}};
   rj.onclick=async function(){ap.disabled=rj.disabled=true;await sb.rpc("ai_mgr_reject",{p_batch:r.batch});m.textContent="اترفض"}}
  busy=false;$("ch_s").disabled=false;L.scrollTop=1e6};
 $("ch_s").onclick=send;$("ch_i").onkeydown=function(e){if(e.key==="Enter"&&!e.shiftKey&&window.innerWidth>700){e.preventDefault();send()}};
};
})();
