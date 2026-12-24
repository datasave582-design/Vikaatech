
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {initializeAppCheck,ReCaptchaV3Provider} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";
import {getFirestore,doc,getDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const app=initializeApp({apiKey:"AIzaSyD8G0mZYv76GbtJUth_bS_sL2h7Wza098U",authDomain:"vikaatech-7a6c8.firebaseapp.com",projectId:"vikaatech-7a6c8",storageBucket:"vikaatech-7a6c8.firebasestorage.app",messagingSenderId:"893622934173",appId:"1:893622934173:web:d83be7ba30ca7e47c3d274",measurementId:"G-9371BRMG82"});
// App Check blocks scripts/bots that call your database directly. Enable it in Firebase Console, then paste the reCAPTCHA v3 site key here.
const APPCHECK_SITE_KEY="";
if(APPCHECK_SITE_KEY)initializeAppCheck(app,{provider:new ReCaptchaV3Provider(APPCHECK_SITE_KEY),isTokenAutoRefreshEnabled:true});
const db=getFirestore(app);
let NUM="919193238838";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const wire=()=>document.querySelectorAll("[data-wa]").forEach(a=>{a.href="https://wa.me/"+NUM+"?text="+encodeURIComponent(a.dataset.wa);a.target="_blank";a.rel="noopener"});
wire();$("#y").textContent=new Date().getFullYear();
$("#fgo").onclick=()=>{const n=$("#fn").value.trim(),b=$("#fb").value.trim(),p=$("#fp").value.replace(/\D/g,"");
  if(!n||!b){alert("Please enter your name and business name.");return}
  const t=`Hello VikaaTech, I would like a free preview.\nName: ${n}\nBusiness: ${b}${p?"\nMobile: "+p:""}`;
  window.open("https://wa.me/"+NUM+"?text="+encodeURIComponent(t),"_blank","noopener")};

// Live site details (Admin -> Website)
try{const s=await getDoc(doc(db,"config","site"));if(s.exists()){const d=s.data();
  if(d.headline)$("#hh").innerHTML=esc(d.headline).replace(/\*(.+?)\*/g,"<em>$1</em>");
  if(d.sub)$("#hp").textContent=d.sub;
  if(d.address){$("#ad").textContent=d.address;$("#dr").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(d.address)}
  if(/^\d{11,15}$/.test(d.whatsapp||"")){NUM=d.whatsapp;wire()}
  if(d.phone){const c=$("#cl");c.href="tel:"+d.phone;c.style.display=""}
  const rows=t=>String(t||"").split("\n").map(l=>l.split("|").map(x=>x.trim())).filter(r=>r[0]);
  const ok=u=>/^(\/|https?:\/\/)/i.test(u||"");
  const ex=rows(d.examples).filter(r=>ok(r[2]));
  if(ex.length){$("#exg").innerHTML=ex.map(r=>`<a class="card ex" target="_blank" rel="noopener" href="${esc(r[2])}"><svg class="ic" style="color:var(--brand);font-size:24px"><use href="/icons.svg#i-store"/></svg><h3>${esc(r[0])}</h3><p>${esc(r[1]||"")}</p><span class="go">View page</span></a>`).join("");$("#examples").style.display=""}
  const ts=rows(d.testimonials).filter(r=>r[2]);
  if(ts.length){$("#tsg").innerHTML=ts.map(r=>`<div class="card"><p class="q">“${esc(r[2])}”</p><p class="who">${esc(r[0])}${r[1]?", "+esc(r[1]):""}</p></div>`).join("");$("#testi").style.display=""}
}}catch(e){}

// Live plans (Admin -> Plans). If they cannot be loaded, the standard packages below are shown so every price card is always visible.
const STD={basic:{name:"Simple",price:1500,years:3,links:8,products:100,upi:false,orders:false,units:false,delivery:false,booking:false,token:false,dynamicQr:true,menu:true}, business:{name:"Business",price:3000,years:3,links:15,products:200,upi:true,orders:true,units:true,delivery:false,booking:false,token:false,dynamicQr:true,menu:true,popular:true}, salon:{name:"Clinic, Salon, Gym & Coaching",price:4000,years:3,links:15,products:100,upi:true,orders:false,units:false,delivery:false,booking:true,token:true,dynamicQr:true,menu:true}, diamond:{name:"Diamond",price:6000,years:3,links:25,products:300,upi:true,orders:true,units:true,delivery:true,booking:true,token:true,dynamicQr:true,menu:true}};
let PL=STD;
try{const s=await getDoc(doc(db,"config","plans"));if(s.exists()){const saved=s.data(),P={basic:{...STD.basic,...(saved.basic||{})}};for(const k in saved)if(k!=="basic"&&saved[k]&&typeof saved[k]==="object")P[k]={...STD.basic,upi:false,orders:false,units:false,delivery:false,booking:false,token:false,...saved[k]};PL=P}}catch(e){}
{const ks=Object.keys(PL).filter(k=>!PL[k].hide).sort((a,b)=>(+PL[a].price||0)-(+PL[b].price||0));
 if(ks.length)$("#pl").innerHTML=ks.map(k=>{const p=PL[k],li=(ok,t)=>`<li class="${ok?"":"no"}">${esc(t)}</li>`,y=+p.years;
  return `<div class="card plan${p.popular?" pop":""}">${p.popular?'<span class="tag">Most popular</span>':""}<h3>${esc(p.name)}</h3><div class="price">₹${(+p.price||0).toLocaleString("en-IN")} <small>/ ${y>0?y+" "+(y>1?"years":"year")+" validity":"Lifetime access"}</small></div>
  <ul>${li(true,"Free logo and cover photo design")}${li(true,(+p.links||0)+" links (Google review, social, WhatsApp)")}${li(p.products>0,p.products>0?p.products+" products / menu items":"Products and menu")}${li(p.menu!==false,"Menu poster (View Menu button)")}${li(true,"NFC card link (same link as QR)")}${li(p.dynamicQr!==false,"Dynamic QR (change destination anytime)")}${li(!!p.upi,"UPI payment QR")}${li(!!p.orders,"Customer orders and status")}${li(!!p.units,"Sell by kg, gram or piece")}${li(!!p.delivery,"Home delivery radius and customer location")}${li(!!p.booking,"Online appointment booking (salon, clinic)")}${li(!!p.token,"Slot, token queue and reports")}</ul>
  <a class="btn${p.popular?"":" sec"}" data-wa="Hello VikaaTech, I would like to know more about the ${esc(p.name).replace(/&amp;/g,"&")} plan.">Choose ${esc(p.name)}</a></div>`}).join("");
 wire()}
