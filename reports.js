import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithPopup,GoogleAuthProvider,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {getFirestore,doc,getDoc,getDocs,collection,query,where} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const app=initializeApp({apiKey:"AIzaSyD8G0mZYv76GbtJUth_bS_sL2h7Wza098U",authDomain:"vikaatech-7a6c8.firebaseapp.com",projectId:"vikaatech-7a6c8",appId:"1:893622934173:web:d83be7ba30ca7e47c3d274"});
const auth=getAuth(app),db=getFirestore(app),root=document.getElementById("root"),$=s=>root.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const day=d=>new Date(d.getTime()+198e5).toISOString().slice(0,10),rs=n=>"₹"+(Math.round(n*100)/100).toLocaleString("en-IN");
let slug=new URLSearchParams(location.search).get("shop"),rows=[];
const fail=e=>{const m=$("#msg")||root;m.textContent=e.code==="permission-denied"?"This account cannot see these reports.":"Could not load: "+(e.code||e.message)};

const view=()=>{const t=$("#q").value.trim().toLowerCase(),st=$("#st").value;
 return rows.filter(r=>(!st||r.status===st)&&(!t||`${r.name} ${r.phone} ${r.what} ${r.token}`.toLowerCase().includes(t)))};
function paint(){
 const v=view(),done=v.filter(r=>["done","delivered"].includes(r.status)),off=v.filter(r=>["cancelled","noshow"].includes(r.status)),sum=a=>a.reduce((x,r)=>x+r.total,0);
 const pending=v.filter(r=>!done.includes(r)&&!off.includes(r));
 const card=(l,n)=>`<div class="p">${l}<b class="n">${n}</b></div>`,days={};
 v.forEach(r=>{const d=days[r.date]||={c:0,e:0};d.c++;if(done.includes(r))d.e+=r.total});
 $("#out").innerHTML=`<div class="g">${card("Total",v.length)}${card("Completed",done.length)}${card("Earning (completed)",rs(sum(done)))}${card("Pending amount",rs(sum(pending)))}${card("Cancelled / no show",off.length)}${card("UPI orders (completed)",rs(sum(done.filter(r=>r.pay==="upi"))))}</div>
 <div class="p"><table><tr><th>Date</th><th>Count</th><th>Earning</th></tr>${Object.keys(days).sort().reverse().map(d=>`<tr><td>${d}</td><td>${days[d].c}</td><td>${rs(days[d].e)}</td></tr>`).join("")}</table></div>
 ${v.map(r=>`<div class="p"><b>${r.date} ${r.time}</b> ${r.token?"Token #"+r.token:""}<br>${esc(r.name)} · ${esc(r.phone)}<br>${esc(r.what)}<br>${rs(r.total)} · ${esc(r.status)}</div>`).join("")||"<p>No records for this filter.</p>"}`;
}
async function load(){
 $("#msg").textContent="Loading…";
 const a=$("#from").value,b=$("#to").value,orders=$("#type").value==="orders";
 const q=orders?query(collection(db,"businesses",slug,"orders"),where("createdAt",">=",new Date(a+"T00:00:00+05:30")),where("createdAt","<=",new Date(b+"T23:59:59+05:30")))
  :query(collection(db,"businesses",slug,"bookings"),where("date",">=",a),where("date","<=",b));
 rows=(await getDocs(q)).docs.map(d=>{const x=d.data(),at=orders&&x.createdAt.toDate();
  return {date:orders?day(at):x.date,time:orders?at.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"}):x.time,name:x.name,phone:x.phone,token:x.token||"",total:+x.total||0,status:x.status,pay:x.pay||"",
   what:orders?(x.items||[]).map(i=>`${i.n} x${i.q}`).join(", "):[...(x.svc||[]).map(i=>i.n),x.prov].filter(Boolean).join(", ")}}).sort((m,n)=>(n.date+n.time).localeCompare(m.date+m.time));
 const all=[...new Set(rows.map(r=>r.status))];
 $("#st").innerHTML='<option value="">All status</option>'+all.map(s=>`<option>${esc(s)}</option>`).join("");
 $("#msg").textContent="";paint();
}
function csv(){
 const cell=v=>{let s=String(v??"");if(/^[=+\-@\t\r]/.test(s))s="'"+s;return `"${s.replace(/"/g,'""')}"`};
 const keys=["date","time","token","name","phone","what","total","pay","status"];
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+[keys,...view().map(r=>keys.map(k=>r[k]))].map(r=>r.map(cell).join(",")).join("\n")],{type:"text/csv"}));
 a.download=`report-${slug}-${$("#from").value}-to-${$("#to").value}.csv`;a.click();
}
onAuthStateChanged(auth,async u=>{
 if(!u){root.innerHTML='<h2>Reports</h2><button id="go">Continue with Google</button><p id="msg"></p>';$("#go").onclick=()=>signInWithPopup(auth,new GoogleAuthProvider()).catch(fail);return}
 try{
  if(!slug){const s=await getDocs(query(collection(db,"businesses"),where("ownerUid","==",u.uid)));slug=s.docs[0]?.id}
  if(!slug){root.innerHTML='<p>No shop is linked to this account.</p><button id="lo">Log out</button>';$("#lo").onclick=()=>signOut(auth);return}
  const biz=(await getDoc(doc(db,"businesses",slug))).data();
  const clinic=/clinic|hospital|doctor|dental|diagnostic|pathology|nursing|physio/i.test(biz.category||""),now=day(new Date());
  root.innerHTML=`<h2>${esc(biz.name)}: reports</h2><select id="type"><option value="bookings">Appointments and bookings</option><option value="orders" ${clinic?"":"selected"}>Orders</option></select>
  <div class="g"><label>From<input id="from" type="date" value="${now.slice(0,8)}01"></label><label>To<input id="to" type="date" value="${now}"></label></div>
  <input id="q" placeholder="Search name, mobile, item or token"><select id="st"></select><button id="csv">Download Excel (CSV)</button> <button id="lo">Log out</button><p id="msg"></p><div id="out"></div>`;
  ["type","from","to"].forEach(i=>$("#"+i).onchange=()=>load().catch(fail));
  $("#q").oninput=paint;$("#st").onchange=paint;$("#csv").onclick=csv;$("#lo").onclick=()=>signOut(auth);
  await load();
 }catch(e){fail(e)}
});
