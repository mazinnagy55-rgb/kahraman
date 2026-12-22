const $=id=>document.getElementById(id);
const root=document.documentElement;

// الوضع الليلي / النهاري
try{const t=localStorage.getItem("theme");if(t)root.dataset.theme=t;else if(matchMedia("(prefers-color-scheme: dark)").matches)root.dataset.theme="dark"}catch(e){}
function paintTheme(){const b=$("theme");if(b)b.textContent=root.dataset.theme==="dark"?"نهاري":"ليلي"}
paintTheme();
if($("theme"))$("theme").onclick=()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("theme",root.dataset.theme)}catch(e){}paintTheme()};

// شاشة التحميل
const hideLoader=()=>{const l=$("loader");if(l){l.classList.add("hide");setTimeout(()=>l.remove(),500)}};
addEventListener("load",hideLoader);setTimeout(hideLoader,3000);

// قائمة الموبايل
if($("menu"))$("menu").onclick=()=>{const n=$("nav");const o=n.classList.toggle("open");$("menu").setAttribute("aria-expanded",o)};
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>$("nav").classList.remove("open")));

// ظهور تدريجي أثناء التمرير
const io="IntersectionObserver"in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12}):null;
document.querySelectorAll(".rv").forEach(el=>io?io.observe(el):el.classList.add("in"));

// المنتجات والسلة
if($("list")){
const PHONE="201118590775";
const P=[
{n:"عسل صدر جبل",s:"500 جرام",p:300,img:"img/jar.jpg"},
{n:"عسل برسيم",s:"500 جرام",p:300,img:"img/jar.jpg"},
{n:"عسل حبة البركة",s:"500 جرام",p:300,img:"img/jar.jpg"},
{n:"عسل موالح",s:"500 جرام",p:300,img:"img/jar.jpg"},
{n:"عسل كشميري",s:"500 جرام",p:300,img:"img/jar.jpg"},
{n:"شمع عسل",s:"1000 جرام",p:900,img:"img/wax.jpg"}];
let c={};try{c=JSON.parse(localStorage.getItem("cart3"))||{}}catch(e){}
$("list").innerHTML=P.map((p,i)=>`<article class="p rv"><img class="pic" loading="lazy" src="${p.img}" alt="${p.n} ${p.s}" data-open="${i}"><h3>${p.n}</h3><div class="sz">${p.s}</div><div class="price">${p.p} ج.م</div><div class="acts"><button class="gold" data-i="${i}" data-d="1">أضف للسلة</button><button class="icon" data-open="${i}">التفاصيل</button></div></article>`).join("");
document.querySelectorAll("#list .rv").forEach(el=>io?io.observe(el):el.classList.add("in"));
const total=()=>P.reduce((s,p,i)=>s+p.p*(c[i]||0),0);
function draw(){
const k=Object.keys(c).filter(i=>P[i]&&c[i]>0);
$("items").innerHTML=k.length?k.map(i=>`<div class="row"><span>${P[i].n} (${P[i].s})</span><span><button data-i="${i}" data-d="1" aria-label="زيادة">+</button> ${c[i]} <button data-i="${i}" data-d="-1" aria-label="إنقاص">−</button></span><b>${P[i].p*c[i]} ج.م</b></div>`).join("")+`<div class="row"><b>الإجمالي</b><b>${total()} ج.م</b></div>`:"<p>السلة فارغة. أضف منتجًا من القائمة.</p>";
const n=k.reduce((s,i)=>s+c[i],0);
$("top").textContent=`السلة (${n})`;$("bar").hidden=!n;$("bar").textContent=`عرض السلة (${n}) — ${total()} ج.م`;
try{localStorage.setItem("cart3",JSON.stringify(c))}catch(e){}
}
const dlg=$("dlg");
document.addEventListener("click",e=>{
const o=e.target.closest("[data-open]");
if(o){const p=P[o.dataset.open],i=o.dataset.open;$("dbody").innerHTML=`<img src="${p.img}" alt="${p.n}"><div class="in"><h3>${p.n}</h3><div>${p.s}</div><div class="price">${p.p} ج.م</div><p>${p.n} بعبوة ${p.s}. للاستفسار عن المصدر أو طريقة التخزين راسلنا على واتساب.</p><button class="gold" data-i="${i}" data-d="1" data-close="1">أضف للسلة</button><button class="icon" data-close="1">إغلاق</button></div>`;dlg.showModal?dlg.showModal():dlg.setAttribute("open","");return}
const b=e.target.closest("[data-i]");
if(b){const i=b.dataset.i;c[i]=Math.max(0,(c[i]||0)+ +b.dataset.d);$("msg").textContent="";
if(b.closest(".p")){const t=b.textContent;b.textContent="تمت الإضافة";setTimeout(()=>b.textContent=t,1200)}
if(b.dataset.close&&dlg.close)dlg.close();draw();return}
if(e.target.closest("[data-close]")&&dlg.close)dlg.close();
else if(e.target===dlg&&dlg.close)dlg.close();
});
$("send").onclick=()=>{
const k=Object.keys(c).filter(i=>P[i]&&c[i]>0),n=$("name").value.trim(),a=$("addr").value.trim(),m=$("msg");
if(!k.length||!n||!a){m.textContent="أضف منتجًا واكتب الاسم والعنوان ورقم الهاتف.";return}
const t="طلب جديد من موقع كهرمان:\n"+k.map(i=>`${P[i].n} (${P[i].s}) × ${c[i]}`).join("\n")+`\nالإجمالي: ${total()} ج.م\nالاسم: ${n}\nالعنوان والهاتف: ${a}`;
m.innerHTML=`<a class="btn green" target="_blank" rel="noopener" href="https://wa.me/${PHONE}?text=${encodeURIComponent(t)}">افتح واتساب لإرسال الطلب</a>`;
};
draw();
}
