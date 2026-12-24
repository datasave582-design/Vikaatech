
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithPopup,signInWithRedirect,getRedirectResult,GoogleAuthProvider,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,signOut,reauthenticateWithPopup,linkWithPopup,sendEmailVerification} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {initializeAppCheck,ReCaptchaV3Provider} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";
import {getFirestore,doc,getDoc,setDoc,updateDoc,increment,query,collection,where,limit,getDocs,serverTimestamp,addDoc,onSnapshot,orderBy,deleteDoc,writeBatch,runTransaction} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ====== Firebase config ======
// Google sign-in is most reliable when the sign-in handler is served from the site's own domain. That only exists
// when the domain is connected to Firebase Hosting, so we check for it. Otherwise Firebase's default domain is used.
const SAME_ORIGIN_AUTH=false; // false = site on Hostinger / any normal hosting. Set true only if the domain is connected to Firebase Hosting.
let ON_FIREBASE_HOSTING=false;
if(SAME_ORIGIN_AUTH&&!/(^|\.)(web\.app|firebaseapp\.com)$|^(localhost|127\.0\.0\.1)$/.test(location.hostname)){try{const r=await fetch("/__/firebase/init.json",{cache:"no-store"});const j=r.ok?await r.json():null;ON_FIREBASE_HOSTING=!!(j&&j.projectId)}catch(e){}}
const AUTH_DOMAIN=ON_FIREBASE_HOSTING?location.host:"vikaatech-7a6c8.firebaseapp.com";
const firebaseConfig={apiKey:"AIzaSyD8G0mZYv76GbtJUth_bS_sL2h7Wza098U",authDomain:AUTH_DOMAIN,projectId:"vikaatech-7a6c8",storageBucket:"vikaatech-7a6c8.firebasestorage.app",messagingSenderId:"893622934173",appId:"1:893622934173:web:d83be7ba30ca7e47c3d274",measurementId:"G-9371BRMG82"};
// Links, QR codes and NFC cards always use the official domain (never whatever domain the page was opened on).
// Leave empty to use whatever domain the site is opened on. When you get your own domain, put it here, e.g. "https://vikaatech.in"
const SITE_URL="";
const BASE_URL=SITE_URL||location.origin;
// =============================

const app=initializeApp(firebaseConfig);
// App Check blocks scripts/bots that call your database directly. Enable it in Firebase Console, then paste the reCAPTCHA v3 site key here.
const APPCHECK_SITE_KEY="";
if(APPCHECK_SITE_KEY)initializeAppCheck(app,{provider:new ReCaptchaV3Provider(APPCHECK_SITE_KEY),isTokenAutoRefreshEnabled:true});
const auth=getAuth(app),db=getFirestore(app);
const googleLogin=async()=>{const p=new GoogleAuthProvider();try{return await signInWithPopup(auth,p)}catch(e){if(["auth/popup-blocked","auth/operation-not-supported-in-this-environment"].includes(e.code))return signInWithRedirect(auth,p);throw e}};
getRedirectResult(auth).catch(()=>{});

const RESERVED=["admin","app","api","www","login","logout","shop","shops","index","vikaatech","vikaa","support","official","help","static","assets","js","css","icons","theme"];

const $=s=>document.querySelector(s),root=$("#app");
const I=n=>`<svg class="ic"><use href="/icons.svg#i-${n}"/></svg>`;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl=u=>/^(https?:\/\/|tel:|mailto:)/i.test(u||"")?u:"#";
const safeImg=u=>/^(https?:\/\/|data:image\/(jpeg|png|webp);base64,)/i.test(u||"")?u:"";
let MENU_SRC="",MENU_ITEMS=[],MENU_NAME="";
document.addEventListener("click",e=>{if(!e.target.closest("#mnu")||(!MENU_SRC&&!MENU_ITEMS.length))return;const o=document.createElement("div");o.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.92);overflow:auto;padding:12px;text-align:center";let i;if(MENU_SRC){i=document.createElement("img");i.src=MENU_SRC;i.alt="Menu";i.style.cssText="max-width:100%;height:auto;border-radius:8px"}else{const g={};MENU_ITEMS.forEach(p=>{const c=(p.c||"").trim()||"Menu";(g[c]=g[c]||[]).push(p)});i=document.createElement("div");i.style.cssText="max-width:520px;margin:30px auto 20px;background:#fff8ec;color:#1d1d1f;border-radius:12px;padding:22px 18px;text-align:left";i.innerHTML='<h2 style="text-align:center;margin:0 0 4px">'+esc(MENU_NAME)+'</h2><p style="text-align:center;margin:0 0 14px;color:#777;letter-spacing:3px">MENU</p>'+Object.keys(g).map(k=>'<h3 style="color:#c2410c;margin:16px 0 6px;border-bottom:2px solid #c2410c">'+esc(k)+'</h3>'+g[k].map(p=>'<div style="display:flex;justify-content:space-between;gap:10px;padding:5px 0"><span>'+esc(p.n)+(p.d?'<br><small style="color:#777">'+esc(p.d)+'</small>':'')+'</span><b>'+(p.p?'\u20B9'+esc(p.p):'')+'</b></div>').join('')).join('')}const c=document.createElement("button");c.textContent="Close";c.style.cssText="position:fixed;top:12px;right:12px;z-index:10000";c.onclick=()=>o.remove();o.onclick=ev=>{if(ev.target===o)o.remove()};o.append(i,c);document.body.append(o)});
const bg=u=>safeImg(u)?`background-image:url('${esc(safeImg(u))}')`:"";
const slugify=s=>s.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40);
const CATS=["Retail Shop","Restaurant / Sweet Shop","Clinic","Dental Clinic","Hospital","Diagnostic Lab","Salon","Spa / Beauty Parlour","Gym","Yoga / Dance Class","Coaching Centre","Tuition / Study Centre","School","Hotel","Service Provider","Other"];
const ICON={"Google Review":"star","WhatsApp":"chat","Instagram":"camera","Facebook":"thumb","YouTube":"play","Website":"globe","Google Maps":"pin","Phone Call":"phone","Email":"mail","UPI Payment":"card","Product Catalogue":"bag","Menu":"book","Online Order":"cart","Other":"link"};
const LTYPES=Object.keys(ICON);
const BRC={"Google Review":"#fbbc04","WhatsApp":"#25d366","Instagram":"#dd2a7b","Facebook":"#1877f2","YouTube":"#ff0000","Website":"#0ea5e9","Google Maps":"#34a853","Phone Call":"#16a34a","Email":"#ea4335","UPI Payment":"#6d28d9","Product Catalogue":"#f97316","Menu":"#e11d48","Online Order":"#f59e0b","Other":"#64748b"};
const IG="linear-gradient(45deg,#feda75,#fa7e1e 25%,#d62976 55%,#962fbf 80%,#4f5bd5)";
const BSVG={"Instagram":'<svg class="ic" viewBox="0 0 24 24" style="fill:none;stroke:#fff;stroke-width:2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" style="fill:#fff;stroke:none"/></svg>',"Facebook":'<svg class="ic" viewBox="0 0 24 24" style="fill:#fff;stroke:none"><path d="M14 8.5V7c0-.7.3-1 1-1h2V3h-2.7C11.6 3 10 4.6 10 7v1.5H8V12h2v9h4v-9h2.6l.4-3.5z"/></svg>',"YouTube":'<svg class="ic" viewBox="0 0 24 24" style="fill:#fff;stroke:none"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>',"WhatsApp":'<svg class="ic" viewBox="0 0 24 24" style="fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z" style="fill:#fff;stroke:none"/></svg>'};
const brand=t=>({c:BRC[t]||"#64748b",g:t==="Instagram"?IG:"",s:BSVG[t]||I(ICON[t]||"link")});
let SUPPORT_WA="919193238838"; // overridden by Admin -> Website
getDoc(doc(db,"config","site")).then(s=>{if(s.exists()&&/^\d{11,15}$/.test(s.data().whatsapp||""))SUPPORT_WA=s.data().whatsapp}).catch(()=>{});
const canU=(PL,k)=>{const p=PL[k]||{};return p.units===undefined?k==="business":!!p.units};
const UN={pc:{s:1,m:20,l:"pc"},kg:{s:.25,m:20,l:"kg"},g:{s:50,m:5000,l:"g"}},UL=p=>(UN[p.u]||UN.pc).l,IQ=i=>i.u?i.q+" "+i.u:"× "+i.q,IQe=i=>esc(IQ(i));
const PDEF={basic:{name:"Simple",price:1500,years:3,links:8,products:100,upi:false,orders:false,units:false,delivery:false,dynamicQr:true}};
const getPlans=async()=>{try{const s=await getDoc(doc(db,"config","plans"));const d=s.exists()?s.data():{},o={basic:{...PDEF.basic,...(d.basic||{})}};for(const k in d)if(k!=="basic"&&d[k]&&typeof d[k]==="object")o[k]={...PDEF.basic,...d[k]};return o}catch(e){return PDEF}};
const parseLoc=t=>{t=String(t||"").trim();const N="(-?\\d{1,3}(?:\\.\\d+)?)";const m=t.match(new RegExp("!3d"+N+"!4d"+N))||t.match(new RegExp("@"+N+",\\s*"+N))||t.match(new RegExp("[?&](?:q|query|ll|destination)="+N+"(?:,|%2C)\\s*"+N,"i"))||t.match(new RegExp("^"+N+"\\s*[, ]\\s*"+N+"$"));if(!m)return null;const la=+m[1],lo=+m[2];return Math.abs(la)<=90&&Math.abs(lo)<=180?{lat:Math.round(la*1e6)/1e6,lng:Math.round(lo*1e6)/1e6}:null};
const pk=(b,PL)=>PL[b.plan]?b.plan:"basic";
const AUTHERR={"auth/invalid-credential":"Incorrect email or password.","auth/wrong-password":"Incorrect email or password.","auth/user-not-found":"No account found for this email. Use Sign up to create one.","auth/email-already-in-use":"This email is already registered. Please log in instead.","auth/weak-password":"Password must be at least 8 characters.","auth/invalid-email":"Enter a valid email address.","auth/missing-password":"Enter your password.","auth/popup-closed-by-user":"The sign-in window was closed before finishing.","auth/cancelled-popup-request":"The sign-in window was closed before finishing.","auth/popup-blocked":"Your browser blocked the sign-in window. Allow pop-ups and try again.","auth/network-request-failed":"Network error. Check your internet connection and try again.","auth/too-many-requests":"Too many attempts. Please wait a few minutes and try again.","auth/operation-not-allowed":"This sign-in method is not turned on yet. In Firebase Console > Authentication > Sign-in method, enable Google and Email/Password.","auth/password-does-not-meet-requirements":"Password is too weak. Use at least 8 characters with uppercase, lowercase and a number.","auth/web-storage-unsupported":"Your browser is blocking cookies or storage, so sign-in cannot work. Turn off private mode, allow cookies, or open this page in Chrome.","auth/operation-not-supported-in-this-environment":"Sign-in is not supported in this browser. Please open this page in Chrome.","auth/internal-error":"Sign-in failed because of a temporary problem. Please try again.","auth/user-disabled":"This account has been disabled. Please contact VikaaTech.","auth/account-exists-with-different-credential":"This email is already registered with another sign-in method. Use that method to log in.","auth/missing-email":"Enter your email address.","auth/unauthorized-domain":"This domain is not authorized for sign-in. Add it in Firebase Console: Authentication > Settings > Authorized domains."};
const errText=e=>AUTHERR[e.code]||(e.code==="permission-denied"?"Permission denied. The database rules may not be deployed yet.":(e.code==="unavailable"?"Network problem. Check your internet connection and try again.":(e.code||e.message||"Something went wrong")));

const DAYNAMES=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const hm12=t=>{const[h,m]=String(t).split(":").map(Number);return ((h+11)%12+1)+":"+String(m).padStart(2,"0")+" "+(h<12?"AM":"PM")};
const fdate=d=>new Date(d+"T00:00:00").toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"});
const TYPE=c=>{c=String(c||"");if(/clinic|hospital|doctor|dental|diagnostic|pathology|\blab\b|nursing|physio/i.test(c))return"clinic";if(/salon|\bspa\b|beauty|parlou?r|barber|makeup/i.test(c))return"salon";if(/gym|fitness|yoga|dance|zumba|crossfit|sports|swimming|martial/i.test(c))return"gym";if(/coaching|school|tuition|academy|institute|study|college|training/i.test(c))return"coach";if(/service/i.test(c))return"service";return"shop"};
const isClinic=c=>TYPE(c)==="clinic",BOOKTYPES=["clinic","salon","gym","coach","service"];
const PROF={
clinic:{tab:"Doctors",ttl:"Doctors & consultations",step1:"1. Choose doctor & consultation",item:"Consultation / service",ph:"General consultation",price:"Fee (₹)",prov:"Doctor name",provPh:"Dr. Sharma",place:"clinic",dm:15,multi:false,tok:true,book:"Book appointment",bTitle:"Book a doctor appointment",pr:"doctor",pick:"Choose a doctor and consultation.",who:"Patient",whoP:"Patients",bk:"Appointments",q:"Today's queue",nameLbl:"Patient name *",noteLbl:"Age & problem (optional)",what:"an appointment",sent:"Appointment booked ✓",doneTxt:"The clinic will confirm your appointment.",rec:"visit",medL:"Medicine given",noteL2:"Complaint / diagnosis",intro:"Add each doctor and consultation with its fee and time. Patients choose a doctor, a day and a free time slot on your page. Type the same doctor name on each of their consultations so each doctor has separate time slots."},
salon:{tab:"Services",ttl:"Services & prices",step1:"1. Choose services",item:"Service name",ph:"Haircut",price:"Price (₹)",prov:"Stylist / staff (optional)",provPh:"Riya",place:"salon",dm:30,multi:true,tok:true,book:"Book appointment",bTitle:"Book an appointment",pr:"stylist",pick:"Select your services.",who:"Client",whoP:"Clients",bk:"Bookings",q:"Today's queue",nameLbl:"Your name *",noteLbl:"Note (optional)",what:"an appointment",sent:"Booking sent ✓",doneTxt:"The salon will confirm your booking.",rec:"service record",medL:"Products / colour used",noteL2:"Service done / notes",intro:"Add each service with its price and the time it takes. If you have several stylists, type the stylist's name on each service so each has separate time slots. Customers pick services, a day and a free time slot on your page."},
gym:{tab:"Plans & classes",ttl:"Memberships & classes",step1:"1. Choose a plan or class",item:"Plan / class name",ph:"Free trial class",price:"Fee (₹)",prov:"Trainer / batch (optional)",provPh:"Morning batch - Amit",place:"gym",dm:60,multi:false,tok:false,book:"Book free trial",bTitle:"Book a class / free trial",pr:"trainer",pick:"Choose a plan or class.",who:"Member",whoP:"Members",bk:"Class bookings",q:"Today's list",nameLbl:"Your name *",noteLbl:"Fitness goal (optional)",what:"a class",sent:"Class booked ✓",doneTxt:"The gym will confirm your booking.",rec:"session record",medL:"Plan / package",noteL2:"Progress / notes",intro:"Add each membership plan, class or free trial with its fee and duration. Members choose one, a day and a free time slot on your page. Type the same trainer / batch name on each class so each has separate time slots."},
coach:{tab:"Courses & demo",ttl:"Courses & demo classes",step1:"1. Choose a course or demo class",item:"Course / class name",ph:"Free demo class",price:"Fee (₹)",prov:"Teacher / batch (optional)",provPh:"Maths - Mr. Verma",place:"institute",dm:60,multi:false,tok:false,book:"Book demo class",bTitle:"Book a demo class",pr:"teacher",pick:"Choose a course or demo class.",who:"Student",whoP:"Students",bk:"Demo bookings",q:"Today's list",nameLbl:"Student name *",noteLbl:"Class / subject (optional)",what:"a demo class",sent:"Demo class booked ✓",doneTxt:"The institute will confirm your booking.",rec:"class record",medL:"Course / batch",noteL2:"Progress / notes",intro:"Add each course, batch or free demo class with its fee and duration. Students choose one, a day and a free time slot on your page. Type the same teacher / batch name on each course so each has separate time slots."},
service:{tab:"Services",ttl:"Our services",step1:"1. Choose a service",item:"Service name",ph:"AC repair",price:"Charge (₹)",prov:"Technician (optional)",provPh:"Ramesh",place:"team",dm:60,multi:true,tok:false,book:"Book a visit",bTitle:"Book a visit",pr:"technician",pick:"Select your services.",who:"Customer",whoP:"Customers",bk:"Visit bookings",q:"Today's visits",nameLbl:"Your name *",noteLbl:"Address / problem (optional)",what:"a visit",sent:"Visit booked ✓",doneTxt:"The team will confirm your visit.",rec:"service record",medL:"Parts / materials used",noteL2:"Work done / notes",intro:"Add each service with its charge and the time it usually takes. Customers choose services, a day and a free time slot on your page. Type the technician's name on each service for separate time slots."}};
PROF.shop={...PROF.salon,tok:false,book:"Book a slot",bTitle:"Book a slot",who:"Customer",whoP:"Customers",doneTxt:"We will confirm your booking.",sent:"Booking sent ✓",what:"a booking",place:"shop"};
const LB=c=>PROF[TYPE(c)];
const provKey=r=>{const a=String(r).toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,12);return a||Array.from(String(r)).reduce((x,c)=>(x*31+c.codePointAt(0))>>>0,7).toString(36).slice(0,10)};
let gTok=null;const loadJs=u=>new Promise((o,n)=>{const e=document.createElement("script");e.src=u;e.onload=o;e.onerror=n;document.head.appendChild(e)});
let drvOn=false,gFolder=null;
async function driveConnect(){ // token stays in memory only (valid ~1 hour)
  const p=new GoogleAuthProvider();p.addScope("https://www.googleapis.com/auth/drive.file");
  const u=auth.currentUser,has=u.providerData.some(i=>i.providerId==="google.com");
  let r;try{r=await(has?reauthenticateWithPopup:linkWithPopup)(u,p)}catch(e){throw new Error("Google sign-in is required for Drive ("+(e.code||"error")+")")}
  gTok=GoogleAuthProvider.credentialFromResult(r).accessToken;gFolder=null;return gTok}
async function driveSave(blob,name,w){ // uploads into the owner's "VikaaTech Photos" Drive folder
  const H={Authorization:"Bearer "+gTok},J={...H,"Content-Type":"application/json"},ck=r=>{if(!r.ok)throw new Error("Drive "+r.status);return r};
  if(!gFolder){
    const q=encodeURIComponent("name='VikaaTech Photos' and mimeType='application/vnd.google-apps.folder' and trashed=false");
    const j=await ck(await fetch("https://www.googleapis.com/drive/v3/files?q="+q+"&fields=files(id)",{headers:H})).json();
    gFolder=j.files&&j.files[0]?j.files[0].id:(await ck(await fetch("https://www.googleapis.com/drive/v3/files",{method:"POST",headers:J,body:JSON.stringify({name:"VikaaTech Photos",mimeType:"application/vnd.google-apps.folder"})})).json()).id;
  }
  const bd="vkb"+Date.now(),body=new Blob(["--"+bd+"\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n"+JSON.stringify({name,parents:[gFolder]})+"\r\n--"+bd+"\r\nContent-Type: "+blob.type+"\r\n\r\n",blob,"\r\n--"+bd+"--"]);
  const id=(await ck(await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id",{method:"POST",headers:{...H,"Content-Type":"multipart/related; boundary="+bd},body})).json()).id;
  await ck(await fetch("https://www.googleapis.com/drive/v3/files/"+id+"/permissions",{method:"POST",headers:J,body:JSON.stringify({role:"reader",type:"anyone"})}));
  return "https://lh3.googleusercontent.com/d/"+id+"=w"+w}
async function savePhoto(f,mx,q,cr){ // Drive if enabled, otherwise (or on failure) a small image stored in Firebase
  if(drvOn&&gTok){
    try{const w=Math.min(1600,Math.max(mx*2,900)),bl=await(await fetch(await shrink(f,w,.85,cr))).blob();
      return await driveSave(bl,"vikaatech-"+Date.now()+(bl.type==="image/webp"?".webp":".jpg"),w)}
    catch(e){if(/40[13]/.test(e.message)){gTok=null;drvOn=false}msg("Could not save to Drive ("+e.message+"). The photo was stored in Firebase instead."+(drvOn?"":" Tick the Drive option again to retry."))}
  }
  return shrink(f,mx,q,cr)}
async function driveImg(){ // Google Drive Picker (drive.file scope, token in memory only)
  await driveConnect();
  if(!window.gapi)await loadJs("https://apis.google.com/js/api.js");
  await new Promise(o=>gapi.load("picker",o));
  const id=await new Promise(o=>new google.picker.PickerBuilder().addView(new google.picker.DocsView(google.picker.ViewId.DOCS_IMAGES)).setOAuthToken(gTok).setDeveloperKey(firebaseConfig.apiKey).setAppId(firebaseConfig.messagingSenderId).setCallback(d=>{if(d.action==="picked")o(d.docs[0].id);else if(d.action==="cancel")o(null)}).build().setVisible(true));
  if(!id)return null;const x=await fetch("https://www.googleapis.com/drive/v3/files/"+id+"?alt=media",{headers:{Authorization:"Bearer "+gTok}});
  if(!x.ok)throw new Error("Could not read the Drive file (is the Drive API enabled?)");return await x.blob();
}
const msg=(t,ok)=>{const m=$("#msg");if(m){m.textContent=t;m.className="msg"+(ok?" ok":"");m.style.display="block";scrollTo(0,0)}};
const shrink=(f,max,q,cr)=>new Promise(r=>{const i=new Image();i.onload=()=>{let sx=0,sy=0,sw=i.width,sh=i.height;if(cr==="sq"){const m=Math.min(sw,sh);sx=(sw-m)/2;sy=(sh-m)/2;sw=sh=m}else if(cr==="wd"){const h=Math.min(sh,sw*3/4);sy=(sh-h)/2;sh=h}
const k=Math.min(1,max/Math.max(sw,sh)),c=document.createElement("canvas");c.width=Math.round(sw*k);c.height=Math.round(sh*k);c.getContext("2d").drawImage(i,sx,sy,sw,sh,0,0,c.width,c.height);
let u=c.toDataURL("image/webp",q);if(!u.startsWith("data:image/webp"))u=c.toDataURL("image/jpeg",q);r(u)};i.src=URL.createObjectURL(f)});
const isOpen=(a,z)=>{if(!a||!z)return null;const n=new Date(),m=n.getHours()*60+n.getMinutes(),p=s=>{const[h,i]=s.split(":");return +h*60+ +i},x=p(a),y=p(z);return x<=y?m>=x&&m<y:m>=x||m<y};
const gReviewUrl=b=>{const g=(b.gplace||"").trim();if(/^https:\/\/[^\s]+$/i.test(g))return g;if(/^[A-Za-z0-9_-]{10,200}$/.test(g))return "https://search.google.com/local/writereview?placeid="+encodeURIComponent(g);const l=(b.links||[]).find(l=>l.type==="Google Review"&&l.enabled&&/^https?:\/\//i.test(l.url||""));return l?l.url:""};
const qrSlug=()=>{const m=location.pathname.match(/^\/q\/([a-z0-9-]+)\/?$/);return m?m[1]:null};
const shopSlug=()=>{const m=location.pathname.match(/^\/shop\/([a-z0-9-]+)/);return m?m[1]:new URLSearchParams(location.search).get("shop")};

// ---------- Dynamic QR: /q/<name> opens the owner's current destination ----------
async function renderQr(slug){
  root.innerHTML='<div class="w"><div class="card" style="text-align:center">Opening…</div></div>';
  let b;try{const s=await getDoc(doc(db,"businesses",slug));b=s.exists()?s.data():null}catch(e){b=null}
  if(!b||b.status!=="active"){root.innerHTML='<div class="w"><div class="card"><h2>Page not found</h2><p class="small">This QR code is not active right now.</p></div></div>';return}
  const PL=await getPlans(),P=PL[pk(b,PL)],dest=P.dynamicQr!==false&&/^https:\/\/[^\s]+$/i.test(b.qrUrl||"")?b.qrUrl:"";
  const shop="/shop/"+slug+"?src=qr";
  if(!dest){location.replace(shop);return}
  try{await Promise.race([updateDoc(doc(db,"businesses",slug),{visits:increment(1),qrVisits:increment(1)}),new Promise(r=>setTimeout(r,900))])}catch(e){}
  location.replace(dest);
}

// ---------- Public page ----------
async function renderPublic(slug){
  root.innerHTML='<div class="w">Loading…</div>';
  let b;try{const s=await getDoc(doc(db,"businesses",slug));b=s.exists()?s.data():null}catch(e){b=null}
  if(!b||b.status!=="active"){root.innerHTML='<div class="w"><div class="card"><h2>Page not found</h2><p class="small">This business page does not exist or is not available right now.</p></div></div>';return}
  const PL=await getPlans(),P=PL[pk(b,PL)],CU=canU(PL,pk(b,PL));
  document.title=b.name+" – VikaaTech";
  try{if(!sessionStorage.getItem("v_"+slug)){sessionStorage.setItem("v_"+slug,1);const s=new URLSearchParams(location.search).get("src"),u={visits:increment(1)};if(s==="nfc")u.nfcVisits=increment(1);if(s==="qr")u.qrVisits=increment(1);updateDoc(doc(db,"businesses",slug),u).catch(()=>{})}}catch(e){}
  const links=(b.links||[]).filter(l=>l.enabled&&l.url).slice(0,P.links),pr=P.products?(b.products||[]).slice(0,P.products).map(p=>CU?p:{...p,u:"pc"}):[],url=BASE_URL+"/shop/"+slug,op=isOpen(b.open,b.close),upi=P.upi&&b.upi?b.upi:"",ord=!!P.orders&&pr.length>0,dl=ord&&!!P.delivery&&TYPE(b.category)!=="clinic"&&+b.dkm>0&&b.dlat!=null&&b.dlng!=null&&isFinite(+b.dlat)&&isFinite(+b.dlng),kmTo=(la,lo)=>{const dy=(la-b.dlat)*110.574,dx=(lo-b.dlng)*111.32*Math.cos(b.dlat*Math.PI/180);return Math.sqrt(dx*dx+dy*dy)};
  const mo=P.menu!==false;MENU_SRC=mo?safeImg(b.menuImg):"";MENU_ITEMS=mo?pr.filter(p=>p&&p.n):[];MENU_NAME=b.name||"";const TKN0=!!(P.token&&b.tokenOn===true),TKN=TKN0&&LB(b.category).tok,SV=(P.booking||TKN0)?(b.svc||[]).filter(x=>x&&x.n&&+x.m>0).slice(0,40):[],bkOn=SV.length>0;
  const rvUrl=gReviewUrl(b),RV=(b.reviews||[]).filter(x=>typeof x==="string"&&x.trim()).slice(0,10);
  const wa=b.whatsapp?"https://wa.me/"+b.whatsapp.replace(/\D/g,""):"",map=b.maps||(b.address?"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(b.address):"");
  const pcard=(p,i)=>`<div class="pc">${safeImg(p.img)?`<img loading="lazy" decoding="async" alt="${esc(p.n)}" src="${esc(safeImg(p.img))}" style="object-fit:${p.cr==="org"?"contain":"cover"}">`:""}<div><b>${esc(p.n)}</b>${p.p?`<em>₹${esc(p.p)}<small> / ${UL(p)}</small></em>`:""}${p.d?`<p>${esc(p.d)}</p>`:""}${ord?`<div class="qb"><button class="sec mn" data-i="${i}" aria-label="Decrease">−</button><b class="qv" data-i="${i}">0</b><button class="pl" data-i="${i}" aria-label="Increase">+</button></div>`:""}</div></div>`;
  const tabbar=`<div class="tb2"><button class="act" data-v="vh">${I("store")} Home</button><button data-v="vs">${I("bag")} Shop (${pr.length})</button>${ord?`<button data-v="vo">${I("box")} My orders</button>`:""}</div>`;
  const shopView=pr.length?`<div id="vs" style="display:none"><div class="hd"><h2>${esc(b.name)} – Shop</h2></div><p class="small" style="margin-top:0">${ord?"Choose your items, then tap “Place order” below.":"Our products and services"}</p><div class="pg">${(()=>{const g={};pr.forEach((p,i)=>{const c=(p.c||"").trim()||"Menu";(g[c]=g[c]||[]).push(i)});const ks=Object.keys(g);return ks.length===1&&ks[0]==="Menu"?pr.map(pcard).join(""):ks.map(c=>`<h3 style="grid-column:1/-1;margin:14px 0 2px;text-align:left">${esc(c)}</h3>`+g[c].map(i=>pcard(pr[i],i)).join("")).join("")})()}</div></div>`:"";
  const ordView=ord?`<div id="vo" style="display:none"><div class="hd"><h2>My orders</h2></div><div id="ml" class="small">Loading…</div></div>`:"";
  root.innerHTML=`${pr.length?tabbar:""}<div class="cover" style="${bg(b.banner)}"></div><div class="pb"><div id="vh"><div class="shoplogo" style="${bg(b.logo)}"></div>
  <h1>${esc(b.name)}</h1><div class="small">${esc(b.category)}${b.owner?" · "+esc(b.owner):""}</div>
  ${op===null?"":`<p><span class="badge ${op?"ok":"bad"}">${op?"Open now":"Closed now"}</span></p>`}
  <p>${esc(b.description)}</p>
  <div class="acts">${MENU_SRC||MENU_ITEMS.length?`<button id="mnu">${I("store")} View Menu</button>`:""}${bkOn?`<button id="bkgo">${I("clock")} ${esc(LB(b.category).book)}</button>`:""}${b.mobile?`<a class="btn" href="tel:${esc(b.mobile)}">${I("phone")} Call</a>`:""}${wa?`<a class="btn" href="${esc(wa)}">${I("chat")} WhatsApp</a>`:""}${map?`<a class="btn sec" target="_blank" rel="noopener" href="${esc(map)}">${I("nav")} Directions</a>`:""}<button class="sec" id="vc">${I("contact")} Save contact</button></div>
  ${links.filter(l=>!(rvUrl&&l.type==="Google Review")).map(l=>{const B=brand(l.type);return `<a class="lb" style="--bc:${B.c}" target="_blank" rel="noopener" href="${esc(safeUrl(l.url))}"><span class="li" style="background:${B.g||B.c}">${B.s}</span>${esc(l.type)}<span class="ch">${I("chev")}</span></a>`}).join("")}
  ${rvUrl?`<div class="card" style="text-align:left"><h2>${I("star")} Review us on Google</h2><p class="small" style="margin-top:-4px">${RV.length?"Visited us? Copy a sample, tap “Write review on Google” and paste it. Please change it into your own words and give an honest rating.":"Visited us? Tap below and share your honest experience on Google."}</p><a class="btn block" target="_blank" rel="noopener" href="${esc(rvUrl)}">${I("star")} Write review on Google</a>${RV.length?`<div style="margin-top:10px">${RV.map((t,i)=>`<div class="oc"><div>${esc(t)}</div><button class="sec rvb" data-i="${i}" style="margin-top:8px">${I("copy")} Copy</button></div>`).join("")}</div>`:""}</div>`:""}
  ${pr.length?`<div class="card" style="margin-top:14px"><div class="hd"><h2>${ord?"Order online":"Products & services"}</h2><button class="sec" data-v="vs">Open shop</button></div>${dl?`<p class="small" style="margin:0 0 8px;text-align:left">${I("pin")} Home delivery within ${esc(b.dkm)} km of the shop</p>`:""}<div class="sl">${pr.slice(0,5).map((p,i)=>pcard(p,i)).join("")}</div>${pr.length>5?`<button class="sec block" data-v="vs">See all ${pr.length} products</button>`:""}</div>`:""}
  ${bkOn?`<div class="card" style="text-align:left"><h2>${esc(LB(b.category).ttl)}</h2>${(()=>{const g=[];SV.forEach((x,i)=>{const r=x.r||"";let h=g.find(y=>y.r===r);if(!h){h={r,l:[]};g.push(h)}h.l.push([x,i])});return g.map(h=>(h.r?`<div class="row" style="justify-content:space-between;align-items:center;margin-top:12px"><b>${esc(h.r)}</b><button class="sec sm bkg" data-i="${h.l[0][1]}" style="flex:none">Book</button></div>`:"")+h.l.map(([x])=>`<div class="row" style="justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)"><span>${esc(x.n)}<br><span class="small">${+x.m} min</span></span><b>₹${esc(x.p)}</b></div>`).join("")).join("")})()}<button class="block" id="bkgo2" style="margin-top:12px">${I("clock")} ${esc(LB(b.category).book)}</button></div>`:""}
  ${upi?`<div class="card"><h2>Pay with UPI</h2><div id="upq"></div><p class="small">${esc(upi)}</p><a class="btn block" href="upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(b.name)}&cu=INR">Pay now</a></div>`:""}
  <div class="card" style="text-align:left"><h2>Location & hours</h2><p style="margin-top:0">${esc(b.address)}</p><p class="small" style="margin-bottom:0">${I("clock")} ${esc(b.open)} – ${esc(b.close)}</p></div>
  </div>${shopView}${ordView}
  <button class="block" id="sh">${I("share")} Share this page</button><p class="small">Powered by <b>VikaaTech</b></p><div style="height:70px"></div></div>
  <div id="cb"><span id="ct"></span><button id="go">Place order</button></div><div id="co"><div id="cc"></div></div><div id="bo"><div id="bc"></div></div>`;
  if(upi)new QRCode($("#upq"),{text:`upi://pay?pa=${upi}&pn=${b.name}&cu=INR`,width:170,height:170});
  document.querySelectorAll(".rvb").forEach(x=>x.onclick=()=>{const t=RV[+x.dataset.i],ok=()=>{x.textContent="Copied ✓ Now tap “Write review on Google”"};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok).catch(()=>prompt("Copy this review:",t));else prompt("Copy this review:",t)});
  $("#sh").onclick=()=>navigator.share?navigator.share({title:b.name,url}):navigator.clipboard.writeText(url).then(()=>alert("Link copied"));
  $("#vc").onclick=async()=>{const v=`BEGIN:VCARD\nVERSION:3.0\nFN:${b.name}\nORG:${b.name}\nTEL;TYPE=CELL:${b.mobile||""}\nADR:;;${(b.address||"").replace(/[\n;]/g," ")};;;;\nURL:${url}\nEND:VCARD`;
    // One-tap save: phone share sheet (Contacts), or iPhone "Add contact" screen, else a normal download
    const f=new File([v],slug+".vcf",{type:"text/vcard"});
    if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:b.name});return}catch(e){if(e&&e.name==="AbortError")return}}
    const u=URL.createObjectURL(new Blob([v],{type:"text/vcard"}));
    if(/iPhone|iPad|iPod/i.test(navigator.userAgent)){location.href=u;return}
    const a=document.createElement("a");a.href=u;a.download=slug+".vcf";a.click()};
  const show=v=>{["vh","vs","vo"].forEach(k=>{const e=$("#"+k);if(e)e.style.display=k===v?"":"none"});document.querySelectorAll(".tb2 button").forEach(x=>x.classList.toggle("act",x.dataset.v===v));scrollTo(0,0)};
  document.querySelectorAll("[data-v]").forEach(x=>x.onclick=()=>show(x.dataset.v));
  if(bkOn){
    const LBX=LB(b.category),STEP=[10,15,20,30,60].includes(+b.bstep)?+b.bstep:30,OFF=(b.boff===undefined||b.boff===""||b.boff==null)?-1:+b.boff,NDAYS=14;
    const toM=t=>{const[h,m]=String(t||"").split(":").map(Number);return isFinite(h)&&isFinite(m)?h*60+m:NaN},OPEN=toM(b.open),CLOSE=toM(b.close);
    const p2=n=>String(n).padStart(2,"0"),tm=n=>p2(Math.floor(n/60))+":"+p2(n%60),sidOf=(d,n,k)=>d+"_"+p2(Math.floor(n/60))+p2(n%60)+(k?"_"+k:""),ymd=d=>d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate());
    const S={sel:new Set(),date:"",time:null,slots:null};
    const sum=()=>{const l=[...S.sel].map(i=>SV[i]);return{l,k:(l[0]&&l[0].k)||"",prov:(l[0]&&l[0].r)||"",mins:l.reduce((a,x)=>a+(+x.m||0),0),total:Math.round(l.reduce((a,x)=>a+(+x.p||0),0)*100)/100}};
    const days=()=>{const a=[],t=new Date();for(let i=0;i<NDAYS;i++){const d=new Date(t.getFullYear(),t.getMonth(),t.getDate()+i);if(d.getDay()!==OFF)a.push(d)}return a};
    const paintSum=()=>{const e=$("#bsm");if(!e)return;const s=sum();e.innerHTML=s.mins?`<b>${LBX.multi?s.l.length+" service"+(s.l.length>1?"s":""):esc(s.l[0].n)+(s.prov?" · "+esc(s.prov):"")} · ${s.mins} min · ₹${s.total}</b>${S.date&&S.time!=null?`<br>${esc(fdate(S.date))}, ${hm12(tm(S.time))}`:""}`:esc(LBX.pick)};
    const hs=t=>{const h=Math.floor(t/60),m=t%60;return (h%12||12)+(m?":"+p2(m):"")+" "+(h<12?"AM":"PM")};
    const paintSlots=()=>{const el=$("#bsl");if(!el)return;
      if(!sum().mins){el.innerHTML='<span class="small">Complete step 1 first.</span>';return}
      if(!S.date){el.innerHTML='<span class="small">Choose a day first.</span>';return}
      if(S.slots===null){el.innerHTML='<span class="small">Checking free slots…</span>';return}
      if(S.slots==="err"){el.innerHTML='<span class="small">Could not load time slots. Please try again.</span>';return}
      if(!S.slots.length){el.innerHTML='<span class="small">No time slots left on this day. Please try another day.</span>';return}
      const fr=S.slots.filter(x=>x.st==="free").length,bk=S.slots.length-fr,gp=[["Morning",0,720],["Afternoon",720,1020],["Evening",1020,1441]];
      el.innerHTML=`<div class="small" style="flex-basis:100%">${fr} free${bk?" · "+bk+" booked (crossed out)":""}</div>`+gp.map(([nm,a,z])=>{const l=S.slots.filter(x=>x.t>=a&&x.t<z);return l.length?`<div class="small" style="flex-basis:100%;margin-top:6px"><b>${nm}</b></div>`+l.map(x=>x.st==="free"?`<button type="button" class="bchip${S.time===x.t?" on":""}" data-t="${x.t}">${hs(x.t)}</button>`:`<button type="button" class="bchip" disabled title="Booked" style="text-decoration:line-through;opacity:.4;cursor:not-allowed">${hs(x.t)}</button>`).join(""):""}).join("")+(fr?"":'<div class="small" style="flex-basis:100%;margin-top:6px">All slots are booked on this day. Please try another day.</div>');
      el.querySelectorAll(".bchip[data-t]").forEach(x=>x.onclick=()=>{S.time=+x.dataset.t;paintSlots();paintSum()})};
    const loadSlots=async()=>{S.slots=null;S.time=null;paintSlots();paintSum();const mins=sum().mins;if(!S.date||!mins)return;
      const taken=new Set();try{const q=await getDocs(query(collection(db,"businesses",slug,"slots"),where("date","==",S.date)));q.forEach(d=>taken.add(d.id))}catch(e){S.slots="err";paintSlots();return}
      const PK0=sum().k,need=Math.ceil(mins/STEP),now=new Date(),today=ymd(now)===S.date,nowM=now.getHours()*60+now.getMinutes()+30,out=[];
      if(isFinite(OPEN)&&isFinite(CLOSE)&&CLOSE>OPEN)for(let t=OPEN;t+mins<=CLOSE;t+=STEP){if(today&&t<nowM)continue;let ok=true;for(let k=0;k<need;k++)if(taken.has(sidOf(S.date,t+k*STEP,PK0))){ok=false;break}out.push({t,st:ok?"free":"taken"})}
      S.slots=out;paintSlots()};
    const done=(rec,cid)=>{const t=`Hello ${b.name}, I booked ${LBX.what}.${rec.token?"\nToken: #"+rec.token:""}\nName: ${rec.name}\nMobile: ${rec.phone}\n${rec.prov?"With: "+rec.prov+"\n":""}${rec.svc.map(x=>x.n).join(", ")}\n${fdate(rec.date)}, ${hm12(rec.time)}\nTotal: ₹${rec.total}`;
      $("#bc").innerHTML=`<h2>${esc(LBX.sent)}</h2>${rec.token?`<div class="card" style="text-align:center;margin:8px 0"><small>Your token</small><div style="font-size:42px;font-weight:800;color:var(--brand)">#${rec.token}</div><div class="small" id="nws">Now serving: –</div></div>`:""}<p>${esc(fdate(rec.date))}, <b>${hm12(rec.time)}</b><br>${rec.prov?esc(rec.prov)+" · ":""}${rec.svc.map(x=>esc(x.n)).join(", ")}</p><p class="small">${esc(LBX.doneTxt)} You can also message them on WhatsApp so they see it quickly.</p>${wa?`<a class="btn block" target="_blank" rel="noopener" href="${esc(wa)}?text=${encodeURIComponent(t)}">${I("chat")} Send details on WhatsApp</a>`:""}<button class="sec block" id="bx2" style="margin-top:8px">Close</button>`;
      if(rec.token&&cid)onSnapshot(doc(db,"businesses",slug,"tokens",cid),x=>{const e=$("#nws");if(e&&x.exists())e.textContent="Now serving: "+(x.data().now?"#"+x.data().now:"not started yet")},()=>{});
      S.sel.clear();S.date="";S.time=null;S.slots=null;$("#bx2").onclick=()=>$("#bo").style.display="none"};
    const submit=async()=>{const m=t=>{const e=$("#bm");e.textContent=t;e.style.display="block";e.scrollIntoView&&e.scrollIntoView({block:"nearest"})};
      const s=sum(),n=$("#bn").value.trim(),p=$("#bp").value.replace(/\D/g,"");
      if(!s.mins)return m(LBX.multi?"Please choose at least one service.":"Please choose one option in step 1.");if(!S.date)return m("Please choose a day.");if(S.time==null)return m("Please choose a time slot.");
      if(!n||p.length<10||p.length>15)return m("Enter your name and a valid mobile number (10 digits).");
      const need=Math.ceil(s.mins/STEP),sids=[],bt=writeBatch(db),bref=doc(collection(db,"businesses",slug,"bookings"));
      for(let k=0;k<need;k++){const id=sidOf(S.date,S.time+k*STEP,s.k);sids.push(id);bt.set(doc(db,"businesses",slug,"slots",id),{date:S.date,time:tm(S.time+k*STEP),bid:bref.id})}
      const rec={svc:s.l.map(x=>({n:String(x.n).slice(0,60),p:+x.p||0,m:+x.m||0})),total:s.total,mins:s.mins,date:S.date,time:tm(S.time),sid:sids[0],sids,prov:s.prov,name:n,phone:p,note:$("#bz").value.trim(),status:"new",createdAt:serverTimestamp()};
      bt.set(bref,rec);
      if(TKN){const cid=S.date+(s.k?"_"+s.k:""),cref=doc(db,"businesses",slug,"tokens",cid);
        try{$("#bok").disabled=true;let tk=0;
          await runTransaction(db,async t=>{const c=await t.get(cref);tk=(c.exists()?c.data().n:0)+1;
            if(c.exists())t.update(cref,{n:tk,last:bref.id});else t.set(cref,{n:1,now:0,date:S.date,last:bref.id});
            sids.forEach((id,i)=>t.set(doc(db,"businesses",slug,"slots",id),{date:S.date,time:tm(S.time+i*STEP),bid:bref.id}));
            t.set(bref,{...rec,token:tk})});
          rec.token=tk;done(rec,cid)}
        catch(e){$("#bok").disabled=false;if(e.code==="permission-denied"||e.code==="failed-precondition"||e.code==="aborted"){m("Sorry, that time was just taken by someone else, or booking is not available right now. Please choose another time.");loadSlots()}else m("Your booking could not be sent. Please try again ("+(e.code||"error")+").")}
        return}
      try{$("#bok").disabled=true;await bt.commit();done(rec)}
      catch(e){$("#bok").disabled=false;if(e.code==="permission-denied"){m("Sorry, that time was just taken by someone else, or booking is not available right now. Please choose another time.");loadSlots()}else m("Your booking could not be sent. Please try again ("+(e.code||"error")+").")}};
    const openBook=()=>{$("#bo").style.display="flex";$("#bc").innerHTML=`<h2>${esc(LBX.bTitle)}</h2><div id="bm" class="msg"></div>
      <b style="font-size:14px">${esc(LBX.step1)}</b>${(()=>{const gs=[];SV.forEach((x,i)=>{const k=x.k||"";let g=gs.find(y=>y.k===k);if(!g){g={k,r:x.r||"",l:[]};gs.push(g)}g.l.push([x,i])});return (LBX.multi&&gs.length>1?`<p class="small" style="margin:6px 0 0">One ${LBX.pr} per booking. Choosing a service from another ${LBX.pr} replaces your selection.</p>`:"")+gs.map(g=>(g.r&&gs.length>1?`<div style="margin-top:10px"><b>${esc(g.r)}</b></div>`:"")+g.l.map(([x,i])=>`<label style="margin:8px 0 0;color:var(--text);display:flex;gap:8px;align-items:flex-start"><input type="${LBX.multi?"checkbox":"radio"}" name="bsv" class="bsv" data-i="${i}" ${S.sel.has(i)?"checked":""}><span>${esc(x.n)}${g.r&&gs.length===1?" · "+esc(g.r):""}<br><span class="small">${+x.m} min · ₹${esc(x.p)}</span></span></label>`).join("")).join("")})()}
      <b style="font-size:14px;display:block;margin-top:14px">2. Choose a day</b><div class="bchips">${days().map(d=>`<button type="button" class="bchip${S.date===ymd(d)?" on":""}" data-d="${ymd(d)}">${esc(d.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"}))}</button>`).join("")}</div>
      <b style="font-size:14px;display:block;margin-top:14px">3. Choose a time</b><div class="bchips" id="bsl"></div>
      <b style="font-size:14px;display:block;margin-top:14px">4. Your details</b><input id="bn" placeholder="${esc(LBX.nameLbl)}" maxlength="60"><input id="bp" type="tel" placeholder="Mobile number *" maxlength="15"><input id="bz" placeholder="${esc(LBX.noteLbl)}" maxlength="100">
      <div id="bsm" class="small" style="margin:6px 0 12px"></div><div class="row"><button class="sec" id="bx">Close</button><button id="bok">Confirm booking</button></div>`;
      $("#bx").onclick=()=>$("#bo").style.display="none";$("#bok").onclick=submit;
      document.querySelectorAll(".bsv").forEach(x=>x.onchange=()=>{const i=+x.dataset.i;if(x.checked){[...S.sel].forEach(j=>{if(!LBX.multi||(SV[j].k||"")!==(SV[i].k||""))S.sel.delete(j)});S.sel.add(i)}else S.sel.delete(i);document.querySelectorAll(".bsv").forEach(y=>y.checked=S.sel.has(+y.dataset.i));loadSlots()});
      document.querySelectorAll("#bc [data-d]").forEach(x=>x.onclick=()=>{S.date=x.dataset.d;document.querySelectorAll("#bc [data-d]").forEach(y=>y.classList.toggle("on",y===x));loadSlots()});
      paintSum();paintSlots();if(S.date&&sum().mins)loadSlots()};
    $("#bkgo").onclick=openBook;$("#bkgo2").onclick=openBook;
    document.querySelectorAll(".bkg").forEach(x=>x.onclick=()=>{S.sel.clear();S.sel.add(+x.dataset.i);S.date="";S.time=null;S.slots=null;openBook()});
  }
  if(!ord)return;
  const K="ord_"+slug,K2="ordd_"+slug,ids=()=>{try{return JSON.parse(localStorage.getItem(K)||"[]")}catch(e){return[]}},odata=(()=>{try{return JSON.parse(localStorage.getItem(K2)||"{}")}catch(e){return{}}})();
  const ST={new:"Order sent to the shop. They will call you to confirm."};
  const fmt=t=>t?new Date(t).toLocaleString("en-IN",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"";
  const paint=()=>{const el=$("#ml");if(!el)return;const l=ids().filter(i=>odata[i]);el.innerHTML=(l.length?'<p class="small">Orders sent from this phone. For the delivery status, the shop will contact you on your mobile number.</p>':"")+l.map(i=>{const o=odata[i];return `<div class="oc"><b>#${i.slice(0,6)}</b> <span class="small">${fmt(o.at)}</span><div style="margin:4px 0"><b>${ST.new}</b></div><div class="small">${(o.items||[]).map(x=>esc(x.n)+" "+IQe(x)).join(", ")}</div><b>₹${esc(o.total)}</b>${o.pay?` <span class="small">· ${o.pay==="upi"?"UPI":"Cash on delivery"}</span>`:""}</div>`}).join("")||"You have not placed any orders from this phone yet."};
  paint();
  const cart={},st=p=>UN[p.u]||UN.pc,rd=v=>Math.round(v*1000)/1000,items=()=>pr.map((p,i)=>({n:p.n,p:+p.p||0,q:cart[i]||0,u:p.u||"pc"})).filter(x=>x.q>0),total=()=>Math.round(items().reduce((a,x)=>a+x.p*x.q,0)*100)/100;
  const upd=i=>{document.querySelectorAll(`.qv[data-i="${i}"]`).forEach(e=>e.textContent=cart[i]?cart[i]+" "+(pr[i].u||"pc"):"0");const n=items().length;$("#cb").style.display=n?"flex":"none";$("#ct").textContent=n+(n>1?" items":" item")+" · ₹"+total()};
  document.querySelectorAll(".pl").forEach(x=>x.onclick=()=>{const i=+x.dataset.i,s=st(pr[i]);cart[i]=Math.min(s.m,rd((cart[i]||0)+s.s));upd(i)});
  document.querySelectorAll(".mn").forEach(x=>x.onclick=()=>{const i=+x.dataset.i,s=st(pr[i]);cart[i]=Math.max(0,rd((cart[i]||0)-s.s));upd(i)});
  $("#go").onclick=()=>{$("#co").style.display="flex";$("#cc").innerHTML=`<h2>Your order</h2><div class="small">${items().map(x=>esc(x.n)+" — "+IQe(x)).join("<br>")}</div><p><b>Total: ₹${total()}</b> (the shop will confirm any delivery charge)</p><div id="cm" class="msg"></div>
  <input id="on" placeholder="Your name *" maxlength="60"><input id="op" type="tel" placeholder="Mobile number *" maxlength="15"><input id="oa" placeholder="Delivery address *" maxlength="200"><input id="oz" placeholder="Note (optional)" maxlength="100">
  ${dl?`<div class="card" style="margin:0 0 12px;padding:12px"><b style="font-size:14px">Delivery location</b><p class="small" style="margin:4px 0 8px">This shop delivers within ${esc(b.dkm)} km. Share your location so we can check delivery and the shop can find you.</p><button type="button" class="sec block" id="gl">${I("pin")} Share my location</button><div id="gs" class="small" style="margin-top:8px"></div></div>`:""}
  <div style="margin:0 0 14px"><b style="font-size:14px">Payment</b><label style="margin:8px 0 0;color:var(--text);display:block"><input type="radio" name="pm" value="cod" checked> Cash on delivery</label>${upi&&total()>0?`<label style="margin:8px 0 0;color:var(--text);display:block"><input type="radio" name="pm" value="upi"> Pay by UPI (₹${total()})</label>`:""}</div>
  <div class="row"><button class="sec" id="cx">Back</button><button id="ok">Send order</button></div>`;
    $("#cx").onclick=()=>$("#co").style.display="none";
    let loc=null;
    const gs=(t,ok)=>{const e=$("#gs");if(e){e.textContent=t;e.style.color=ok===undefined?"":ok?"var(--ok)":"var(--bad)"}};
    if(dl)$("#gl").onclick=()=>{
      if(!navigator.geolocation)return gs("Your browser cannot share location. Please open this page in Chrome.",false);
      gs("Getting your location…");$("#gl").disabled=true;
      navigator.geolocation.getCurrentPosition(pos=>{$("#gl").disabled=false;
        loc={lat:Math.round(pos.coords.latitude*1e6)/1e6,lng:Math.round(pos.coords.longitude*1e6)/1e6};loc.km=kmTo(loc.lat,loc.lng);
        if(loc.km<=+b.dkm)gs("You are about "+loc.km.toFixed(1)+" km from the shop. Delivery is available.",true);
        else gs("Sorry, you are about "+loc.km.toFixed(1)+" km away. This shop delivers only within "+b.dkm+" km.",false)
      },err=>{$("#gl").disabled=false;loc=null;gs(err.code===1?"Location permission was denied. Allow location for this site in your browser settings and try again.":"Could not get your location. Turn on GPS and try again.",false)},{enableHighAccuracy:true,timeout:15000,maximumAge:30000})};
    $("#ok").onclick=async()=>{const n=$("#on").value.trim(),p=$("#op").value.replace(/\D/g,""),a=$("#oa").value.trim(),m=t=>{const e=$("#cm");e.textContent=t;e.style.display="block"};
      if(!n||p.length<10||!a)return m("Name, a 10-digit mobile number and an address are required.");
      if(dl){if(!loc)return m("Please tap “Share my location” so we can check delivery to you.");if(loc.km>+b.dkm)return m("Sorry, delivery is not available at your location (about "+loc.km.toFixed(1)+" km away; this shop delivers within "+b.dkm+" km).")}
      const sel=document.querySelector('input[name="pm"]:checked'),pay=sel&&sel.value==="upi"&&upi&&total()>0?"upi":"cod";
      const o={items:items(),total:total(),pay,...(dl?{lat:loc.lat,lng:loc.lng}:{}),name:n,phone:p,address:a,note:$("#oz").value.trim(),status:"new",createdAt:serverTimestamp()};
      try{$("#ok").disabled=true;const r=await addDoc(collection(db,"businesses",slug,"orders"),o);try{const L=[r.id,...ids()].slice(0,10);odata[r.id]={items:o.items,total:o.total,pay:o.pay,at:Date.now()};Object.keys(odata).forEach(k=>{if(!L.includes(k))delete odata[k]});localStorage.setItem(K,JSON.stringify(L));localStorage.setItem(K2,JSON.stringify(odata))}catch(e){}paint();
        const uurl="upi://pay?pa="+encodeURIComponent(upi)+"&pn="+encodeURIComponent(b.name)+"&am="+o.total.toFixed(2)+"&cu=INR&tn="+encodeURIComponent("Order #"+r.id.slice(0,6));
        const t=`New order (#${r.id.slice(0,6)})\n${o.items.map(x=>x.n+" "+IQ(x)).join("\n")}\nTotal: ₹${o.total}\nPayment: ${o.pay==="upi"?"UPI":"Cash on delivery"}\nName: ${n}\nMobile: ${p}\nAddress: ${a}${dl?`\nMy location: https://www.google.com/maps/search/?api=1&query=${o.lat},${o.lng}`:""}`;
        $("#cc").innerHTML=`<h2>Order received</h2><p>The shop will call you shortly. Order ID: <b>#${r.id.slice(0,6)}</b></p>${o.pay==="upi"?`<div class="card" style="margin:10px 0;text-align:center"><b>Pay ₹${o.total.toFixed(2)} by UPI</b><div id="uq"></div><a class="btn block" href="${esc(uurl)}">Pay ₹${o.total.toFixed(2)} now</a><p class="small">Pay exactly ₹${o.total.toFixed(2)} to ${esc(upi)} so the shop can match your order.</p></div>`:`<p class="small">Payment: cash on delivery. Please keep ₹${o.total.toFixed(2)} ready.</p>`}${wa?`<a class="btn block" href="${esc(wa)}?text=${encodeURIComponent(t)}">${I("chat")} Also send on WhatsApp</a>`:""}<button class="block" id="mo" style="margin-top:8px">${I("box")} Track my order</button><button class="sec block" id="cl" style="margin-top:8px">Close</button>`;
        if(o.pay==="upi"&&$("#uq"))new QRCode($("#uq"),{text:uurl,width:170,height:170});
        for(const k in cart)delete cart[k];pr.forEach((_,i)=>upd(i));$("#cl").onclick=()=>$("#co").style.display="none";$("#mo").onclick=()=>{$("#co").style.display="none";show("vo")};
      }catch(e){$("#ok").disabled=false;m("Your order could not be sent. Please try again ("+e.code+").")}};
  };
}

// ---------- Auth ----------
const IN_APP=/FBAN|FBAV|Instagram|Snapchat|LinkedInApp|Twitter|; wv\)/i.test(navigator.userAgent);
function renderAuth(){
  root.innerHTML=`<div class="top"><a class="logo" href="/">Vikaa<span>Tech</span></a><a class="btn light sm" href="/">Back to website</a></div><div class="w"><div class="card"><h2>Log in or create an account</h2><p class="small" style="margin-top:-6px">New here? Sign up, then send a page request. Our team will review it and publish your business page.</p><div id="msg" class="msg"></div>
  ${IN_APP?'<div class="msg" style="display:block">You are inside an app’s built-in browser, where Google sign-in often fails. Tap ⋮ and choose “Open in Chrome”, or log in with your email below.</div>':""}<button class="block" id="gg">Continue with Google</button><p class="small" style="text-align:center">or use your email (works on every phone)</p>
  <label for="em">Email</label><input id="em" type="email" autocomplete="email"><label for="pw">Password (at least 8 characters)</label><input id="pw" type="password" autocomplete="current-password">
  <div class="row"><button id="li">Log in</button><button class="sec" id="su">Sign up</button></div>
  <p><a href="#" id="fp" class="small">Forgot your password?</a></p><p class="small">Trouble logging in? <a target="_blank" rel="noopener" href="https://wa.me/${SUPPORT_WA}?text=${encodeURIComponent("Hello VikaaTech, I cannot log in to my account.")}">Message us on WhatsApp</a></p></div></div>`;
  const run=async f=>{try{await f()}catch(e){msg(errText(e))}};
  $("#gg").onclick=()=>run(()=>googleLogin());
  $("#li").onclick=()=>run(()=>signInWithEmailAndPassword(auth,$("#em").value.trim(),$("#pw").value));
  $("#su").onclick=()=>run(async()=>{if($("#pw").value.length<8)throw{message:"Use a password with at least 8 characters."};const c=await createUserWithEmailAndPassword(auth,$("#em").value.trim(),$("#pw").value);try{await sendEmailVerification(c.user)}catch(e){}});
  $("#fp").onclick=e=>{e.preventDefault();if(!$("#em").value.trim())return msg("Enter your email above first.");run(async()=>{await sendPasswordResetEmail(auth,$("#em").value.trim());msg("Password reset email sent. Check your inbox.",1)})};
}

// ---------- Email verification (email/password accounts) ----------
const needsVerify=u=>!u.emailVerified&&u.providerData.some(p=>p.providerId==="password");
function renderVerify(u){
  root.innerHTML=`<div class="top"><a class="logo" href="/">Vikaa<span>Tech</span></a><button class="light sm" id="lo">Log out</button></div><div class="w"><div class="card"><h2>Verify your email</h2><p class="small" style="margin-top:-6px">We sent a verification link to <b>${esc(u.email)}</b>. Open it, then come back and press the button below. This keeps your account and your payment details safe.</p><div id="msg" class="msg"></div>
  <button class="block" id="ok">I have verified my email</button><div class="row" style="margin-top:8px"><button class="sec" id="rs">Resend email</button></div></div></div>`;
  $("#lo").onclick=()=>signOut(auth);
  $("#rs").onclick=async()=>{try{await sendEmailVerification(u);msg("Verification email sent. Check your inbox and spam folder.",1)}catch(e){msg(e.code==="auth/too-many-requests"?"Please wait a few minutes before requesting another email.":errText(e))}};
  $("#ok").onclick=async()=>{try{await u.reload();await u.getIdToken(true);if(auth.currentUser.emailVerified)renderDash(auth.currentUser);else msg("Your email is not verified yet. Open the link in the email first.")}catch(e){msg(errText(e))}};
}

// ---------- Page request (owner -> admin) ----------
function renderRequest(user){
  let editing=false,unsub=null,last=null;
  const REQF=["name","slug","category","owner","mobile","whatsapp","address","description","note"];
  const bar=`<div class="top"><a class="logo" href="/">Vikaa<span>Tech</span></a><button class="light sm" id="lo">Log out</button></div>`;
  const out=()=>{$("#lo").onclick=()=>{if(unsub)unsub();signOut(auth)}};
  const form=r=>{
    editing=true;const v=k=>esc(r&&r[k]||"");
    root.innerHTML=`${bar}<div class="w rq"><div class="card"><h2>${r?"Update your page request":"Request your business page"}</h2>
    ${r&&r.status==="rejected"?`<div class="msg" style="display:block"><b>Changes needed:</b> ${esc(r.adminNote||"Please review your details and send the request again.")}</div>`:""}
    <p class="small" style="margin-top:-6px">Fill in your details and send them to our team. We will review the request and publish your page. You will see the status here.</p>
    <div id="msg" class="msg"></div>
    <label for="f_name">Business name *</label><input id="f_name" maxlength="80" value="${v("name")}" placeholder="e.g. Sharma Sweets">
    <label for="f_slug">Preferred page URL * (letters, numbers and hyphens)</label><input id="f_slug" maxlength="40" value="${v("slug")}" placeholder="sharma-sweets"><div class="small" style="margin:-8px 0 12px">${esc(BASE_URL)}/shop/<b id="sp">${v("slug")||"your-name"}</b></div>
    <label for="f_category">Category</label><select id="f_category">${CATS.map(c=>`<option ${c===(r&&r.category)?"selected":""}>${c}</option>`).join("")}</select>
    <label for="f_owner">Owner name *</label><input id="f_owner" maxlength="60" value="${v("owner")}">
    <div class="row"><div><label for="f_mobile">Mobile *</label><input id="f_mobile" type="tel" maxlength="15" value="${v("mobile")}"></div><div><label for="f_whatsapp">WhatsApp (91XXXXXXXXXX)</label><input id="f_whatsapp" type="tel" maxlength="15" value="${v("whatsapp")}"></div></div>
    <label for="f_address">Business address</label><input id="f_address" maxlength="200" value="${v("address")}">
    <label for="f_description">Short description</label><textarea id="f_description" rows="3" maxlength="300">${v("description")}</textarea>
    <label for="f_note">Message for our team (optional)</label><textarea id="f_note" rows="2" maxlength="300" placeholder="Preferred plan, special requests…">${v("note")}</textarea>
    <div class="row"><button class="block" id="send">${I("send")} ${r?"Send updated request":"Send request to admin"}</button>${r&&r.status==="pending"?'<button class="sec" id="cn">Cancel</button>':""}</div><button class="sec block" id="wsr" style="margin-top:8px">${I("chat")} Send on WhatsApp instead</button></div></div>`;
    out();let touched=!!(r&&r.slug);
    $("#f_name").oninput=()=>{if(!touched){$("#f_slug").value=slugify($("#f_name").value);$("#sp").textContent=$("#f_slug").value||"your-name"}};
    $("#f_slug").oninput=e=>{touched=true;e.target.value=e.target.value.toLowerCase().replace(/[^a-z0-9-]/g,"");$("#sp").textContent=e.target.value||"your-name"};
    $("#cn")&&($("#cn").onclick=()=>{editing=false;status(last)});
    $("#wsr").onclick=()=>{const g=k=>($("#f_"+k).value||"").trim();const t=`Hello VikaaTech, I want a business page.\nBusiness: ${g("name")}\nPreferred URL: /shop/${slugify(g("slug"))}\nCategory: ${g("category")}\nOwner: ${g("owner")}\nMobile: ${g("mobile")}\nAddress: ${g("address")}\nAbout: ${g("description")}\nMessage: ${g("note")}`;open("https://wa.me/"+SUPPORT_WA+"?text="+encodeURIComponent(t),"_blank","noopener")};
    $("#send").onclick=async()=>{
      const d={};REQF.forEach(k=>d[k]=$("#f_"+k).value.trim());d.whatsapp=d.whatsapp.replace(/[^\d]/g,"");d.slug=slugify(d.slug);
      if(d.name.length<2)return msg("Enter your business name.");
      if(d.slug.length<3)return msg("The page URL must be at least 3 characters.");
      if(RESERVED.includes(d.slug))return msg("That page URL is reserved. Please choose another.");
      if(!d.owner)return msg("Enter the owner's name.");
      d.mobile=d.mobile.replace(/\D/g,"");if(d.mobile.length<10||d.mobile.length>15)return msg("Enter a valid mobile number (10 to 15 digits).");
      const btn=$("#send");btn.disabled=true;
      try{
        let taken=false;try{taken=(await getDoc(doc(db,"businesses",d.slug))).exists()}catch(e){taken=false}
        if(taken){btn.disabled=false;return msg("That page URL is already taken. Please choose another.")}
        const sent={...d,email:user.email||"",status:"pending"};
        await setDoc(doc(db,"pageRequests",user.uid),{...sent,createdAt:serverTimestamp()});
        editing=false;last=sent;status(sent);
      }catch(e){btn.disabled=false;msg(e.code==="permission-denied"?"Your request was blocked. Make sure your email is verified (log out, then log in again) and that the latest database rules are published. You can also send the details on WhatsApp with the button below.":"Your request could not be sent: "+errText(e))}
    };
  };
  const status=r=>{
    if(!r){form(null);return}
    if(r.status==="rejected"){form(r);return}
    editing=false;
    const row=(k,v)=>v?`<span>${k}</span><div>${esc(v)}</div>`:"";
    const wt=`Hello VikaaTech, I sent a page request.\nBusiness: ${r.name}\nURL: /shop/${r.slug}\nMobile: ${r.mobile}`;
    root.innerHTML=`${bar}<div class="w rq"><div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Request sent</h2><span class="badge pending" style="flex:none">Pending review</span></div>
    <p class="small">Our team has received your request and will review it. This page updates automatically when your business page is ready, so you can also come back later.</p>
    <div class="kv">${row("Business",r.name)}${row("Page URL","/shop/"+r.slug)}${row("Category",r.category)}${row("Owner",r.owner)}${row("Mobile",r.mobile)}${row("WhatsApp",r.whatsapp)}${row("Address",r.address)}${row("Description",r.description)}${row("Your message",r.note)}</div>
    <div class="row"><button class="sec" id="ed">Edit request</button><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${SUPPORT_WA}?text=${encodeURIComponent(wt)}">${I("chat")} Message us on WhatsApp</a></div></div></div>`;
    out();$("#ed").onclick=()=>form(r);
  };
  unsub=onSnapshot(doc(db,"pageRequests",user.uid),s=>{
    const r=s.exists()?s.data():null;last=r;
    if(r&&r.status==="approved"){unsub();renderDash(user);return}
    if(!editing)status(r);
  },e=>{root.innerHTML=`${bar}<div class="w"><div class="card"><h2>Could not load your request</h2><p class="small">${esc(errText(e))}</p></div></div>`;out()});
}

// ---------- Dashboard ----------
async function renderDash(user){
  const mine=()=>getDocs(query(collection(db,"businesses"),where("ownerUid","==",user.uid),limit(1)));
  let q;try{q=await mine();
    // The admin may have linked this e-mail to a shop. Logging in with it opens that shop.
    if(q.empty&&user.email){try{const lk=await getDoc(doc(db,"ownerLinks",user.email.toLowerCase()));if(lk.exists()&&typeof lk.data().slug==="string"){await updateDoc(doc(db,"businesses",lk.data().slug),{ownerUid:user.uid});q=await mine()}}catch(e){}}
  }catch(e){root.innerHTML=`<div class="w"><div class="card"><h2>Could not load your page</h2><p class="small">${esc(errText(e))}</p><button id="lo">Log out</button></div></div>`;$("#lo").onclick=()=>signOut(auth);return}
  if(q.empty)return renderRequest(user);
  const slug=q.docs[0].id;let tab="info",unsub=null,pend=null;
  const b=q.docs[0].data(),upi0=b.upi||"";
  b.links=b.links||[];b.products=b.products||[];
  const PL=await getPlans(),P=()=>PL[pk(b,PL)],TK=()=>!!(P().token&&b.tokenOn===true),BKON=()=>!!(P().booking||TK()),U=()=>canU(PL,pk(b,PL)),PK=()=>Object.keys(PL).sort((p,q)=>PL[p].price-PL[q].price);
  const F=(k,l,t)=>`<label for="d_${k}">${l}</label><input id="d_${k}" data-f="${k}" type="${t||"text"}" value="${esc(b[k])}">`;
  const IMG=(k,l,mx)=>`<label>${l}</label><div class="pv" style="${bg(b[k])}"></div><input type="file" accept="image/*" class="fi" data-k="${k}" data-mx="${mx}"><button class="sec dv" data-k="${k}" data-mx="${mx}">${I("cloud")} Choose from Google Drive</button>`;
  const lock=t=>`<h2>${I("lock")} ${t}</h2><p class="small">This feature is not included in your <b>${esc(P().name)}</b> plan. See the Plan tab to upgrade.</p>`;
  const T={
    info:()=>`<label>Your page</label><input readonly value="${BASE_URL}/shop/${slug}">${F("name","Business name *")}<label for="d_category">Category</label><select id="d_category" data-f="category">${CATS.map(c=>`<option ${c===b.category?"selected":""}>${c}</option>`).join("")}</select>${F("owner","Owner name")}${F("mobile","Mobile","tel")}${F("whatsapp","WhatsApp (91XXXXXXXXXX)","tel")}${F("address","Address")}<div class="row"><div>${F("open","Opens","time")}</div><div>${F("close","Closes","time")}</div></div>${F("maps","Google Maps link (optional)")}<label for="d_description">Short description</label><textarea id="d_description" data-f="description" rows="3" maxlength="300">${esc(b.description)}</textarea>${IMG("logo","Logo",240)}${IMG("banner","Cover photo",900)}`,
    links:()=>`<h2>Links (${b.links.length}/${P().links})</h2>${b.links.map((l,i)=>`<div class="link"><input type="checkbox" class="en" data-i="${i}" ${l.enabled?"checked":""} aria-label="Show this link"><select class="lt" data-i="${i}">${LTYPES.map(t=>`<option ${t===l.type?"selected":""}>${t}</option>`).join("")}</select><input class="lu" data-i="${i}" value="${esc(l.url)}" placeholder="https://…"><button class="sec up" data-i="${i}" aria-label="Move up">${I("up")}</button><button class="danger rm" data-i="${i}" aria-label="Remove">${I("x")}</button></div>`).join("")}${b.links.length<P().links?`<button class="sec" id="al">${I("plus")} Add link</button>`:'<p class="small">You have reached your link limit. Upgrade your plan to add more.</p>'}`,
    prod:()=>!P().products?lock("Products"):`<h2>Products (${b.products.length}/${P().products})</h2>${b.products.map((p,i)=>`<div class="pi"><div class="pv" style="${bg(p.img)}"></div><div><b>${esc(p.n)}</b> ${p.p?"₹"+esc(p.p)+(U()?" / "+UL(p):""):""}<br><span class="small">${esc(p.d)}</span></div><button class="danger rp" data-i="${i}" aria-label="Remove">${I("x")}</button></div>`).join("")}${b.products.length<P().products?`<h2 style="margin-top:16px">Add an item</h2><input id="pn" placeholder="Name *" aria-label="Name">${U()?`<label for="pu">Sold by</label><select id="pu"><option value="pc">Piece (pc)</option><option value="kg">Kilogram (kg)</option><option value="g">Gram (g)</option></select>`:""}<input id="pp" placeholder="Price (₹ per unit)" inputmode="decimal" aria-label="Price"><input id="pcat" maxlength="30" placeholder="Category (e.g. Pizza, Drinks)" aria-label="Category"><input id="pd" placeholder="Short description" aria-label="Description"><label for="pc">Photo crop</label><select id="pc"><option value="sq">Square (best)</option><option value="wd">Wide 4:3</option><option value="org">Original ratio</option></select><input type="file" id="pi" accept="image/*"><button class="sec" id="pdv">${I("cloud")} Choose from Google Drive${pend?" (selected)":""}</button><button class="block" id="ap" style="margin-top:10px">${I("plus")} Add item</button><p class="small">Photos are automatically compressed (WebP) so your page loads fast.</p>`:'<p class="small">You have reached your product limit.</p>'}`,
    pay:()=>!P().upi?lock("UPI payment"):`<h2>UPI payment</h2>${F("upi","UPI ID (e.g. shop@upi)")}<p class="small">Your page will show a UPI QR code and a Pay now button.</p>`,
    svc:()=>{const L=LB(b.category);return !BKON()?lock("Appointment booking"):`<h2>${L.tab} (${(b.svc||[]).length}/40)</h2><p class="small" style="margin-top:-6px">${L.intro} Your opening hours (Info tab) decide the slots.</p>
    ${(b.svc||[]).map((x,i)=>`<div class="oc"><b>${esc(x.n)}</b>${x.r?" · "+esc(x.r):""} · ₹${esc(x.p)} · ${esc(x.m)} min<div class="row" style="margin-top:6px"><button class="danger rs" data-i="${i}">Remove</button></div></div>`).join("")}
    <div class="card" style="padding:14px;margin:12px 0"><h3>Add one</h3><label for="sn">${L.item}</label><input id="sn" maxlength="60" placeholder="${L.ph}"><label for="sr">${L.prov}</label><input id="sr" maxlength="30" placeholder="${L.provPh}"><div class="row"><div><label for="sp">${L.price}</label><input id="sp" type="number" inputmode="decimal" min="0" max="100000" placeholder="200"></div><div><label for="sm">Time needed</label><select id="sm">${[10,15,20,30,45,60,75,90,120,150,180,240].map(m=>`<option value="${m}" ${m===L.dm?"selected":""}>${m} min</option>`).join("")}</select></div></div><button class="sec block" id="as">${I("plus")} Add</button></div>
    <h3>Booking settings</h3><div class="row"><div><label for="bs">Time slot gap</label><select id="bs" data-f="bstep">${[10,15,20,30,60].map(m=>`<option value="${m}" ${m===(+b.bstep||30)?"selected":""}>${m===60?"60 min (hourly: 9, 10, 11…)":m+" min"}</option>`).join("")}</select></div><div><label for="bo2">Weekly off day</label><select id="bo2" data-f="boff"><option value="-1">No off day</option>${DAYNAMES.map((d,i)=>`<option value="${i}" ${i===(b.boff===undefined||b.boff===""?-1:+b.boff)?"selected":""}>${d}</option>`).join("")}</select></div></div>
    <p class="small">Opening hours: ${esc(b.open||"09:00")} – ${esc(b.close||"21:00")} (change them in the Info tab). Press Save page after changing anything here.</p>`},
    cl:()=>`<h2>${LB(b.category).whoP}</h2><div id="clb" class="small">Loading…</div>`,
    q:()=>`<h2>${LB(b.category).q}</h2><div id="ql" class="small">Loading…</div>`,
    rp:()=>{const d=new Date(),f=x=>x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0"),a=new Date(d.getTime()-29*864e5);return `<h2>Reports</h2><div class="row"><div><label for="rf">From</label><input id="rf" type="date" value="${f(a)}"></div><div><label for="rt">To</label><input id="rt" type="date" value="${f(d)}"></div></div><div class="row" style="margin-top:8px"><button id="rg">Show report</button><button class="sec" id="rc">Download CSV</button></div><div id="rb" class="small" style="margin-top:12px">Press Show report.</div>`},
    bk:()=>!BKON()?lock("Appointment booking"):`<h2>${LB(b.category).bk}</h2><div id="bl" class="small">Loading…</div>`,
    del:()=>!P().delivery?lock("Delivery radius"):`<h2>Delivery area</h2><p class="small">Customers can order only if they are inside this distance from your shop. Customers share their location when ordering, and you see it on every order.</p>
    <label>Shop location</label><div class="small" id="dlt">${b.dlat!=null&&isFinite(+b.dlat)?`Saved: ${(+b.dlat).toFixed(5)}, ${(+b.dlng).toFixed(5)} · <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${esc(b.dlat)},${esc(b.dlng)}">View on map</a>`:"Not set yet"}</div>
    <button class="sec block" id="dls" style="margin-top:8px">${I("pin")} Use my current location as shop location</button><p class="small">Stand inside your shop and tap the button, then press Save page.</p><label for="dlm">Or paste a Google Maps link / coordinates</label><div class="row"><input id="dlm" placeholder="https://www.google.com/maps/…  or  28.6139, 77.2090"><button class="sec" id="dlp" style="flex:none">Set</button></div><p class="small">Open your shop in Google Maps, copy the full link from the address bar (short maps.app.goo.gl links do not work) and paste it here.</p>
    <label for="dk">Delivery radius (km)</label><input id="dk" type="number" inputmode="decimal" min="0" max="100" step="0.5" value="${b.dkm||""}" placeholder="e.g. 5">
    <div class="row" style="flex-wrap:wrap">${[1,2,3,4,5,7,10,15,20,25].map(k=>`<button class="sec dkb" data-k="${k}" style="flex:none;padding:8px 12px">${k} km</button>`).join("")}</div>
    <p class="small">Leave it empty or 0 to switch the delivery limit off.</p>`,
    orders:()=>`<h2>Customer orders</h2><div id="ol" class="small">Loading…</div>`,
    reviews:()=>`<h2>Google reviews</h2><p class="small">Customers see a “Review us on Google” box on your page. Sample reviews appear only if you add them below.</p><label for="gp">Google Place ID or review link</label><input id="gp" maxlength="300" placeholder="ChIJ… or https://g.page/r/…/review" value="${esc(b.gplace||"")}"><p class="small">Find your Place ID with Google’s “Place ID Finder”, or copy the “Ask for reviews” link from your Google Business Profile.</p><label for="rvt">Your sample reviews (one per line, up to 10)</label><textarea id="rvt" rows="9" placeholder="Great service and friendly staff…">${esc((b.reviews||[]).join("\n"))}</textarea><p class="small">Leave empty to show no samples. Write only genuine, honest wording; customers should edit it in their own words.</p>`,
    plan:()=>`<h2>Your plan: ${esc(P().name)}</h2>${b.expiresAt?`<p class="small">Valid until: ${esc(b.expiresAt)}</p>`:""}<table><tr><th></th>${PK().map(k=>`<th>${esc(PL[k].name)}</th>`).join("")}</tr>
    ${[["Price (₹)",k=>PL[k].price],["Years",k=>PL[k].years],["Links",k=>PL[k].links],["Products",k=>PL[k].products],["UPI",k=>PL[k].upi?"Yes":"No"],["Orders",k=>PL[k].orders?"Yes":"No"],["Delivery radius",k=>PL[k].delivery?"Yes":"No"],["Appointment booking",k=>PL[k].booking?"Yes":"No"]].map(([l,f])=>`<tr><td>${l}</td>${PK().map(k=>`<td>${f(k)}</td>`).join("")}</tr>`).join("")}</table>
    <a class="btn block" style="margin-top:14px" target="_blank" rel="noopener" href="https://wa.me/${SUPPORT_WA}?text=${encodeURIComponent("I would like to upgrade my plan. Business: "+(b.name||"")+" /shop/"+slug)}">${I("chat")} Contact us to upgrade</a>`
  };
  const chk=o=>{let sum=0,bad=false;(o.items||[]).forEach(x=>{const p=b.products.find(p=>p.n===x.n);if(!p||(+p.p||0)!==(+x.p||0))bad=true;sum+=(p?(+p.p||0):0)*(+x.q||0)});sum=Math.round(sum*100)/100;return bad||Math.abs(sum-(+o.total||0))>.01?sum:null};
  const stB={new:[["accepted","Accept"],["cancelled","Cancel"]],accepted:[["out","Out for delivery"],["cancelled","Cancel"]],out:[["delivered","Mark delivered"]]};
  const nb={orders:0,bk:0};let curCl=null;let bunsub=[],bfirst={orders:true,bk:true};
  const paintBadges=()=>document.querySelectorAll(".tb").forEach(x=>{const n=nb[x.dataset.t]||0,o=x.querySelector(".rb");if(o)o.remove();if(n>0){const e=document.createElement("span");e.className="rb";e.textContent=n>99?"99+":n;x.appendChild(e)}});
  const watch=(key,coll)=>{bunsub.push(onSnapshot(query(collection(db,"businesses",slug,coll),orderBy("createdAt","desc"),limit(60)),s=>{nb[key]=s.docs.filter(d=>d.data().status==="new").length;if(!bfirst[key]&&s.docChanges().some(c=>c.type==="added")){navigator.vibrate&&navigator.vibrate(300)}bfirst[key]=false;paintBadges()},()=>{}))};
  if(P().orders)watch("orders","orders");if(BKON())watch("bk","bookings");
  const draw=()=>{
    if(unsub){unsub();unsub=null}
    const LBd=LB(b.category),BT=BOOKTYPES.includes(TYPE(b.category)),tabs=[["info","store","Info"],["links","link","Links"],["prod","bag","Products"]];if(BKON()){tabs.splice(2,0,["svc","bag",LBd.tab],["bk","clock",LBd.bk]);if(TK())tabs.splice(4,0,...(LBd.tok?[["q","check","Queue"]]:[]),["rp","box","Reports"],["cl","thumb",LBd.whoP]);if(!P().products)tabs.splice(tabs.findIndex(t=>t[0]==="prod"),1)}else if(BT)tabs.splice(2,0,["svc","bag",LBd.tab]);if(BT&&!(b.products||[]).length){const k=tabs.findIndex(t=>t[0]==="prod");if(k>=0)tabs.splice(k,1)}if(P().orders)tabs.push(["orders","box","Orders"]);if(P().delivery)tabs.push(["del","pin","Delivery"]);tabs.push(["reviews","thumb","Reviews"],["plan","star","Plan"]);
    const nav=`<nav class="sn">${tabs.map(([k,ic,l])=>`<button class="tb${k===tab?" act":""}" data-t="${k}">${I(ic)}${l}</button>`).join("")}</nav>`;
    const stats=[["Plan",P().name],["Page","Live"],["Links",b.links.length+"/"+P().links],...(P().products?[["Products",b.products.length+"/"+P().products]]:[]),["Visits",b.visits||0]];
    root.innerHTML=`<div class="dash"><div class="top"><div class="nm">${esc(b.name||"My page")}<small>VikaaTech Dashboard</small></div><a class="btn light sm" href="${BASE_URL}/shop/${slug}" target="_blank">${I("eye")} View page</a><button class="light sm" id="lo">Log out</button></div><div class="w"><div id="msg" class="msg"></div>
    <div class="stats">${stats.map(([k,v])=>`<div class="stat"><small>${k}</small><b>${esc(v)}</b></div>`).join("")}</div>
    ${tab==="prod"?`<div class="card"><label style="margin:0;color:var(--text)"><input type="checkbox" id="dsv" ${drvOn?"checked":""}> Save product photos to my Google Drive</label><p class="small" style="margin:6px 0 0">When ticked, new product photos go to the <b>VikaaTech Photos</b> folder in your Drive (shown through a public link). When off, photos are compressed and stored in Firebase. Logo and cover photo always stay in Firebase.</p></div>`:""}<div class="card">${T[tab]()}</div>${tab==="orders"||tab==="bk"||tab==="q"||tab==="rp"||tab==="cl"||tab==="plan"?"":`<button id="sv" class="block">${I("save")} Save page</button>`}</div>${nav}</div>`;
    $("#lo").onclick=()=>signOut(auth);
    document.querySelectorAll(".tb").forEach(x=>x.onclick=()=>{tab=x.dataset.t;draw()});paintBadges();
    if(tab==="del"&&P().delivery){
      $("#dk").oninput=e=>{b.dkm=Math.max(0,Math.min(100,+e.target.value||0))};
      document.querySelectorAll(".dkb").forEach(x=>x.onclick=()=>{b.dkm=+x.dataset.k;$("#dk").value=b.dkm});
      $("#dlp").onclick=()=>{const q=parseLoc($("#dlm").value);if(!q)return msg("Could not find coordinates. Paste the full Google Maps link or type: latitude, longitude");b.dlat=q.lat;b.dlng=q.lng;draw();msg("Shop location set. Press Save page to keep it.",1)};
      $("#dls").onclick=()=>{
        if(!navigator.geolocation)return msg("This browser cannot share location. Use Chrome.");
        msg("Getting your location…",1);
        navigator.geolocation.getCurrentPosition(pos=>{b.dlat=Math.round(pos.coords.latitude*1e6)/1e6;b.dlng=Math.round(pos.coords.longitude*1e6)/1e6;draw();msg("Shop location captured. Press Save page to keep it.",1)},
          err=>msg(err.code===1?"Location permission denied. Allow location for this site in your browser settings.":"Could not get the location. Turn on GPS and try again."),{enableHighAccuracy:true,timeout:20000,maximumAge:0})}}
    document.querySelectorAll("[data-f]").forEach(e=>e.oninput=()=>b[e.dataset.f]=e.value.trim());
    document.querySelectorAll(".fi").forEach(e=>e.onchange=async()=>{if(e.files[0]){b[e.dataset.k]=await shrink(e.files[0],+e.dataset.mx,.72);draw()}});
    document.querySelectorAll(".dv").forEach(e=>e.onclick=async()=>{try{const f=await driveImg();if(f){b[e.dataset.k]=await shrink(f,+e.dataset.mx,.72);draw()}}catch(x){msg(x.message)}});
    document.querySelectorAll(".en").forEach(e=>e.onchange=()=>b.links[e.dataset.i].enabled=e.checked);
    document.querySelectorAll(".lt").forEach(e=>e.onchange=()=>b.links[e.dataset.i].type=e.value);
    document.querySelectorAll(".lu").forEach(e=>e.oninput=()=>b.links[e.dataset.i].url=e.value.trim());
    document.querySelectorAll(".rm").forEach(x=>x.onclick=()=>{b.links.splice(x.dataset.i,1);draw()});
    document.querySelectorAll(".up").forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(i>0){[b.links[i-1],b.links[i]]=[b.links[i],b.links[i-1]];draw()}});
    document.querySelectorAll(".rp").forEach(x=>x.onclick=()=>{b.products.splice(x.dataset.i,1);draw()});
    $("#al")&&($("#al").onclick=()=>{b.links.push({type:LTYPES[0],url:"",enabled:true});draw()});
    $("#pdv")&&($("#pdv").onclick=async()=>{try{pend=await driveImg();draw()}catch(x){msg(x.message)}});
    $("#ap")&&($("#ap").onclick=async()=>{const n=$("#pn").value.trim();if(!n)return msg("Enter the item name.");const f=$("#pi").files[0]||pend,cr=$("#pc").value;pend=null;b.products.push({n:n.slice(0,60),p:$("#pp").value.replace(/[^\d.]/g,"").slice(0,8),u:$("#pu")?$("#pu").value:"pc",d:$("#pd").value.trim().slice(0,80),c:($("#pcat").value||"").trim().slice(0,30),cr,img:f?await(($("#pi").files[0])?savePhoto:shrink)(f,320,.6,cr):""});draw()});
    $("#dsv")&&($("#dsv").onchange=async e=>{if(e.target.checked){try{await driveConnect();drvOn=true;msg("Google Drive connected. New photos will be saved to your Drive.",1)}catch(x){drvOn=false;e.target.checked=false;msg(x.message)}}else drvOn=false});
    $("#sv")&&($("#sv").onclick=save);
    if(tab==="orders"){
      let first=true;unsub=onSnapshot(query(collection(db,"businesses",slug,"orders"),orderBy("createdAt","desc"),limit(50)),s=>{
        if(!first&&s.docChanges().some(c=>c.type==="added")){navigator.vibrate&&navigator.vibrate(300);msg("New order received.",1)}first=false;
        const el=$("#ol");if(!el)return;
        el.innerHTML=s.docs.map(d=>{const o=d.data(),pm=["new","accepted"].includes(o.status)?chk(o):null;return `<div class="oc"><b>#${d.id.slice(0,6)}</b> <span class="badge ${o.status==="new"?"warn":o.status==="cancelled"?"bad":"ok"}">${esc(o.status)}</span><div>${esc(o.name)} · <a href="tel:${esc(o.phone)}">${esc(o.phone)}</a></div><div class="small">${esc(o.address)}${o.note?" · "+esc(o.note):""}</div>${o.lat!=null&&o.lng!=null?`<div class="small">${I("pin")} <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${esc(o.lat)},${esc(o.lng)}">Customer location</a>${b.dlat!=null&&isFinite(+b.dlat)?" · about "+(()=>{const dy=(o.lat-b.dlat)*110.574,dx=(o.lng-b.dlng)*111.32*Math.cos(b.dlat*Math.PI/180);return Math.sqrt(dx*dx+dy*dy).toFixed(1)})()+" km from your shop":""}</div>`:""}<div>${(o.items||[]).map(i=>esc(i.n)+" "+IQe(i)).join(", ")}</div><b>₹${esc(o.total)}</b>${o.pay?` <span class="badge ${o.pay==="upi"?"ok":"warn"}">${o.pay==="upi"?"UPI":"Cash on delivery"}</span>`:""}${pm!==null?`<div class="msg" style="display:block;margin:8px 0 0">Price check failed: the prices in this order do not match your current price list (your list total: ₹${esc(pm)}). Confirm with the customer before accepting.</div>`:""}${["new","accepted","out"].includes(o.status)?`<div class="row" style="margin-top:8px"><input class="eta" data-id="${d.id}" placeholder="Expected time (e.g. 30 min)" maxlength="60" value="${esc(o.eta||"")}" style="margin:0"><button class="sec es" data-id="${d.id}" style="flex:none">${I("clock")} Save ETA</button></div>`:o.eta?`<div class="small">${I("clock")} ${esc(o.eta)}</div>`:""}<div class="row" style="margin-top:8px">${(stB[o.status]||[]).map(([st,l])=>`<button class="os${st==="cancelled"?" danger":""}" data-id="${d.id}" data-s="${st}">${l}</button>`).join("")}</div></div>`}).join("")||"No orders yet.";
        const etaOf=id=>{const e=document.querySelector('.eta[data-id="'+id+'"]');return e?e.value.trim().slice(0,60):null};
        document.querySelectorAll(".os").forEach(x=>x.onclick=()=>{const u={status:x.dataset.s},e=etaOf(x.dataset.id);if(e!==null)u.eta=e;updateDoc(doc(db,"businesses",slug,"orders",x.dataset.id),u).catch(e=>msg("Could not update the order: "+errText(e)))});
        document.querySelectorAll(".es").forEach(x=>x.onclick=()=>updateDoc(doc(db,"businesses",slug,"orders",x.dataset.id),{eta:etaOf(x.dataset.id)||""}).then(()=>msg("ETA saved.",1)).catch(e=>msg("Could not update the order: "+errText(e))));
      },e=>{const el=$("#ol");if(el)el.textContent="Could not load orders: "+errText(e)});
    }
    if(tab==="svc"&&BKON()){
      $("#as").onclick=()=>{const n=$("#sn").value.trim(),p=$("#sp").value.replace(/[^\d.]/g,"").slice(0,7),m=+$("#sm").value;
        if(!n)return msg("Enter the name first.");if(p==="")return msg("Enter the price (0 if free).");
        b.svc=b.svc||[];if(b.svc.length>=40)return msg("You can add up to 40 services.");
        const r=($("#sr").value||"").trim().slice(0,30);b.svc.push({n:n.slice(0,60),p:+p||0,m,...(r?{r,k:provKey(r)}:{})});draw();msg("Added. Press Save page to publish it.",1)};
      document.querySelectorAll(".rs").forEach(x=>x.onclick=()=>{b.svc.splice(+x.dataset.i,1);draw()});
    }
    if(tab==="bk"&&BKON()){
      const stl={new:"warn",confirmed:"ok",done:"ok",cancelled:"bad",noshow:"bad"},lbl={new:"New",confirmed:"Confirmed",done:"Completed",cancelled:"Cancelled",noshow:"No-show"};
      let first=true;unsub=onSnapshot(query(collection(db,"businesses",slug,"bookings"),orderBy("createdAt","desc"),limit(60)),s=>{
        if(!first&&s.docChanges().some(c=>c.type==="added")){navigator.vibrate&&navigator.vibrate(300);msg("New booking received.",1)}first=false;
        const el=$("#bl");if(!el)return;const docs=s.docs.map(d=>({id:d.id,...d.data()}));
        const wl=o=>{const ph=/^\d{10}$/.test(o.phone)?"91"+o.phone:o.phone,t=o.status==="confirmed"?`Hello ${o.name}, your booking at ${b.name} on ${fdate(o.date)}, ${hm12(o.time)} is confirmed. See you soon!`:o.status==="cancelled"?`Hello ${o.name}, sorry, we could not keep your booking at ${b.name} on ${fdate(o.date)}, ${hm12(o.time)}. Please book another time.`:`Hello ${o.name}, regarding your booking at ${b.name} on ${fdate(o.date)}, ${hm12(o.time)}.`;return "https://wa.me/"+ph+"?text="+encodeURIComponent(t)};
        const btn=(o,st,t,c)=>`<button class="${c||"sec"} bst" data-id="${o.id}" data-s="${st}">${t}</button>`;
        el.innerHTML=docs.length?docs.map(o=>`<div class="oc"><b>${esc(fdate(o.date))}, ${esc(hm12(o.time))}</b> <span class="badge ${stl[o.status]||""}">${esc(lbl[o.status]||o.status)}</span><div>${esc(o.name)} · <a href="tel:${esc(o.phone)}">${esc(o.phone)}</a></div><div class="small">${o.prov?esc(o.prov)+" · ":""}${(o.svc||[]).map(x=>esc(x.n)).join(", ")} · ${esc(o.mins)} min · ₹${esc(o.total)}${o.note?" · "+esc(o.note):""}</div><div class="row" style="margin-top:8px">${o.status==="new"?btn(o,"confirmed","Confirm","")+btn(o,"cancelled","Cancel","danger"):o.status==="confirmed"?btn(o,"done","Mark done","")+btn(o,"noshow","No-show","sec")+btn(o,"cancelled","Cancel","danger"):""}<a class="btn sec sm" target="_blank" rel="noopener" href="${esc(wl(o))}">${I("chat")} WhatsApp</a></div></div>`).join(""):"No bookings yet. When a customer books on your page, it appears here instantly.";
        document.querySelectorAll(".bst").forEach(x=>x.onclick=async()=>{const o=docs.find(d=>d.id===x.dataset.id),st=x.dataset.s;if(!o)return;
          if(st==="cancelled"&&!confirm("Cancel this booking and free the time slot?"))return;
          try{await updateDoc(doc(db,"businesses",slug,"bookings",o.id),{status:st});
            if(st==="cancelled")await Promise.all((o.sids||[]).map(id=>deleteDoc(doc(db,"businesses",slug,"slots",id)).catch(()=>{})))}
          catch(e){msg("Could not update the booking: "+errText(e))}});
      },e=>{const el=$("#bl");if(el)el.textContent="Could not load bookings: "+errText(e)});
    }
    if(tab==="q"&&TK()){
      const dt=new Date(),today=dt.getFullYear()+"-"+String(dt.getMonth()+1).padStart(2,"0")+"-"+String(dt.getDate()).padStart(2,"0");let bks=[],tks={};
      const act=o=>o.status==="new"||o.status==="confirmed",cidOf=o=>o.date+(o.sid||"").slice(15);
      const paint=()=>{const el=$("#ql");if(!el)return;const g={};bks.filter(o=>o.token).forEach(o=>(g[o.prov||""]=g[o.prov||""]||[]).push(o));
        const ks=Object.keys(g);el.innerHTML=ks.length?ks.map(k=>{const L=g[k].sort((x,y)=>x.token-y.token),c=cidOf(L[0]),now=(tks[c]||{}).now||0;
          return `<div class="oc"><b>${esc(k||"Queue")}</b> · Now serving: <b>${now?"#"+now:"–"}</b> <button class="sm cn" data-c="${c}">Call next</button>${L.map(o=>`<div class="item"><div><b>#${o.token}</b> ${esc(hm12(o.time))} · ${esc(o.name)} · <a href="tel:${esc(o.phone)}">${esc(o.phone)}</a> <span class="badge ${o.status==="done"?"ok":o.status==="new"?"warn":act(o)?"":"bad"}">${esc(o.status)}</span></div>${act(o)?`<div class="row"><button class="sec sm qs" data-id="${o.id}" data-s="done">Done</button><button class="sec sm qs" data-id="${o.id}" data-s="noshow">No-show</button></div>`:""}</div>`).join("")}</div>`}).join(""):"No tokens for today yet.";
        el.querySelectorAll(".cn").forEach(x=>x.onclick=()=>{const c=x.dataset.c,now=(tks[c]||{}).now||0,n=bks.filter(o=>o.token&&cidOf(o)===c&&act(o)&&o.token>now).sort((p,q)=>p.token-q.token)[0];if(!n)return msg("No more customers waiting.");updateDoc(doc(db,"businesses",slug,"tokens",c),{now:n.token}).catch(e=>msg("Could not update: "+errText(e)))});
        el.querySelectorAll(".qs").forEach(x=>x.onclick=()=>updateDoc(doc(db,"businesses",slug,"bookings",x.dataset.id),{status:x.dataset.s}).catch(e=>msg("Could not update: "+errText(e))))};
      const u1=onSnapshot(query(collection(db,"businesses",slug,"bookings"),where("date","==",today)),s=>{bks=s.docs.map(d=>({id:d.id,...d.data()}));paint()},e=>{const el=$("#ql");if(el)el.textContent="Could not load: "+errText(e)});
      const u2=onSnapshot(query(collection(db,"businesses",slug,"tokens"),where("date","==",today)),s=>{tks={};s.forEach(d=>tks[d.id]=d.data());paint()},()=>{});
      unsub=()=>{u1();u2()};
    }
    if(tab==="rp"&&TK()){
      let rows=[];const m2=n=>"₹"+Math.round(n*100)/100,grp=(f,w)=>{const o={};rows.forEach(r=>(f(r)||[]).forEach(k=>{const e=o[k]=o[k]||{n:0,d:0,v:0};e.n++;if(r.status==="done"){e.d++;e.v+=+r.total||0}}));return o};
      const tbl=(t,o)=>`<h3 style="margin:14px 0 4px">${t}</h3>${Object.keys(o).length?`<div style="overflow-x:auto"><table style="width:100%;font-size:13px;border-collapse:collapse"><tr><th align=left>Name</th><th>Bookings</th><th>Done</th><th>Revenue</th></tr>${Object.entries(o).sort((p,q)=>q[1].n-p[1].n).map(([k,v])=>`<tr><td>${esc(k)}</td><td align=center>${v.n}</td><td align=center>${v.d}</td><td align=center>${m2(v.v)}</td></tr>`).join("")}</table></div>`:"<p class='small'>No data.</p>"}`;
      $("#rg").onclick=async()=>{const f=$("#rf").value,t=$("#rt").value;if(!f||!t||f>t)return msg("Choose a valid date range.");
        $("#rb").textContent="Loading…";
        try{const s=await getDocs(query(collection(db,"businesses",slug,"bookings"),where("date",">=",f),where("date","<=",t),limit(3000)));rows=s.docs.map(d=>d.data())}catch(e){$("#rb").textContent="Could not load: "+errText(e);return}
        const c=k=>rows.filter(r=>r.status===k).length,sm=k=>rows.filter(r=>r.status===k).reduce((a,r)=>a+(+r.total||0),0),ph={};rows.forEach(r=>{ph[r.phone]=(ph[r.phone]||0)+1});const cu=Object.keys(ph).length,rep=Object.values(ph).filter(n=>n>1).length,fin=c("done")+c("noshow"),hr={};rows.forEach(r=>{const h=hm12(String(r.time).slice(0,2)+":00");hr[h]=hr[h]||{n:0,d:0,v:0};hr[h].n++;if(r.status==="done"){hr[h].d++;hr[h].v+=+r.total||0}});
        $("#rb").innerHTML=`<div class="stats">${[["Total",rows.length],["Done",c("done")],["Cancelled",c("cancelled")],["No-show",c("noshow")],["Waiting",c("new")+c("confirmed")],["Revenue",m2(sm("done"))],["Expected",m2(sm("new")+sm("confirmed"))],["Avg bill",c("done")?m2(sm("done")/c("done")):"–"],["No-show %",fin?Math.round(c("noshow")*100/fin)+"%":"–"],["Customers",cu],["Repeat",rep],["Tokens",rows.filter(r=>r.token).length]].map(([k,v])=>`<div class="stat"><small>${k}</small><b>${esc(v)}</b></div>`).join("")}</div>${tbl("By service",grp(r=>(r.svc||[]).map(x=>x.n)))}${tbl("By doctor / staff",grp(r=>[r.prov||"(none)"]))}${tbl("By day",grp(r=>[r.date]))}${tbl("By hour",hr)}`};
      $("#rc").onclick=()=>{if(!rows.length)return msg("Press Show report first.");const q=v=>'"'+String(v==null?"":v).replace(/"/g,'""').replace(/^([=+\-@])/,"'$1")+'"',h=["Date","Time","Token","Doctor/Staff","Name","Phone","Services","Minutes","Total","Status","Note"],L=[h.map(q).join(",")].concat([...rows].sort((a,c)=>(a.date+a.time).localeCompare(c.date+c.time)).map(r=>[r.date,r.time,r.token||"",r.prov||"",r.name,r.phone,(r.svc||[]).map(x=>x.n).join("; "),r.mins,r.total,r.status,r.note].map(q).join(",")));
        const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+L.join("\n")],{type:"text/csv"}));a.download="report-"+slug+".csv";a.click()};
    }
    if(tab==="cl"&&TK()){
      const CLN=isClinic(b.category),PR=LB(b.category),col=collection(db,"businesses",slug,"clients"),el=$("#clb"),dn=new Date(),today=dn.getFullYear()+"-"+String(dn.getMonth()+1).padStart(2,"0")+"-"+String(dn.getDate()).padStart(2,"0");let all=[];
      const form=c=>{c=c||{};el.innerHTML=`<label>Name *</label><input id="cn" maxlength="60" value="${esc(c.name)}"><label>Mobile * (10 digits)</label><input id="cp" type="tel" maxlength="15" ${c.phone?"readonly":""} value="${esc(c.phone)}"><label>Address</label><input id="ca" maxlength="150" value="${esc(c.address)}"><label>Note (allergy, regular, etc.)</label><input id="cz" maxlength="200" value="${esc(c.note)}"><div class="row" style="margin-top:10px"><button id="cs">Save</button><button class="sec" id="cb">Back</button></div>`;
        $("#cb").onclick=()=>c.phone?detail(c.phone):list();
        $("#cs").onclick=async()=>{const n=$("#cn").value.trim(),p=$("#cp").value.replace(/\D/g,"");if(!n||p.length<10||p.length>15)return msg("Enter the name and a valid mobile number.");
          const d={name:n,phone:p,address:$("#ca").value.trim(),note:$("#cz").value.trim(),last:c.last||""};try{await setDoc(doc(col,p),d,{merge:true});msg("Saved.",1);detail(p)}catch(e){msg("Could not save: "+errText(e))}}};
      const detail=async id=>{curCl=id;el.textContent="Loading…";let c,V=[];
        try{const[g,vs]=await Promise.all([getDoc(doc(col,id)),getDocs(query(collection(col,id,"visits"),orderBy("date","desc"),limit(500)))]);if(!g.exists())return list();c=g.data();V=vs.docs.map(d=>({id:d.id,...d.data()}))}catch(e){el.textContent="Could not load: "+errText(e);return}
        const ph=/^\d{10}$/.test(id)?"91"+id:id;
        el.innerHTML=`<div class="oc"><b>${esc(c.name)}</b><div><a href="tel:${esc(id)}">${esc(id)}</a> · <a target="_blank" rel="noopener" href="https://wa.me/${esc(ph)}">WhatsApp</a></div><div class="small">${esc(c.address||"No address")}${c.note?" · "+esc(c.note):""}</div><div class="row" style="margin-top:8px"><button class="sec sm" id="ce">Edit</button><button class="danger sm" id="cd">Delete record</button><button class="sec sm" id="cb">Back</button></div></div>
        <h3 style="margin:14px 0 4px">Add ${CLN?"visit":PR.rec}</h3><div class="row"><div><label>Date</label><input id="vd" type="date" value="${today}"></div>${CLN?`<div><label>BP</label><input id="vb" maxlength="15" placeholder="120/80"></div><div><label>Pulse</label><input id="vp" maxlength="10" placeholder="72"></div><div><label>Fever (°F)</label><input id="vt" maxlength="8" placeholder="98.6"></div><div><label>Weight (kg)</label><input id="vw" maxlength="8"></div>`:""}</div><label>${CLN?"Medicine given":PR.medL}</label><input id="vm" maxlength="300"><label>${CLN?"Complaint / diagnosis":PR.noteL2}</label><input id="vn" maxlength="300"><button class="block" id="va" style="margin-top:10px">Save ${CLN?"visit":"record"}</button>
        <h3 style="margin:14px 0 4px">History (${V.length})</h3><div class="row"><div><label>From</label><input id="hf" type="date"></div><div><label>To</label><input id="ht" type="date"></div><div><label>Search medicine / note</label><input id="hq"></div>${CLN?`<div><label>Fever above (°F)</label><input id="hv" type="number" step="0.1" placeholder="99.5"></div>`:""}</div><div id="hl" style="margin-top:8px"></div>`;
        const paint=()=>{const f=$("#hf").value,t=$("#ht").value,q=$("#hq").value.trim().toLowerCase(),fv=CLN&&$("#hv").value!==""?+$("#hv").value:null;
          const L=V.filter(v=>(!f||v.date>=f)&&(!t||v.date<=t)&&(!q||((v.med||"")+" "+(v.note||"")).toLowerCase().includes(q))&&(fv===null||parseFloat(v.temp)>fv));
          $("#hl").innerHTML=L.length?L.map(v=>`<div class="oc"><b>${esc(v.date)}</b>${CLN?`<div class="small">${[v.bp&&"BP "+esc(v.bp),v.pulse&&"Pulse "+esc(v.pulse),v.temp&&"Fever "+esc(v.temp)+"°F",v.weight&&"Weight "+esc(v.weight)+" kg"].filter(Boolean).join(" · ")}</div>`:""}${v.med?`<div>${CLN?"Medicine":PR.medL}: ${esc(v.med)}</div>`:""}${v.note?`<div class="small">${esc(v.note)}</div>`:""}<button class="danger sm vx" data-id="${v.id}">Delete</button></div>`).join(""):"<span class='small'>No records match.</span>";
          document.querySelectorAll(".vx").forEach(x=>x.onclick=async()=>{if(!confirm("Delete this record?"))return;try{await deleteDoc(doc(col,id,"visits",x.dataset.id));V=V.filter(v=>v.id!==x.dataset.id);paint()}catch(e){msg("Could not delete: "+errText(e))}})};
        ["hf","ht","hq","hv"].forEach(k=>{const e=$("#"+k);if(e)e.oninput=paint});paint();
        $("#cb").onclick=()=>list();$("#ce").onclick=()=>form({...c,phone:id});
        $("#cd").onclick=async()=>{if(!confirm("Delete this record and all its history?"))return;try{await Promise.all(V.map(v=>deleteDoc(doc(col,id,"visits",v.id))));await deleteDoc(doc(col,id));list()}catch(e){msg("Could not delete: "+errText(e))}};
        $("#va").onclick=async()=>{const g=k=>$("#"+k)?$("#"+k).value.trim():"",d=g("vd");if(!d)return msg("Choose the date.");const v={date:d,bp:g("vb"),pulse:g("vp"),temp:g("vt"),weight:g("vw"),med:g("vm"),note:g("vn"),createdAt:serverTimestamp()};
          if(!v.bp&&!v.pulse&&!v.temp&&!v.weight&&!v.med&&!v.note)return msg("Enter at least one detail.");
          try{await addDoc(collection(col,id,"visits"),v);if(d>(c.last||""))await updateDoc(doc(col,id),{last:d});msg("Saved.",1);detail(id)}catch(e){msg("Could not save: "+errText(e))}}};
      const list=async()=>{curCl=null;el.textContent="Loading…";
        try{const s=await getDocs(query(col,limit(1000)));all=s.docs.map(d=>({id:d.id,...d.data()}))}catch(e){el.textContent="Could not load: "+errText(e);return}
        el.innerHTML=`<div class="row"><button id="cadd">+ Add ${PR.who.toLowerCase()}</button></div><div class="row" style="margin-top:8px"><div><label>Search name / mobile / address</label><input id="cq"></div><div><label>Last visit from</label><input id="lf" type="date"></div><div><label>to</label><input id="lt" type="date"></div></div><div id="cls" style="margin-top:8px"></div>`;
        const paint=()=>{const q=$("#cq").value.trim().toLowerCase(),f=$("#lf").value,t=$("#lt").value,L=all.filter(c=>(!q||((c.name||"")+" "+c.phone+" "+(c.address||"")).toLowerCase().includes(q))&&(!f||(c.last||"")>=f)&&(!t||((c.last||"")&&c.last<=t))).sort((a,c)=>(a.name||"").localeCompare(c.name||""));
          $("#cls").innerHTML=L.length?L.map(c=>`<div class="oc"><b>${esc(c.name)}</b> · ${esc(c.phone)}<div class="small">${esc(c.address||"")}${c.last?" · last visit "+esc(c.last):""}</div><button class="sec sm co" data-id="${esc(c.id)}">Open</button></div>`).join(""):`<span class="small">${all.length?"No match.":"No records yet. Press Add."}</span>`;
          document.querySelectorAll(".co").forEach(x=>x.onclick=()=>detail(x.dataset.id))};
        ["cq","lf","lt"].forEach(k=>$("#"+k).oninput=paint);paint();$("#cadd").onclick=()=>form()};
      curCl?detail(curCl):list();
    }
    if(tab==="reviews"){
      $("#gp").oninput=e=>{b.gplace=e.target.value.trim()};
      $("#rvt").oninput=e=>{b.reviews=e.target.value.split("\n").map(x=>x.trim()).filter(Boolean).slice(0,10).map(x=>x.slice(0,300))};
    }
  };
  async function save(){
    const L=P();
    if(!b.name)return msg("Business name is required.");
    if(L.upi&&b.upi&&!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(b.upi))return msg("Enter the UPI ID in the format name@bank.");
    if(b.maps&&!/^https?:\/\//i.test(b.maps))return msg("The Maps link must start with http:// or https://");
    const d={};["name","category","owner","mobile","whatsapp","address","open","close","maps","description","logo","banner"].forEach(k=>d[k]=b[k]||"");
    d.upi=L.upi?(b.upi||""):"";
    d.gplace=b.gplace||"";d.reviews=(b.reviews||[]).slice(0,10);
    if(d.gplace&&!/^https:\/\/[^\s]+$/i.test(d.gplace)&&!/^[A-Za-z0-9_-]{10,200}$/.test(d.gplace))return msg("Enter a Place ID (like ChIJ…) or a review link starting with https://");
    if(L.delivery){const km=+b.dkm||0;if(km<0||km>100)return msg("Delivery radius must be between 0 and 100 km.");
      if(km>0){if(b.dlat==null||b.dlng==null||!isFinite(+b.dlat)||!isFinite(+b.dlng))return msg("Set your shop location in the Delivery tab first.");d.dlat=+b.dlat;d.dlng=+b.dlng}
      d.dkm=km}else if(b.dkm>0)d.dkm=0;
    d.links=b.links.filter(l=>l.url&&/^(https?:\/\/|tel:|mailto:)/i.test(l.url));d.products=b.products;
    d.svc=L.booking?(b.svc||[]).slice(0,40).map(x=>({n:String(x.n).slice(0,60),p:+x.p||0,m:+x.m||30,...(x.r?{r:String(x.r).slice(0,30),k:String(x.k||provKey(x.r)).replace(/[^a-z0-9]/g,"").slice(0,12)}:{})})):[];d.bstep=[10,15,20,30,60].includes(+b.bstep)?+b.bstep:30;d.boff=(b.boff===undefined||b.boff===""||+b.boff<0||+b.boff>6)?-1:+b.boff;
    if(d.links.length>L.links)return msg("Your plan allows only "+L.links+" links.");
    if(d.products.length>L.products)return msg("Your plan allows only "+L.products+" products.");
    if(d.upi!==upi0&&!confirm("You are changing the UPI ID that customers pay to. Make sure it is correct. Continue?"))return;
    if(JSON.stringify(d).length>800000)return msg("The images are too large. Remove some photos and try again.");
    try{await updateDoc(doc(db,"businesses",slug),d);draw();msg("Saved. Your page: "+BASE_URL+"/shop/"+slug,1)}
    catch(e){msg("Could not save: "+errText(e))}
  }
  draw();
}

const pub=shopSlug(),qs=qrSlug();
if(qs)renderQr(qs);else if(pub)renderPublic(pub);else onAuthStateChanged(auth,u=>u?(needsVerify(u)?renderVerify(u):renderDash(u)):renderAuth());
