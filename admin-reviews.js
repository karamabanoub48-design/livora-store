(function(){
if(typeof NAV==="undefined"||typeof V==="undefined")return;
NAV.splice(Math.max(1,NAV.findIndex(function(n){return n[0]==="orders"})+1),0,["reviews","التقييمات"]);
AREA.reviews="reviews";
IC.reviews='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>';
var st=document.createElement("style");st.textContent=".rvc{background:#fff;border:1px solid #e5ded8;border-radius:12px;padding:12px;margin:10px 0}.rvc .r3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;margin:8px 0}.rvc .r3 div{background:#faf7f2;border-radius:8px;padding:6px;font-size:13px}.rvc .r3 b{display:block;color:#f5a623;font-size:17px;letter-spacing:1px}.rvc .acts{display:flex;gap:8px;margin-top:10px}.rvc .acts button{flex:1;padding:12px;font-size:16px}.rvc .cm{white-space:pre-wrap;margin:6px 0}.rvtabs{display:flex;gap:8px;margin:8px 0}.rvtabs button{flex:1;padding:12px;font-size:16px}";document.head.appendChild(st);
var stars=function(n){return "★".repeat(n)+"☆".repeat(5-n)};
V.reviews=async function(){
 var v=$("view");v.innerHTML='<div class="box skel"></div>';
 var res=await sb.from("reviews").select("*").order("created_at",{ascending:false}).limit(500);
 if(res.error){v.innerHTML='<div class="box">خطأ: '+esc(res.error.message)+'</div>';return}
 var rows=res.data||[];var names={};
 var pr=await sb.from("products").select("id,name").in("id",Array.from(new Set(rows.map(function(r){return r.product_id}).filter(Boolean))).slice(0,200));
 (pr.data||[]).forEach(function(p){names[p.id]=p.name});
 var tab=window.__rvTab||"pending";
 var pend=rows.filter(function(r){return r.status==="pending"}),appr=rows.filter(function(r){return r.status==="approved"});
 var avg=function(a,k){return a.length?(a.reduce(function(s,r){return s+r[k]},0)/a.length).toFixed(1):"-"};
 var list=tab==="pending"?pend:appr;
 v.innerHTML='<div class="box"><h3>التقييمات</h3><p class="hint">العميل بيقيّم المنتج والأسعار والموقع. التقييم الجديد مش بيظهر للزوار غير لما تضغط "إبقاء ونشر". "حذف" بيمسحه نهائيا. المتوسط على صفحة المنتج بيحسب من التقييمات المنشورة بس.</p><div class="stat"><div>بانتظار قرارك<b>'+pend.length+'</b></div><div>منشورة<b>'+appr.length+'</b></div><div>متوسط المنتجات<b>'+avg(appr,"r_product")+'</b></div><div>متوسط الأسعار<b>'+avg(appr,"r_price")+'</b></div><div>متوسط الموقع<b>'+avg(appr,"r_site")+'</b></div></div></div>'+
 '<div class="rvtabs"><button type="button" class="'+(tab==="pending"?"":"gray")+'" data-t="pending">بانتظار قرارك ('+pend.length+')</button><button type="button" class="'+(tab==="approved"?"":"gray")+'" data-t="approved">المنشورة ('+appr.length+')</button></div>'+
 (list.length?list.map(function(r){return '<div class="rvc"><b>'+esc(names[r.product_id]||"منتج محذوف")+'</b> <small dir="ltr">'+esc(new Date(r.created_at).toLocaleString("en-GB"))+'</small><div class="r3"><div>المنتج<b>'+stars(r.r_product)+'</b></div><div>الأسعار<b>'+stars(r.r_price)+'</b></div><div>الموقع<b>'+stars(r.r_site)+'</b></div></div><div>'+(r.name?esc(r.name):"عميل بدون اسم")+'</div>'+(r.comment?'<div class="cm">'+esc(r.comment)+'</div>':'')+'<div class="acts">'+(r.status==="pending"?'<button type="button" data-a="ok:'+r.id+'">إبقاء ونشر</button>':'<button type="button" class="gray" data-a="hide:'+r.id+'">إخفاء</button>')+'<button type="button" class="red" data-a="del:'+r.id+'">حذف</button></div></div>'}).join(""):'<div class="box"><p>مفيش تقييمات هنا.</p></div>');
 v.querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){window.__rvTab=b.dataset.t;V.reviews()}});
 v.querySelectorAll("[data-a]").forEach(function(b){b.onclick=async function(){var p=b.dataset.a.split(":"),a=p[0],id=p[1];
  if(a==="del"&&!confirm("حذف التقييم نهائيا؟"))return;b.disabled=true;var e;
  if(a==="del")e=(await sb.from("reviews").delete().eq("id",id)).error;else e=(await sb.from("reviews").update({status:a==="ok"?"approved":"pending"}).eq("id",id)).error;
  if(e){alert("خطأ: "+e.message);b.disabled=false;return}V.reviews()}});
};
})();
