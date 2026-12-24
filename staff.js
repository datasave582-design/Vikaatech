import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {initializeAppCheck,ReCaptchaV3Provider} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";
import {getAuth,onAuthStateChanged,signInWithPopup,GoogleAuthProvider,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendEmailVerification,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {getFirestore,doc,getDoc,setDoc,deleteDoc,updateDoc,getDocs,collection,query,where,onSnapshot} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const app=initializeApp({apiKey:"AIzaSyD8G0mZYv76GbtJUth_bS_sL2h7Wza098U",authDomain:"vikaatech-7a6c8.firebaseapp.com",projectId:"vikaatech-7a6c8",appId:"1:893622934173:web:d83be7ba30ca7e47c3d274"});
const APPCHECK_SITE_KEY="";
if(APPCHECK_SITE_KEY)initializeAppCheck(app,{provider:new ReCaptchaV3Provider(APPCHECK_SITE_KEY),isTokenAutoRefreshEnabled:true});
const auth=getAuth(app),db=getFirestore(app),root=document.getElementById("root"),$=s=>root.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const slug=(new URLSearchParams(location.search).get("shop")||"").toLowerCase();
const today=()=>new Date(Date.now()+198e5).toISOString().slice(0,10);
const h12=t=>{const [h,m]=t.split(":");return `${h%12||12}:${m} ${h<12?"AM":"PM"}`};
const say=t=>{const e=$("#msg");if(e)e.textContent=t};
const run=async f=>{try{say("");await f()}catch(e){say(e.code==="permission-denied"?"You do not have permission for this.":"Could not finish: "+(e.code||e.message))}};
let as="doctor",stop;

function login(){
 root.innerHTML=`<h1>Clinic login</h1><button data-as="doctor">Doctor</button><button data-as="staff" class="alt">Staff</button>
 <div style="display:none"><input id="em" type="email" placeholder="Email"><input id="pw" type="password" placeholder="Password (6+ characters)">
 <button id="in">Log in</button><button id="up" class="alt">Create account</button></div><button id="go" class="alt">Continue with Google</button><p id="msg"></p>`;
 const tabs=root.querySelectorAll("[data-as]");
 tabs.forEach(b=>{b.className=b.dataset.as===as?"on":"alt";b.onclick=()=>{as=b.dataset.as;tabs.forEach(x=>x.className=x===b?"on":"alt")}});
 $("#in").onclick=()=>run(()=>signInWithEmailAndPassword(auth,$("#em").value.trim(),$("#pw").value));
 $("#up").onclick=()=>run(async()=>{const c=await createUserWithEmailAndPassword(auth,$("#em").value.trim(),$("#pw").value);await sendEmailVerification(c.user)});
 $("#go").onclick=()=>run(()=>signInWithPopup(auth,new GoogleAuthProvider()));
}
const gate=t=>{root.innerHTML=`<p>${t}</p><button id="re">I have verified</button><button id="out" class="alt">Log out</button>`;
 $("#re").onclick=async()=>{await auth.currentUser.reload();await auth.currentUser.getIdToken(true);location.reload()};$("#out").onclick=()=>signOut(auth)};

async function panel(u){
 if(!u.emailVerified)return gate("Open the verification link sent to your email, then tap the button below.");
 const biz=(await getDoc(doc(db,"businesses",slug))).data();
 if(!biz)return gate("This clinic was not found. Check the link.");
 const owner=biz.ownerUid===u.uid;
 const me=owner?{role:"doctor"}:(await getDoc(doc(db,"businesses",slug,"team",u.email.toLowerCase()))).data();
 if(!me)return gate("This email has not been added to the clinic. Ask the doctor to add it.");
 if(me.role!==as)return gate(`This account is a ${me.role} account. Log out and choose ${me.role}.`);
 const doctor=me.role==="doctor";
 root.innerHTML=`<h1>${esc(biz.name)}: ${doctor?"Doctor":"Staff"}</h1><button id="out" class="alt">Log out</button> ${doctor?`<a href="/reports.html?shop=${encodeURIComponent(slug)}">Reports</a>`:""}
 <input id="day" type="date" value="${today()}"><select id="who"></select><p id="msg"></p><div id="list"></div>
 ${doctor?`<div class="p"><b>Team</b><input id="te" type="email" placeholder="Person's email"><select id="tr"><option value="staff">Staff</option>${owner?'<option value="doctor">Doctor</option>':""}</select><button id="add">Add person</button><div id="team"></div></div>`:""}`;
 $("#out").onclick=()=>signOut(auth);
 let rows=[];
 const paint=()=>{const w=$("#who").value,names=[...new Set(rows.map(r=>r.prov).filter(Boolean))];
  $("#who").innerHTML='<option value="">All doctors</option>'+names.map(n=>`<option ${n===w?"selected":""}>${esc(n)}</option>`).join("");
  const v=rows.filter(r=>!w||r.prov===w).sort((a,b)=>a.time.localeCompare(b.time));
  $("#list").innerHTML=v.map(r=>`<div class="p"><span class="t">${r.token?"#"+r.token:""}</span> <b>${h12(r.time)}</b> ${esc(r.name)}<br>
  <a href="tel:${esc(r.phone)}">${esc(r.phone)}</a> ${esc(r.prov)} · ${esc(r.status)} ${esc(r.note)}<br>
  ${r.token?`<button data-call="${r.id}">Call</button>`:""}${(doctor?["done","noshow","cancelled"]:["confirmed","noshow","cancelled"]).map(s=>`<button class="alt" data-s="${s}" data-id="${r.id}">${{done:"Done",noshow:"No show",cancelled:"Cancel",confirmed:"Arrived"}[s]}</button>`).join("")}</div>`).join("")||"<p>No bookings on this day.</p>";
  root.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>run(()=>updateDoc(doc(db,"businesses",slug,"bookings",b.dataset.id),{status:b.dataset.s})));
  root.querySelectorAll("[data-call]").forEach(b=>b.onclick=()=>run(async()=>{const r=rows.find(x=>x.id===b.dataset.call);
   await updateDoc(doc(db,"businesses",slug,"tokens",r.sid.slice(0,10)+r.sid.slice(15)),{now:r.token});say("Now serving token "+r.token)}))};
 const watch=()=>{stop?.();stop=onSnapshot(query(collection(db,"businesses",slug,"bookings"),where("date","==",$("#day").value)),s=>{rows=s.docs.map(d=>({id:d.id,...d.data()}));paint()},()=>say("Could not load bookings."))};
 $("#day").onchange=watch;$("#who").onchange=paint;watch();
 if(doctor){const team=async()=>{const s=await getDocs(collection(db,"businesses",slug,"team"));
   $("#team").innerHTML=s.docs.map(d=>`<p>${esc(d.id)} (${esc(d.data().role)}) ${owner||d.data().role==="staff"?`<button class="alt" data-rm="${esc(d.id)}">Remove</button>`:""}</p>`).join("");
   root.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>run(async()=>{await deleteDoc(doc(db,"businesses",slug,"team",b.dataset.rm));await team()}))};
  $("#add").onclick=()=>run(async()=>{const e=$("#te").value.trim().toLowerCase();if(!e.includes("@"))return say("Enter a valid email.");await setDoc(doc(db,"businesses",slug,"team",e),{role:$("#tr").value});$("#te").value="";await team()});
  run(team)}
}
onAuthStateChanged(auth,u=>{stop?.();if(!slug)root.textContent="Open this page with your clinic link: /staff.html?shop=your-clinic";else u?run(()=>panel(u)):login()});
