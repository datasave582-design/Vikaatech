
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithPopup,signInWithRedirect,getRedirectResult,GoogleAuthProvider,signInWithEmailAndPassword,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {initializeAppCheck,ReCaptchaV3Provider} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";
import {getFirestore,doc,getDoc,updateDoc,deleteDoc,collection,getDocs,addDoc,setDoc,collectionGroup,query,where,orderBy,limit,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ====== Firebase config (same as index.html) ======
// Google sign-in is most reliable when the sign-in handler is served from the site's own domain. That only exists
// when the domain is connected to Firebase Hosting, so we check for it. Otherwise Firebase's default domain is used.
const SAME_ORIGIN_AUTH=false; // false = site on Hostinger / any normal hosting. Set true only if the domain is connected to Firebase Hosting.
let ON_FIREBASE_HOSTING=false;
if(SAME_ORIGIN_AUTH&&!/(^|\.)(web\.app|firebaseapp\.com)$|^(localhost|127\.0\.0\.1)$/.test(location.hostname)){try{const r=await fetch("/__/firebase/init.json",{cache:"no-store"});const j=r.ok?await r.json():null;ON_FIREBASE_HOSTING=!!(j&&j.projectId)}catch(e){}}
const AUTH_DOMAIN=ON_FIREBASE_HOSTING?location.host:"vikaatech-7a6c8.firebaseapp.com";
const firebaseConfig={apiKey:"AIzaSyD8G0mZYv76GbtJUth_bS_sL2h7Wza098U",authDomain:AUTH_DOMAIN,projectId:"vikaatech-7a6c8",storageBucket:"vikaatech-7a6c8.firebasestorage.app",messagingSenderId:"893622934173",appId:"1:893622934173:web:d83be7ba30ca7e47c3d274",measurementId:"G-9371BRMG82"};
// ==================================================

const app=initializeApp(firebaseConfig);
// App Check blocks scripts/bots that call your database directly. Enable it in Firebase Console, then paste the reCAPTCHA v3 site key here.
const APPCHECK_SITE_KEY="";
if(APPCHECK_SITE_KEY)initializeAppCheck(app,{provider:new ReCaptchaV3Provider(APPCHECK_SITE_KEY),isTokenAutoRefreshEnabled:true});
const auth=getAuth(app),db=getFirestore(app);
const googleLogin=async()=>{const p=new GoogleAuthProvider();try{return await signInWithPopup(auth,p)}catch(e){if(["auth/popup-blocked","auth/operation-not-supported-in-this-environment"].includes(e.code))return signInWithRedirect(auth,p);throw e}};
getRedirectResult(auth).catch(()=>{});
const RESERVED=["admin","app","api","www","login","logout","shop","shops","index","vikaatech","vikaa","support","official","help","static","assets","js","css","icons","theme"];
// Auto log-out after 30 minutes without activity
let idle;const bump=()=>{clearTimeout(idle);idle=setTimeout(()=>signOut(auth),30*60*1000)};["click","keydown","touchstart"].forEach(e=>addEventListener(e,bump));bump();
// Leave empty to use whatever domain the site is opened on. When you get your own domain, put it here, e.g. "https://vikaatech.in"
const SITE_URL="";
const BASE_URL=SITE_URL||location.origin;
const $=s=>document.querySelector(s),root=$("#app");
const I=n=>`<svg class="ic"><use href="/icons.svg#i-${n}"/></svg>`;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const slugify=s=>String(s||"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40);
const CATS=["Retail Shop","Restaurant / Sweet Shop","Clinic","Dental Clinic","Hospital","Diagnostic Lab","Salon","Spa / Beauty Parlour","Gym","Yoga / Dance Class","Coaching Centre","Tuition / Study Centre","School","Hotel","Service Provider","Other"];
const TYPE=c=>{c=String(c||"");if(/clinic|hospital|doctor|dental|diagnostic|pathology|\blab\b|nursing|physio/i.test(c))return"clinic";if(/salon|\bspa\b|beauty|parlou?r|barber|makeup/i.test(c))return"salon";if(/gym|fitness|yoga|dance|zumba|crossfit|sports|swimming|martial/i.test(c))return"gym";if(/coaching|school|tuition|academy|institute|study|college|training/i.test(c))return"coach";if(/service/i.test(c))return"service";return"shop"};
const CATHELP={clinic:"Clinic page: doctors with fees, Book appointment, today's token queue, reports and patient records. Needs a plan with Booking ON (and Token ON for queue, reports and patients).",salon:"Salon page: services with prices and stylists, customers can pick several services, queue, reports and client records. Needs a plan with Booking ON (Token ON for queue and reports).",gym:"Gym page: membership plans and classes, Book free trial, member list and reports. Needs a plan with Booking ON.",coach:"Coaching page: courses and demo classes, Book demo class, student list and reports. Needs a plan with Booking ON.",service:"Service page: services with charges, Book a visit, customer records. Needs a plan with Booking ON.",shop:"Shop / restaurant page: products or menu, orders, home delivery and UPI. Booking is optional."};
const autoTok=(plan,cat)=>!!((planCfg[plan]||{}).token&&["clinic","salon"].includes(TYPE(cat)));
const LTYPES=["Google Review","WhatsApp","Instagram","Facebook","YouTube","Website","Google Maps","Phone Call","Email","UPI Payment","Product Catalogue","Menu","Online Order","Other"];
const DAYNAMES=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const provKey=r=>{const a=String(r).toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,12);return a||Array.from(String(r)).reduce((x,c)=>(x*31+c.codePointAt(0))>>>0,7).toString(36).slice(0,10)};
const parseLoc=t=>{t=String(t||"").trim();const N="(-?\\d{1,3}(?:\\.\\d+)?)";const m=t.match(new RegExp("!3d"+N+"!4d"+N))||t.match(new RegExp("@"+N+",\\s*"+N))||t.match(new RegExp("[?&](?:q|query|ll|destination)="+N+"(?:,|%2C)\\s*"+N,"i"))||t.match(new RegExp("^"+N+"\\s*[, ]\\s*"+N+"$"));if(!m)return null;const la=+m[1],lo=+m[2];return Math.abs(la)<=90&&Math.abs(lo)<=180?{lat:Math.round(la*1e6)/1e6,lng:Math.round(lo*1e6)/1e6}:null};
const FIELDS=[["name","Business name"],["owner","Owner name"],["mobile","Mobile"],["whatsapp","WhatsApp (91XXXXXXXXXX)"],["address","Address"],["open","Opens","time"],["close","Closes","time"],["expiresAt","Plan expiry","date"],["maps","Google Maps link"]];
const msg=(t,ok)=>{const m=$("#msg");if(m){m.textContent=t;m.className="msg"+(ok?" ok":"");m.style.display="block";scrollTo(0,0)}};
let me,all=[],reqs=[],filt={q:"",s:"all"};

async function log(action,slug,extra){try{await addDoc(collection(db,"auditLogs"),{adminUid:me.uid,adminEmail:me.email||"",action,slug:slug||"",extra:extra||"",at:serverTimestamp()})}catch(e){}}

function login(note){
  root.innerHTML=`<div class="top"><span class="t"><span class="logo">Vikaa<span>Tech</span></span><small>Admin</small></span></div><div class="w" style="max-width:440px"><div class="card"><h2>Admin login</h2>${note?`<div class="msg" style="display:block">${esc(note)}</div>`:""}<div id="msg" class="msg"></div>
  <button class="block" id="gg">Continue with Google</button><p class="small" style="text-align:center">If Google does not open on your phone, log in with email and password below.</p>
  <label for="em">Email</label><input id="em" type="email"><label for="pw">Password</label><input id="pw" type="password"><button id="li" class="block">Log in</button></div></div>`;
  const AE={"auth/popup-closed-by-user":"The Google window closed before sign-in finished. Tap Continue with Google and try again, or log in with email and password.","auth/popup-blocked":"The browser blocked the Google window. Allow pop-ups for this site and try again.","auth/unauthorized-domain":"This domain is not authorized. Add it in Firebase Console > Authentication > Settings > Authorized domains.","auth/invalid-credential":"Incorrect email or password.","auth/wrong-password":"Incorrect email or password.","auth/user-not-found":"No account found for this email.","auth/network-request-failed":"Network problem. Check your internet and try again."};
  const run=async f=>{try{await f()}catch(e){msg(AE[e.code]||e.code||e.message)}};
  $("#gg").onclick=()=>run(()=>googleLogin());
  $("#li").onclick=()=>run(()=>signInWithEmailAndPassword(auth,$("#em").value.trim(),$("#pw").value));
}

async function load(){const s=await getDocs(collection(db,"businesses"));all=s.docs.map(d=>({id:d.id,...d.data()}))}
async function loadReqs(){const s=await getDocs(collection(db,"pageRequests"));reqs=s.docs.map(d=>({uid:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0))}
const pendingCount=()=>reqs.filter(r=>r.status==="pending").length;

function shell(inner,tab){
  const T=[["requests","Requests"],["shops","Shops"],["add","Add shop"],["plans","Plans"],["website","Website"],["logs","Logs"]],pc=pendingCount();
  root.innerHTML=`<div class="top"><span class="t"><span class="logo">Vikaa<span>Tech</span></span><small>Admin</small></span><button class="light sm" id="lo">Log out</button></div><div class="w"><div id="msg" class="msg"></div>
  <div class="tabs">${T.map(([k,l])=>`<button class="${tab===k?"":"sec"}" data-tab="${k}">${l}${k==="requests"&&pc?`<span class="cnt">${pc}</span>`:""}</button>`).join("")}</div>${inner}</div>`;
  $("#lo").onclick=()=>signOut(auth);
  const F={requests,shops:list,add:addShop,orders,plans,website,logs};
  document.querySelectorAll("[data-tab]").forEach(x=>x.onclick=()=>F[x.dataset.tab]());
}

// ---------- Page requests ----------
async function requests(){
  try{await loadReqs()}catch(e){shell(`<div class="card">Could not load requests: ${esc(e.code)}</div>`,"requests");return}
  if(!all.length)try{await load()}catch(e){}
  const fmt=t=>t&&t.toDate?t.toDate().toLocaleString("en-IN",{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit"}):"";
  const kv=(k,v)=>v?`<span>${k}</span><div>${esc(v)}</div>`:"";
  const pls=Object.keys(planCfg);
  const card=r=>`<div class="req" data-uid="${esc(r.uid)}"><div class="row" style="justify-content:space-between"><b style="font-size:16px">${esc(r.name)}</b><span class="badge ${esc(r.status)}" style="flex:none">${esc(r.status)}</span></div>
    <div class="kv">${kv("Owner",r.owner)}${kv("Mobile",r.mobile)}${kv("WhatsApp",r.whatsapp)}${kv("Email",r.email)}${kv("Category",r.category)}${kv("Address",r.address)}${kv("Description",r.description)}${kv("Message",r.note)}${kv("Requested URL","/shop/"+r.slug)}${kv("Sent",fmt(r.createdAt))}${r.status==="rejected"?kv("Reason",r.adminNote):""}${r.status==="approved"?kv("Published as","/shop/"+r.slug):""}</div>
    ${r.status==="approved"?`<div class="row"><a class="btn sec" target="_blank" href="/shop/${esc(r.slug)}">Open page</a>${r.whatsapp?`<a class="btn sec" target="_blank" rel="noopener" href="https://wa.me/${esc(r.whatsapp)}">${I("chat")} WhatsApp owner</a>`:""}</div>`:
    `<div class="row"><div><label>Page URL</label><input class="rs" value="${esc(r.slug)}" maxlength="40"></div><div><label>Plan</label><select class="rp">${pls.map(p=>`<option value="${esc(p)}">${esc(p)} – ${esc(planCfg[p].name)}</option>`).join("")}</select></div></div>
    <label>Reason (only needed when rejecting)</label><input class="rn" placeholder="e.g. Please add a valid mobile number">
    <div class="row"><button class="ap">${I("check")} Approve and publish</button><button class="danger rj">${I("x")} Reject</button>${r.whatsapp?`<a class="btn sec" target="_blank" rel="noopener" href="https://wa.me/${esc(r.whatsapp)}">${I("chat")} WhatsApp</a>`:""}</div>`}
    <div style="margin-top:10px"><button class="sec sm dr">Delete request</button></div></div>`;
  shell(`<h2>Page requests</h2>${reqs.map(card).join("")||'<div class="card small">No requests yet. When a business owner sends a request, it will appear here.</div>'}`,"requests");
  const find=x=>reqs.find(r=>r.uid===x.closest(".req").dataset.uid),box=x=>x.closest(".req");
  document.querySelectorAll(".ap").forEach(x=>x.onclick=async()=>{
    const r=find(x),b=box(x),slug=slugify(b.querySelector(".rs").value),plan=b.querySelector(".rp").value;
    if(slug.length<3)return msg("The page URL must be at least 3 characters.");
    if(RESERVED.includes(slug))return msg("That URL is reserved. Choose another URL.");
    x.disabled=true;
    try{
      if((await getDoc(doc(db,"businesses",slug))).exists()){x.disabled=false;return msg("The URL /shop/"+slug+" is already used. Choose another URL.")}
      await setDoc(doc(db,"businesses",slug),{name:r.name,category:r.category||CATS[0],owner:r.owner||"",mobile:r.mobile||"",whatsapp:r.whatsapp||"",address:r.address||"",open:"09:00",close:"21:00",maps:"",description:r.description||"",logo:"",banner:"",upi:"",links:[],products:[],ownerUid:r.uid,status:"active",visits:0,nfcVisits:0,qrVisits:0,plan,...(autoTok(plan,r.category||CATS[0])?{tokenOn:true}:{}),...(+(planCfg[plan]||{}).years>0?{expiresAt:(d=>{d.setFullYear(d.getFullYear()+(+planCfg[plan].years));return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")})(new Date())}:{}),createdAt:serverTimestamp()});
      await updateDoc(doc(db,"pageRequests",r.uid),{status:"approved",slug,adminNote:"",reviewedAt:serverTimestamp()});
      all=[];await log("request approved",slug,plan);await requests();msg("Approved. /shop/"+slug+" is live and the owner can now log in to edit it.",1);
    }catch(e){x.disabled=false;msg("Could not approve: "+e.code)}
  });
  document.querySelectorAll(".rj").forEach(x=>x.onclick=async()=>{
    const r=find(x),why=box(x).querySelector(".rn").value.trim();
    if(!why)return msg("Add a short reason so the owner knows what to fix.");
    try{await updateDoc(doc(db,"pageRequests",r.uid),{status:"rejected",adminNote:why,reviewedAt:serverTimestamp()});await log("request rejected",r.slug,why);await requests();msg("Request rejected. The owner can see your reason and resubmit.",1)}
    catch(e){msg("Could not reject: "+e.code)}
  });
  document.querySelectorAll(".dr").forEach(x=>x.onclick=async()=>{
    const r=find(x);if(!confirm("Delete this request permanently?"))return;
    try{await deleteDoc(doc(db,"pageRequests",r.uid));await log("request deleted",r.slug);await requests()}catch(e){msg("Could not delete: "+e.code)}
  });
}

// ---------- Shops ----------
async function addShop(){
  const pls=Object.keys(planCfg);
  shell(`<div class="card"><h2>Add a shop, clinic or salon</h2><p class="small">Create a page yourself, without waiting for the owner's request. Manage it later from Shops, then Manage.</p>
  <label>Business name *</label><input id="an" maxlength="80">
  <label>Category</label><select id="ac">${CATS.map(c=>`<option>${esc(c)}</option>`).join("")}</select><p class="small" id="ach">${esc(CATHELP[TYPE(CATS[0])])}</p>
  <label>Owner name</label><input id="ao" maxlength="60">
  <label>Owner login email (optional)</label><input id="aoe2" type="email" inputmode="email" maxlength="120" autocomplete="off" placeholder="doctor@gmail.com"><p class="small">When the owner logs in with this email at <b>${location.origin}/app.html</b>, this shop opens for them.</p>
  <label>Mobile</label><input id="am" maxlength="20" inputmode="tel">
  <label>WhatsApp (91XXXXXXXXXX)</label><input id="aw" maxlength="15" inputmode="numeric">
  <label>Address</label><input id="aa" maxlength="200">
  <label>Page URL (small letters, e.g. sharma-clinic)</label><input id="as" maxlength="40">
  <label>Plan</label><select id="ap2">${pls.map(p=>`<option value="${esc(p)}">${esc(p)} - ${esc((planCfg[p]||{}).name||"")}</option>`).join("")}</select>
  <button class="block" id="ab" style="margin-top:12px">${I("plus")} Create shop</button></div>`,"add");
  $("#ac").onchange=()=>{$("#ach").textContent=CATHELP[TYPE($("#ac").value)]};
  let touched=false;$("#as").oninput=()=>{touched=true};$("#an").oninput=e=>{if(!touched)$("#as").value=slugify(e.target.value)};
  $("#ab").onclick=async()=>{
    const name=$("#an").value.trim(),slug=slugify($("#as").value),plan=$("#ap2").value,w=$("#aw").value.replace(/\D/g,"");
    if(!name)return msg("Enter the business name.");
    if(slug.length<3||RESERVED.includes(slug))return msg("Choose a different Page URL (at least 3 letters).");
    if(w&&(w.length<11||w.length>15))return msg("Enter a valid WhatsApp number (for example 919193238838).");
    const oe=$("#aoe2").value.trim().toLowerCase();
    if(oe&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(oe))return msg("Enter a valid owner email, or leave it empty.");
    try{
      if((await getDoc(doc(db,"businesses",slug))).exists())return msg("This Page URL is already used.");
      if(oe){const ex=await getDoc(doc(db,"ownerLinks",oe));if(ex.exists())return msg("This email is already linked to another shop ("+ex.data().slug+").")}
      await setDoc(doc(db,"businesses",slug),{name,category:$("#ac").value,owner:$("#ao").value.trim(),mobile:$("#am").value.trim(),whatsapp:w,address:$("#aa").value.trim(),open:"09:00",close:"21:00",maps:"",description:"",logo:"",banner:"",upi:"",links:[],products:[],ownerUid:me.uid,status:"active",visits:0,nfcVisits:0,qrVisits:0,plan,...(autoTok(plan,$("#ac").value)?{tokenOn:true}:{}),...(+(planCfg[plan]||{}).years>0?{expiresAt:(d=>{d.setFullYear(d.getFullYear()+(+planCfg[plan].years));return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")})(new Date())}:{}),createdAt:serverTimestamp()});
      if(oe)await setDoc(doc(db,"ownerLinks",oe),{slug,updatedAt:serverTimestamp()});
      all=[];await load();await log("shop added",slug,plan);edit(slug);msg("Shop created. /shop/"+slug+" is live.",1)
    }catch(e){msg("Could not create: "+(e.code||e.message))}
  };
}
async function list(){
  if(!all.length)await load();
  const v=all.reduce((a,b)=>a+(b.visits||0),0),c=s=>all.filter(b=>b.status===s).length;
  const rows=all.filter(b=>(filt.s==="all"||b.status===filt.s)&&(!filt.q||[b.name,b.owner,b.mobile,b.id].join(" ").toLowerCase().includes(filt.q.toLowerCase())));
  shell(`<div class="stats"><div class="stat"><b>${all.length}</b><span>Total</span></div><div class="stat"><b>${c("active")}</b><span>Active</span></div><div class="stat"><b>${c("suspended")}</b><span>Suspended</span></div><div class="stat"><b>${v}</b><span>Visits</span></div></div>
  <div class="card"><div class="row"><input id="q" placeholder="Search by name, owner, mobile or URL" value="${esc(filt.q)}" aria-label="Search"><select id="fs" style="max-width:140px" aria-label="Filter by status">${["all","active","pending","suspended"].map(s=>`<option ${s===filt.s?"selected":""}>${s}</option>`).join("")}</select></div>
  ${rows.map(b=>`<div class="item"><div><b>${esc(b.name)}</b> <span class="badge ${esc(b.status)}">${esc(b.status)}</span> <span class="badge">${esc(b.plan||"basic")}</span><div class="small">/shop/${esc(b.id)} · ${esc(b.owner)} · ${b.visits||0} visits</div></div><button data-id="${esc(b.id)}" class="ed sm">Manage</button></div>`).join("")||'<p class="small">No shops found.</p>'}</div>`,"shops");
  $("#q").oninput=e=>{filt.q=e.target.value;const p=e.target.selectionStart;list().then(()=>{const q=$("#q");q.focus();q.setSelectionRange(p,p)})};
  $("#fs").onchange=e=>{filt.s=e.target.value;list()};
  document.querySelectorAll(".ed").forEach(x=>x.onclick=()=>edit(x.dataset.id));
}

async function logs(){
  shell('<div class="card"><h2>Recent actions</h2><div id="lg">Loading…</div></div>',"logs");
  try{const s=await getDocs(query(collection(db,"auditLogs"),orderBy("at","desc"),limit(50)));
    $("#lg").innerHTML=s.docs.map(d=>{const x=d.data();return `<div class="item"><div><b>${esc(x.action)}</b> <span class="small">${esc(x.slug)} ${esc(x.extra)}</span><div class="small">${esc(x.adminEmail)} · ${x.at?x.at.toDate().toLocaleString():""}</div></div></div>`}).join("")||"No log entries yet."}
  catch(e){$("#lg").textContent="Could not load: "+e.code}
}

function edit(id){
  const b=JSON.parse(JSON.stringify(all.find(x=>x.id===id)));b.links=b.links||[];b.products=b.products||[];b.svc=b.svc||[];if(b.tokenOn===undefined&&autoTok(b.plan||"basic",b.category))b.tokenOn=true;
  const pimg=u=>/^(https:\/\/|data:image\/(jpeg|png|webp);base64,)/i.test(u||"")?u:"";
  const fitW=(f,max,q)=>new Promise((res,rej)=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL("image/jpeg",q))};i.onerror=()=>rej(new Error("img"));i.src=u});
  const shrink=(f,max,q)=>new Promise(r=>{const i=new Image();i.onload=()=>{const m=Math.min(i.width,i.height),sx=(i.width-m)/2,sy=(i.height-m)/2,k=Math.min(1,max/m),c=document.createElement("canvas");c.width=c.height=Math.round(m*k);c.getContext("2d").drawImage(i,sx,sy,m,m,0,0,c.width,c.height);let u=c.toDataURL("image/webp",q);if(!u.startsWith("data:image/webp"))u=c.toDataURL("image/jpeg",q);r(u)};i.src=URL.createObjectURL(f)});
  const draw=()=>{
    shell(`<div class="card"><div class="row"><button class="sec" id="bk">Back to shops</button><a class="btn sec" target="_blank" href="/shop/${esc(id)}">Open public page</a></div></div>
    <div class="card"><h2>${esc(b.name)} <span class="small">/shop/${esc(id)}</span></h2>
    <div class="row"><div><label>Status</label><select id="st">${["active","pending","suspended"].map(s=>`<option ${s===b.status?"selected":""}>${s}</option>`).join("")}</select></div>
    <div><label>Plan</label><select id="pl">${[...new Set([...Object.keys(planCfg),b.plan||"basic"])].map(s=>`<option value="${esc(s)}" ${s===(b.plan||"basic")?"selected":""}>${esc(s)}${planCfg[s]?" – "+esc(planCfg[s].name):" (deleted)"}</option>`).join("")}</select></div></div>
    <label>Category</label><select id="cat">${CATS.map(c=>`<option ${c===b.category?"selected":""}>${c}</option>`).join("")}</select><p class="small" id="acat">${esc(CATHELP[TYPE(b.category)])}</p>
    ${FIELDS.map(([k,l,t])=>`<label>${l}</label><input data-f="${k}" type="${t||"text"}" value="${esc(b[k])}">`).join("")}
    <label>Description</label><textarea data-f="description" rows="3">${esc(b.description)}</textarea></div>
    <div class="card"><h2>Owner login (doctor / shop owner)</h2>
    <p><a class="btn light sm" href="/reports.html?shop=${esc(b.id)}">Reports of this business</a></p>
    <p class="small">Type the email the owner will log in with (a Gmail works best). When they log in with it at <b>${esc(location.origin)}/app.html</b>, this shop opens for them automatically. Saving a new email moves the shop to that login, and the previous owner loses access.</p>
    <label>Owner email</label><input id="aoe" type="email" inputmode="email" maxlength="120" autocomplete="off" placeholder="doctor@gmail.com" value="${esc(b._oe||"")}">
    <p class="small" id="aos">${b._oe0===undefined?"Checking…":(b._oe0?(b.ownerUid&&b.ownerUid!==me.uid?"Linked. The owner is connected.":"Linked. Waiting for the owner to log in with this email."):(b.ownerUid&&b.ownerUid!==me.uid?"Shop already has an owner login (from a page request). Add an email here only to move it.":"No owner email linked yet."))}</p></div>
    <div class="card"><h2>Google review for customers</h2><label>Google Place ID or review link</label><input data-f="gplace" maxlength="300" value="${esc(b.gplace)}" placeholder="ChIJ… or https://g.page/r/…/review"><label>Sample reviews (one per line, up to 10). Empty = no samples shown</label><textarea id="arv" rows="8">${esc((b.reviews||[]).join("\n"))}</textarea></div>
    <div class="card"><h2>${TYPE(b.category)==="clinic"?"UPI and online booking slots":"UPI, home delivery and booking"}</h2>
    ${(()=>{const Q=planCfg[b.plan||"basic"]||{};return `<p class="small">This plan: UPI ${Q.upi?"on":"off"} · Orders ${Q.orders?"on":"off"} · Delivery ${Q.delivery?"on":"off"} · Booking ${Q.booking?"on":"off"} · Token ${Q.token?"on":"off"}. A feature works on the shop page only when its plan has it on (see Plans).</p>`})()}
    <label>UPI ID (e.g. shop@upi)</label><input data-f="upi" maxlength="60" value="${esc(b.upi)}">
    <div ${TYPE(b.category)==="clinic"?'style="display:none"':""}><h3 style="margin-top:14px">Home delivery area</h3>
    <label>Delivery radius (km). 0 or empty = delivery limit off</label><input id="adk" type="number" inputmode="decimal" min="0" max="100" step="0.5" value="${b.dkm||""}" placeholder="e.g. 5">
    <div class="row" style="flex-wrap:wrap;margin-top:6px">${[1,2,3,4,5,7,10,15,20,25].map(k=>`<button class="sec adkb" data-k="${k}" style="flex:none;padding:8px 12px">${k} km</button>`).join("")}</div>
    <div class="row"><div><label>Shop latitude</label><input id="adla" inputmode="decimal" value="${b.dlat==null?"":esc(b.dlat)}"></div><div><label>Shop longitude</label><input id="adlo" inputmode="decimal" value="${b.dlng==null?"":esc(b.dlng)}"></div></div>
    <label>Paste a Google Maps link or "latitude, longitude"</label><div class="row"><input id="adlm" placeholder="https://www.google.com/maps/…"><button class="sec" id="adlp" style="flex:none">Set</button></div>
    <div class="row" style="margin-top:6px"><button class="sec" id="adls">${I("pin")} Use my current location</button>${b.dlat!=null&&b.dlng!=null&&isFinite(b.dlat)&&isFinite(b.dlng)?`<a class="btn sec" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${esc(b.dlat)},${esc(b.dlng)}">View on map</a>`:""}</div>
    <p class="small">Customers outside this radius cannot place a delivery order. Use the full Google Maps link (not the short maps.app.goo.gl one). Press Save changes below.</p></div>
    <h3 style="margin-top:14px">Appointment booking (salon / clinic)</h3>
    <label class="chk"><input type="checkbox" id="atk" ${b.tokenOn?"checked":""}> Slot + Token + Reports for this shop (plan needs Token on)</label>
    <div class="row"><div><label>Time slot gap</label><select id="abs">${[10,15,20,30,60].map(m=>`<option value="${m}" ${m===(+b.bstep||30)?"selected":""}>${m===60?"60 min (hourly: 9, 10, 11…)":m+" min"}</option>`).join("")}</select></div><div><label>Weekly off day</label><select id="abo"><option value="-1">No off day</option>${DAYNAMES.map((d,i)=>`<option value="${i}" ${i===(b.boff===undefined||b.boff===""?-1:+b.boff)?"selected":""}>${d}</option>`).join("")}</select></div></div>
    <label>Services / doctors (${b.svc.length}/40)</label>
    ${b.svc.map((x,i)=>`<div class="req"><div class="row"><input class="svn" data-i="${i}" maxlength="60" placeholder="Service / consultation" value="${esc(x.n)}"><input class="svr" data-i="${i}" maxlength="30" placeholder="Doctor / staff (optional)" value="${esc(x.r||"")}"></div><div class="row"><input class="svp" data-i="${i}" type="number" min="0" max="100000" placeholder="Price" value="${esc(x.p)}"><input class="svm" data-i="${i}" type="number" min="5" max="600" placeholder="Minutes" value="${esc(x.m)}"><button class="danger sm svx" data-i="${i}" style="flex:none">Delete</button></div></div>`).join("")}
    <button class="sec block" id="asa">${I("plus")} Add service</button></div>
    <div class="card"><h2>Links (WhatsApp, Instagram, reviews…)</h2>${b.links.map((l,i)=>`<div class="link"><input type="checkbox" class="en" data-i="${i}" ${l.enabled?"checked":""} aria-label="Show this link"><select class="lt" data-i="${i}">${LTYPES.map(t=>`<option ${t===l.type?"selected":""}>${t}</option>`).join("")}</select><input class="lu" data-i="${i}" value="${esc(l.url)}" placeholder="https://…"><button class="sec up" data-i="${i}" aria-label="Move up">${I("up")}</button><button class="danger rm" data-i="${i}" aria-label="Remove">${I("x")}</button></div>`).join("")}<button class="sec" id="al">${I("plus")} Add link</button></div>
    <div class="card"><h2>Logo and cover</h2>
      <label>Logo (square)</label>${pimg(b.logo)?`<img alt="" src="${esc(pimg(b.logo))}" style="width:72px;height:72px;border-radius:50%;object-fit:cover;display:block;margin:4px 0 8px">`:""}<input type="file" id="lgf" accept="image/*">${b.logo?'<button class="danger sm" id="lgr" style="margin-top:6px">Remove logo</button>':""}
      <label style="margin-top:12px">Cover photo (wide)</label>${pimg(b.banner)?`<img alt="" src="${esc(pimg(b.banner))}" style="width:100%;max-height:140px;object-fit:cover;border-radius:8px;display:block;margin:4px 0 8px">`:""}<input type="file" id="cvf" accept="image/*">${b.banner?'<button class="danger sm" id="cvr" style="margin-top:6px">Remove cover</button>':""}</div>
    <div class="card"><h2>Menu poster</h2>${(planCfg[b.plan||"basic"]||{}).menu===false?'<p class="small" style="color:var(--bad,#b91c1c)">This shop\'s plan does not include the menu poster, so the View Menu button is hidden. Change the plan above to enable it.</p>':""}<p class="small">The shop page has a "View Menu" button. If you upload no poster, it shows an automatic category-wise menu made from the items below. An uploaded poster replaces it.</p><button class="sec block" id="mpd">Download auto poster (image)</button>${pimg(b.menuImg)?`<img alt="" src="${esc(pimg(b.menuImg))}" style="max-width:100%;border-radius:8px;margin-bottom:8px">`:'<p class="small">No poster added yet.</p>'}<input type="file" id="mpf" accept="image/*"><div class="row">${b.menuImg?'<button class="danger sm" id="mpr">Remove poster</button>':""}</div></div>
    <div class="card"><h2>Digital menu (${b.products.length}/${+(planCfg[b.plan||"basic"]||{}).products||0})</h2>${b.products.map((p,i)=>`<div class="req"><div class="row">${pimg(p.img)?`<img alt="" src="${esc(pimg(p.img))}" style="width:56px;height:56px;object-fit:cover;border-radius:10px;flex:none">`:""}<input class="pn" data-i="${i}" maxlength="60" placeholder="Item name" value="${esc(p.n)}"><input class="pp" data-i="${i}" maxlength="8" inputmode="decimal" placeholder="Price" style="max-width:100px" value="${esc(p.p)}"></div><input class="pcat" data-i="${i}" list="mcats" maxlength="30" placeholder="Category (e.g. Pizza, Drinks)" value="${esc(p.c||"")}"><input class="pd" data-i="${i}" maxlength="80" placeholder="Short description" value="${esc(p.d)}"><div class="row" style="margin-top:6px"><input type="file" class="pf" data-i="${i}" accept="image/*"><button class="danger sm px" data-i="${i}" style="flex:none">Delete</button></div></div>`).join("")||'<p class="small">No items yet.</p>'}<datalist id="mcats">${[...new Set(b.products.map(p=>(p.c||"").trim()).filter(Boolean))].map(c=>`<option value="${esc(c)}">`).join("")}</datalist><button class="sec block" id="pa">${I("plus")} Add item</button><p class="small">Press Save changes below to publish the menu.</p></div>
    <div class="card"><h2>QR &amp; NFC (admin only)</h2>
    <h3 style="margin-top:16px">Dynamic QR</h3>${(planCfg[b.plan||"basic"]||{}).dynamicQr===false?'<p class="small">The current plan does not include a Dynamic QR. Change the plan above to enable it.</p>':`<label>Where should this QR open? (https link, optional)</label><input data-f="qrUrl" maxlength="500" placeholder="https://www.instagram.com/yourshop" value="${esc(b.qrUrl)}"><label>Dynamic QR link</label><input readonly value="${BASE_URL}/q/${esc(id)}"><div id="qr-dynamic" style="display:flex;justify-content:center;padding:12px;background:#fff;border-radius:12px;width:fit-content;margin:8px auto"></div><div class="row"><button class="sec" data-cp="${BASE_URL}/q/${esc(id)}">Copy link</button><button class="sec" id="dl-dynamic">Download Dynamic QR</button><a class="btn sec" target="_blank" href="/q/${esc(id)}">Test</a></div><p class="small">Press “Save changes” below after editing the destination.</p>`}
    <h3 style="margin-top:16px">NFC card</h3><label>NFC card URL</label><input readonly id="nfc-url" value="${BASE_URL}/q/${esc(id)}"><div class="row"><button class="sec" data-cp="${BASE_URL}/q/${esc(id)}">Copy NFC URL</button><button class="sec" id="nfc-write">Write to NFC card</button></div>
    <p class="small">Android Chrome: hold the NFC card to the back of the phone until “Card ready” appears. iPhone: NFC Tools → Write → URL.</p>
    <p class="small">Visits: ${b.visits||0} · NFC: ${b.nfcVisits||0} · QR: ${b.qrVisits||0}</p></div>
    <button class="block" id="sv">${I("save")} Save changes</button>
    <div class="card" style="margin-top:14px"><h2>Danger zone</h2><button class="danger" id="dl">Delete this business permanently</button></div>`,"shops");
    $("#bk").onclick=list;
    {const sU=BASE_URL+"/shop/"+id,dU=BASE_URL+"/q/"+id,mk=(el,t)=>{if(el&&window.QRCode)new QRCode(el,{text:t,width:210,height:210,correctLevel:QRCode.CorrectLevel.M})};
      mk($("#qr-dynamic"),dU);
      const dl=(text,name)=>{const tmp=document.createElement("div");tmp.style.cssText="position:fixed;left:-9999px;top:0";document.body.appendChild(tmp);
        try{new QRCode(tmp,{text,width:800,height:800,correctLevel:QRCode.CorrectLevel.M});const src=tmp.querySelector("canvas");if(!src)return msg("Could not create the image. Try Chrome.");
          const c=document.createElement("canvas");c.width=c.height=1000;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,1000,1000);x.imageSmoothingEnabled=false;x.drawImage(src,100,100,800,800);
          const a=document.createElement("a");a.download=id+"-"+name+"-qr.png";a.href=c.toDataURL("image/png");a.click()}finally{tmp.remove()}};
      if($("#dl-dynamic"))$("#dl-dynamic").onclick=()=>dl(dU,"dynamic");
      document.querySelectorAll("[data-cp]").forEach(x=>x.onclick=()=>navigator.clipboard.writeText(x.dataset.cp).then(()=>msg("Link copied.",1)).catch(()=>msg("Copy failed. Please copy the link manually.")));
      if($("#nfc-write"))$("#nfc-write").onclick=async()=>{if(!("NDEFReader" in window))return msg("NFC writing is not supported in this browser. Use Android Chrome (HTTPS) or the NFC Tools app.");
        try{msg("Hold the card to the back of your phone…",1);await new NDEFReader().write({records:[{recordType:"url",data:$("#nfc-url").value}]});msg("Card ready. Tap it with another phone to test.",1)}catch(e){msg("NFC error: "+(e.message||e.name))}}}
    const rd=()=>{b.status=$("#st").value;b.plan=$("#pl").value;b.category=$("#cat").value;document.querySelectorAll("[data-f]").forEach(e=>b[e.dataset.f]=e.value.trim());{const rv=$("#arv");if(rv)b.reviews=rv.value.split("\n").map(x=>x.trim()).filter(Boolean).slice(0,10).map(x=>x.slice(0,300))}
      {const k=$("#adk");if(k){const g=v=>{v=String(v).trim();return v===""||!isFinite(+v)?undefined:+v};b.dkm=Math.max(0,Math.min(100,+k.value||0));b.dlat=g($("#adla").value);b.dlng=g($("#adlo").value);b.tokenOn=$("#atk").checked;b.bstep=+$("#abs").value;b.boff=+$("#abo").value;
        document.querySelectorAll(".svn").forEach(e=>{const x=b.svc[+e.dataset.i];if(x)x.n=e.value});document.querySelectorAll(".svr").forEach(e=>{const x=b.svc[+e.dataset.i];if(x)x.r=e.value.trim()});document.querySelectorAll(".svp").forEach(e=>{const x=b.svc[+e.dataset.i];if(x)x.p=e.value});document.querySelectorAll(".svm").forEach(e=>{const x=b.svc[+e.dataset.i];if(x)x.m=e.value})}}
      {const e=$("#aoe");if(e)b._oe=e.value}
      document.querySelectorAll(".en").forEach(e=>b.links[e.dataset.i].enabled=e.checked);document.querySelectorAll(".lt").forEach(e=>b.links[e.dataset.i].type=e.value);document.querySelectorAll(".lu").forEach(e=>b.links[e.dataset.i].url=e.value.trim())};
    $("#al").onclick=()=>{rd();b.links.push({type:LTYPES[0],url:"",enabled:true});draw()};
    document.querySelectorAll(".rm").forEach(x=>x.onclick=()=>{rd();b.links.splice(x.dataset.i,1);draw()});
    document.querySelectorAll(".up").forEach(x=>x.onclick=()=>{rd();const i=+x.dataset.i;if(i>0){[b.links[i-1],b.links[i]]=[b.links[i],b.links[i-1]];draw()}});
    const rdp=()=>{document.querySelectorAll(".pn").forEach(e=>{const p=b.products[+e.dataset.i];if(p)p.n=e.value});document.querySelectorAll(".pp").forEach(e=>{const p=b.products[+e.dataset.i];if(p)p.p=e.value});document.querySelectorAll(".pd").forEach(e=>{const p=b.products[+e.dataset.i];if(p)p.d=e.value});document.querySelectorAll(".pcat").forEach(e=>{const p=b.products[+e.dataset.i];if(p)p.c=e.value})};
    document.querySelectorAll(".px").forEach(x=>x.onclick=()=>{rd();rdp();b.products.splice(+x.dataset.i,1);draw()});
    document.querySelectorAll(".pf").forEach(x=>x.onchange=async()=>{const f=x.files[0];if(!f)return;rd();rdp();const p=b.products[+x.dataset.i];p.img=await shrink(f,320,.6);p.cr="sq";draw()});
    $("#lgf").onchange=async e=>{const f=e.target.files[0];if(!f)return;if(!/^image\//.test(f.type))return msg("Choose an image file.");rd();rdp();try{b.logo=await shrink(f,256,.72)}catch(x){return msg("Could not read this image.")}draw();msg("Logo changed. Press Save changes to publish it.",1)};
    $("#cvf").onchange=async e=>{const f=e.target.files[0];if(!f)return;if(!/^image\//.test(f.type))return msg("Choose an image file.");rd();rdp();let u;try{u=await fitW(f,1000,.7);if(u.length>150000)u=await fitW(f,800,.55)}catch(x){return msg("Could not read this image.")}if(u.length>200000)return msg("Cover photo is too large. Use a smaller photo.");b.banner=u;draw();msg("Cover changed. Press Save changes to publish it.",1)};
    if($("#lgr"))$("#lgr").onclick=()=>{rd();rdp();b.logo="";draw();msg("Logo removed. Press Save changes.",1)};
    if($("#cvr"))$("#cvr").onclick=()=>{rd();rdp();b.banner="";draw();msg("Cover removed. Press Save changes.",1)};
    $("#mpf").onchange=async e=>{const f=e.target.files[0];if(!f)return;if(!/^image\//.test(f.type))return msg("Choose an image file.");rd();rdp();let u;try{u=await fitW(f,1200,.72);if(u.length>400000)u=await fitW(f,900,.6)}catch(x){return msg("Could not read this image.")}if(u.length>400000)return msg("Image is too large. Use a smaller photo.");b.menuImg=u;draw();msg("Poster added. Press Save changes to publish it.",1)};
    if($("#mpr"))$("#mpr").onclick=()=>{rd();rdp();b.menuImg="";draw();msg("Poster removed. Press Save changes.",1)};
    $("#mpd").onclick=()=>{rd();rdp();const g={};b.products.filter(p=>p.n&&p.n.trim()).forEach(p=>{const c=(p.c||"").trim()||"Menu";(g[c]=g[c]||[]).push(p)});if(!Object.keys(g).length)return msg("Add menu items first.");const W=1080,H=250+Object.values(g).reduce((a,l)=>a+90+l.length*64,0)+60,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.fillStyle="#fff8ec";x.fillRect(0,0,W,H);x.textAlign="center";x.fillStyle="#1d1d1f";x.font="bold 64px sans-serif";x.fillText(b.name.slice(0,26),W/2,120);x.font="28px sans-serif";x.fillStyle="#777";x.fillText("MENU",W/2,170);let y=250;for(const k in g){x.textAlign="left";x.fillStyle="#c2410c";x.font="bold 40px sans-serif";x.fillText(k.toUpperCase().slice(0,30),70,y);x.fillRect(70,y+12,W-140,3);y+=64;g[k].forEach(p=>{x.fillStyle="#1d1d1f";x.font="32px sans-serif";x.textAlign="left";x.fillText(p.n.slice(0,34),70,y);x.textAlign="right";x.fillText(p.p?"\u20B9"+p.p:"",W-70,y);y+=64});y+=26}const a=document.createElement("a");a.href=c.toDataURL("image/jpeg",.9);a.download=id+"-menu.jpg";document.body.append(a);a.click();a.remove()};
    $("#pa").onclick=()=>{rd();rdp();const lim=+(planCfg[b.plan||"basic"]||{}).products||0;if(b.products.length>=lim)return msg("This plan allows up to "+lim+" items.");b.products.push({n:"",p:"",u:"pc",d:"",c:((b.products[b.products.length-1]||{}).c)||"",cr:"sq",img:""});draw()};
    $("#cat").onchange=()=>{const t=$("#acat");if(t)t.textContent=CATHELP[TYPE($("#cat").value)]};
    document.querySelectorAll(".adkb").forEach(x=>x.onclick=()=>{rd();rdp();b.dkm=+x.dataset.k;draw()});
    $("#adlp").onclick=()=>{rd();rdp();const q=parseLoc($("#adlm").value);if(!q)return msg("Could not find coordinates. Paste the full Google Maps link or type: latitude, longitude");b.dlat=q.lat;b.dlng=q.lng;draw();msg("Shop location set. Press Save changes to keep it.",1)};
    $("#adls").onclick=()=>{if(!navigator.geolocation)return msg("This browser cannot share location.");msg("Getting your location…",1);navigator.geolocation.getCurrentPosition(pos=>{rd();rdp();b.dlat=Math.round(pos.coords.latitude*1e6)/1e6;b.dlng=Math.round(pos.coords.longitude*1e6)/1e6;draw();msg("Location set. Press Save changes to keep it.",1)},err=>msg(err.code===1?"Location permission denied.":"Could not get the location."),{enableHighAccuracy:true,timeout:20000,maximumAge:0})};
    $("#asa").onclick=()=>{rd();rdp();if(b.svc.length>=40)return msg("Up to 40 services.");b.svc.push({n:"",r:"",p:"",m:30});draw()};
    document.querySelectorAll(".svx").forEach(x=>x.onclick=()=>{rd();rdp();b.svc.splice(+x.dataset.i,1);draw()});
    $("#sv").onclick=async()=>{rd();rdp();
      if(!b.name)return msg("Business name is required.");
      if(b.maps&&!/^https?:\/\//i.test(b.maps))return msg("The Maps link must start with http:// or https://");
      const d={};["name","owner","mobile","whatsapp","address","open","close","maps","description","category","status","plan","expiresAt","qrUrl","menuImg","logo","banner","upi"].forEach(k=>d[k]=b[k]||"");
      if(d.qrUrl&&!/^https:\/\/[^\s]+$/i.test(d.qrUrl))return msg("The QR destination must be a full link starting with https://");
      d.links=b.links.filter(l=>l.url);d.products=b.products.filter(p=>p.n&&p.n.trim()).map(p=>({n:p.n.trim().slice(0,60),p:String(p.p||"").replace(/[^\d.]/g,"").slice(0,8),u:p.u||"pc",d:String(p.d||"").slice(0,80),c:String(p.c||"").trim().slice(0,30),cr:p.cr||"sq",img:pimg(p.img)}));if(d.products.length>(+(planCfg[d.plan||"basic"]||{}).products||0))return msg("Too many items for this plan.");d.gplace=b.gplace||"";d.reviews=b.reviews||[];
      if(d.gplace&&!/^https:\/\/[^\s]+$/i.test(d.gplace)&&!/^[A-Za-z0-9_-]{10,200}$/.test(d.gplace))return msg("Enter a Place ID (like ChIJ…) or a review link starting with https://");
      if(d.upi&&!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(d.upi))return msg("Enter the UPI ID in the format name@bank.");
      {const km=+b.dkm||0,la=b.dlat,lo=b.dlng,ok=la!=null&&lo!=null&&isFinite(la)&&isFinite(lo)&&Math.abs(la)<=90&&Math.abs(lo)<=180;
        if(km<0||km>100)return msg("Delivery radius must be between 0 and 100 km.");
        if(km>0&&!ok)return msg("Set the shop latitude and longitude (or paste a Google Maps link) for the delivery radius.");
        d.dkm=km;if(ok){d.dlat=+la;d.dlng=+lo}}
      {const was=all.find(x=>x.id===id);if(b.tokenOn||(was&&"tokenOn" in was))d.tokenOn=!!b.tokenOn}
      d.svc=b.svc.filter(x=>x.n&&String(x.n).trim()).slice(0,40).map(x=>({n:String(x.n).trim().slice(0,60),p:+x.p||0,m:Math.max(5,Math.min(600,+x.m||30)),...(x.r?{r:String(x.r).slice(0,30),k:String(x.k||provKey(x.r)).replace(/[^a-z0-9]/g,"").slice(0,12)}:{})}));
      d.bstep=[10,15,20,30,60].includes(+b.bstep)?+b.bstep:30;d.boff=(b.boff===undefined||b.boff===""||+b.boff<0||+b.boff>6)?-1:+b.boff;
      if(new Blob([JSON.stringify(d)]).size>900000)return msg("Too much image data for one shop (limit about 900 KB). Remove or shrink some product photos, the poster or the cover.");
      const ne=String(b._oe||"").trim().toLowerCase(),oe0=b._oe0;let linkChange=false;
      if(oe0!==undefined&&ne!==oe0){
        if(ne&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ne))return msg("Enter a valid owner email, or clear the box.");
        if(ne){try{const ex=await getDoc(doc(db,"ownerLinks",ne));if(ex.exists()&&ex.data().slug!==id)return msg("This email is already linked to another shop ("+ex.data().slug+").")}catch(e){return msg("Could not check the owner email: "+e.code)}d.ownerUid=me.uid}
        linkChange=true}
      try{const old=all.find(x=>x.id===id).status;await updateDoc(doc(db,"businesses",id),d);Object.assign(all.find(x=>x.id===id),d);
        if(d.ownerUid)b.ownerUid=d.ownerUid;
        if(linkChange){if(oe0)await deleteDoc(doc(db,"ownerLinks",oe0));if(ne)await setDoc(doc(db,"ownerLinks",ne),{slug:id,updatedAt:serverTimestamp()});b._oe0=ne;{const t=$("#aos");if(t)t.textContent=ne?"Linked. Waiting for the owner to log in with this email.":"No owner email linked yet."}await log(ne?"owner email set":"owner email removed",id)}
        await log(old!==d.status?"status "+old+" to "+d.status:"edit",id);msg("Saved.",1)}catch(e){msg("Could not save: "+e.code)}};
    $("#dl").onclick=async()=>{if(prompt("To confirm deletion, type the page URL: "+id)!==id)return;
      try{await deleteDoc(doc(db,"businesses",id));all=all.filter(x=>x.id!==id);await log("delete",id);list()}catch(e){msg("Could not delete: "+e.code)}};
  };
  draw();
  getDocs(query(collection(db,"ownerLinks"),where("slug","==",id))).then(sn=>{const e=sn.docs[0]?sn.docs[0].id:"";b._oe0=e;if(b._oe===undefined)b._oe=e;const i=$("#aoe"),t=$("#aos");if(i&&!i.value&&b._oe===e)i.value=e;if(t)t.textContent=e?(b.ownerUid&&b.ownerUid!==me.uid?"Linked. The owner is connected.":"Linked. Waiting for the owner to log in with this email."):(b.ownerUid&&b.ownerUid!==me.uid?"Shop already has an owner login (from a page request). Add an email here only to move it.":"No owner email linked yet.")}).catch(()=>{const t=$("#aos");if(t)t.textContent="Could not load the owner email. Publish the latest firestore.rules first."});
}

const STD={basic:{name:"Simple",price:1500,years:3,links:8,products:100,upi:false,orders:false,units:false,delivery:false,booking:false,token:false,dynamicQr:true,menu:true}, business:{name:"Business",price:3000,years:3,links:15,products:200,upi:true,orders:true,units:true,delivery:false,booking:false,token:false,dynamicQr:true,menu:true,popular:true}, salon:{name:"Clinic, Salon, Gym & Coaching",price:4000,years:3,links:15,products:100,upi:true,orders:false,units:false,delivery:false,booking:true,token:true,dynamicQr:true,menu:true}, diamond:{name:"Diamond",price:6000,years:3,links:25,products:300,upi:true,orders:true,units:true,delivery:true,booking:true,token:true,dynamicQr:true,menu:true}};
const PDEF=STD;
let planCfg=PDEF;
async function ensurePlans(){try{const s=await getDoc(doc(db,"config","plans"));if(!s.exists())await setDoc(doc(db,"config","plans"),PDEF);else{const d=s.data();planCfg={basic:{...PDEF.basic,...(d.basic||{})}};for(const k in d)if(k!=="basic"&&d[k]&&typeof d[k]==="object")planCfg[k]={...PDEF.basic,...d[k]}}}catch(e){}}
async function plans(){
  let s;try{s=await getDoc(doc(db,"config","plans"))}catch(e){}
  const saved=s&&s.exists()?s.data():null;
  const PC={basic:{...JSON.parse(JSON.stringify(PDEF.basic)),...((saved&&saved.basic)||{})}};
  if(saved)for(const k in saved)if(k!=="basic"&&saved[k]&&typeof saved[k]==="object")PC[k]={...PDEF.basic,...saved[k]};
  // Existing shops keep their plan IDs; legacy plan prices are migrated to the four current packages.
  let dmAdded=false;
  const NF=[["price","Price (₹)"],["years","Validity years (0 = Lifetime)"],["links","Max links"],["products","Max products"]];
  const rd=()=>document.querySelectorAll("[data-k][data-f]").forEach(e=>{const k=e.dataset.k,f=e.dataset.f;if(!PC[k])return;PC[k][f]=e.type==="checkbox"?e.checked:e.type==="number"?(+e.value||0):e.value});
  const cb=(k,f,t,on)=>`<label class="chk"><input type="checkbox" data-k="${esc(k)}" data-f="${f}" ${on?"checked":""}> ${t}</label>`;
  const draw=()=>{
    shell(`<div class="card"><h2>Plans and prices</h2>${Object.keys(PC).map(k=>`<div class="req"><div class="row"><b>${esc(k)}${k==="basic"?' <span class="small">(default plan, cannot be deleted)</span>':""}</b>${k==="basic"?"":`<button class="danger sm dp" data-k="${esc(k)}" style="flex:none">Delete</button>`}</div><label>Name</label><input data-k="${esc(k)}" data-f="name" value="${esc(PC[k].name)}">${NF.map(([f,l])=>`<label>${l}</label><input type="number" min="0" data-k="${esc(k)}" data-f="${f}" value="${+PC[k][f]||0}">`).join("")}${cb(k,"upi","UPI payment (QR + Pay now)",!!PC[k].upi)}${cb(k,"orders","Online orders (cart, cash on delivery)",!!PC[k].orders)}${cb(k,"units","Sell by kg / gram / piece",!!PC[k].units)}${cb(k,"delivery","Home delivery radius and shop location",!!PC[k].delivery)}${cb(k,"booking","Appointment booking (salon / clinic)",!!PC[k].booking)}${cb(k,"token","Slot + Token + Reports (switch on per shop)",!!PC[k].token)}${cb(k,"dynamicQr","Dynamic QR (changeable destination) allowed. Static QR is always included",PC[k].dynamicQr!==false)}${cb(k,"menu","Menu poster (View Menu button, category-wise menu) allowed",PC[k].menu!==false)}${cb(k,"popular","Show as Most popular on the website",!!PC[k].popular)}${cb(k,"hide","Hide from website (private plan)",!!PC[k].hide)}</div>`).join("")}
    <div class="req"><h3>Add a new plan</h3><label>Plan ID (small letters, e.g. gold)</label><input id="np" maxlength="20" placeholder="gold"><label>Plan name</label><input id="nn" maxlength="30" placeholder="Gold"><button class="sec block" id="ap">Add plan</button></div>
    ${["business","salon","diamond"].some(k=>!PC[k])?`<button class="sec block" id="astd" style="margin-bottom:10px">${I("plus")} Add standard packages (Business, Clinic/Salon/Gym/Coaching, Diamond)</button><p class="small">Adds the missing standard packages with starting prices. Change the prices as you like, then press Save plans.</p>`:""}<button class="block" id="sp">${I("save")} Save plans</button><p class="small">New plans and changes take effect only after you press Save plans. Limits apply immediately because the database rules read them too. You cannot delete a plan that shops still use; change those shops to another plan first.</p></div>`,"plans");
    document.querySelectorAll(".dp").forEach(x=>x.onclick=async()=>{rd();const k=x.dataset.k;
      try{const u=await getDocs(query(collection(db,"businesses"),where("plan","==",k),limit(1)));if(!u.empty)return msg("Shops still use this plan (for example "+u.docs[0].id+"). Change their plan first.")}catch(e){return msg("Could not check: "+e.code)}
      if(!confirm("Delete plan '"+k+"'? It is removed for good when you press Save plans."))return;delete PC[k];draw()});
    if($("#astd"))$("#astd").onclick=()=>{rd();let n=0;for(const k in STD)if(!PC[k]){PC[k]=JSON.parse(JSON.stringify(STD[k]));n++}draw();msg(n+" package(s) added. Set your prices, then press Save plans.",1)};
    $("#ap").onclick=()=>{rd();const k=($("#np").value||"").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,20),n=($("#nn").value||"").trim();if(!k||!n)return msg("Enter a plan ID and a name.");if(PC[k])return msg("This plan ID already exists.");PC[k]={...PDEF.basic,name:n,price:0,years:1};draw();msg("Plan added. Set its price and limits, then press Save plans.",1)};
    $("#sp").onclick=async()=>{rd();
      if(!PC.basic)return msg("The 'basic' plan is required.");
      for(const k in PC){if(!String(PC[k].name||"").trim())return msg("Enter a name for plan '"+k+"'.");for(const [f] of NF)if(PC[k][f]<0)return msg("Plan '"+k+"': negative values are not allowed.")}
      try{await setDoc(doc(db,"config","plans"),PC);planCfg=JSON.parse(JSON.stringify(PC));await log("plans update");msg("Saved.",1)}catch(e){msg("Could not save: "+e.code)}};
  };
  draw();
  
}

const SDEF={headline:"Your business, one scan away",sub:"Customers scan a QR code or tap an NFC card and reach your call button, WhatsApp, Google reviews, products, UPI payment and orders on a single page.",whatsapp:"919193238838",phone:"",address:"154, D Block, Sector 63, Noida, Uttar Pradesh",examples:"",testimonials:""};
async function website(){
  let S={...SDEF};try{const s=await getDoc(doc(db,"config","site"));if(s.exists())S={...SDEF,...s.data()}}catch(e){}
  shell(`<div class="card"><h2>Website details</h2><p class="small">Changes appear on the website immediately. Plan prices come from the Plans tab.</p>
  <label>Headline (text between *asterisks* is highlighted)</label><input data-s="headline" maxlength="80" value="${esc(S.headline)}">
  <label>Line under the headline</label><textarea data-s="sub" rows="3" maxlength="260">${esc(S.sub)}</textarea>
  <label>WhatsApp number (91XXXXXXXXXX)</label><input data-s="whatsapp" type="tel" value="${esc(S.whatsapp)}">
  <label>Call number (optional; leave empty to hide the Call button)</label><input data-s="phone" type="tel" value="${esc(S.phone)}">
  <label>Address</label><input data-s="address" maxlength="160" value="${esc(S.address)}">
  <h2 style="margin-top:16px">Live examples</h2><p class="small">One per line: Name | Category | Link. The link can be <b>/shop/slug</b> or a full https:// address. Leave empty to hide the section.</p>
  <textarea data-s="examples" rows="4" placeholder="Sharma Sweets | Sweet shop | /shop/sharma-sweets">${esc(S.examples)}</textarea>
  <h2 style="margin-top:16px">Testimonials</h2><p class="small">One per line: Name | Business | Their feedback. Only add feedback from real customers.</p>
  <textarea data-s="testimonials" rows="4" placeholder="Ramesh | Sharma Sweets | We get about 10 new orders a day from this page.">${esc(S.testimonials)}</textarea>
  <button class="block" id="ss" style="margin-top:6px">${I("save")} Save website details</button>
  <a class="btn sec block" href="/" target="_blank" style="margin-top:8px">View website</a></div>`,"website");
  $("#ss").onclick=async()=>{const o={};document.querySelectorAll("[data-s]").forEach(e=>o[e.dataset.s]=e.value.trim());
    let w=(o.whatsapp||"").replace(/\D/g,"");if(w.length===10)w="91"+w;
    if(w.length<11||w.length>15)return msg("Enter a valid WhatsApp number (for example 919193238838).");
    o.whatsapp=w;o.phone=(o.phone||"").replace(/[^\d+]/g,"");
    if(!o.headline||!o.address)return msg("Headline and address are required.");
    try{await setDoc(doc(db,"config","site"),o);await log("website update");msg("Saved. The website is updated.",1)}catch(e){msg("Could not save: "+e.code)}};
}
async function orders(){
  shell('<div class="card"><h2>All orders</h2><div id="ol">Loading…</div></div>',"orders");
  try{const s=await getDocs(collectionGroup(db,"orders"));const a=s.docs.map(d=>({shop:d.ref.parent.parent.id,...d.data()})).sort((x,y)=>(y.createdAt?.seconds||0)-(x.createdAt?.seconds||0)).slice(0,100);
    $("#ol").innerHTML=a.map(o=>`<div class="item"><div><b>${esc(o.shop)}</b> <span class="badge">${esc(o.status)}</span><div class="small">${esc(o.name)} · ${esc(o.phone)} · ₹${esc(o.total)}${o.pay?" ("+(o.pay==="upi"?"UPI":"COD")+")":""} · ${o.createdAt?o.createdAt.toDate().toLocaleString():""}</div><div class="small">${esc((o.items||[]).map(i=>i.n+" "+(i.u?i.q+" "+i.u:"× "+i.q)).join(", "))}</div></div></div>`).join("")||"No orders yet."}
  catch(e){$("#ol").textContent="Could not load: "+e.code}
}
onAuthStateChanged(auth,async u=>{
  if(!u)return login();
  me=u;
  try{const a=await getDoc(doc(db,"admins",u.uid));
    if(!a.exists()){await signOut(auth);return login("This account is not an admin. Your UID: "+u.uid)}
    await ensurePlans();try{await loadReqs()}catch(e){}
    pendingCount()?requests():list();
  }catch(e){login("Admin check failed: "+e.code)}
});
