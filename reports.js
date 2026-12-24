import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithPopup,GoogleAuthProvider,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {getFirestore,doc,getDoc,getDocs,collection,query,where,writeBatch} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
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
async function extra(a,b){
 try{const s=await getDocs(query(collection(db,"businesses",slug,"records"),where("date",">=",a),where("date","<=",b)));
  return s.docs.map(d=>d.data()).filter(x=>x.kind===$("#type").value).map(x=>({...x,token:"",src:"manual"}))}
 catch(e){if(e.code==="permission-denied")return [];throw e}
}
const KEYS=["date","time","token","name","phone","what","total","pay","status","src"];
const table=()=>[KEYS,...view().map(r=>KEYS.map(k=>r[k]??"online"))];
function parse(t){const out=[[""]];let q=false;
 for(let i=0;i<t.length;i++){const c=t[i],row=out[out.length-1];
  if(q){if(c==='"'&&t[i+1]==='"'){row[row.length-1]+='"';i++}else if(c==='"')q=false;else row[row.length-1]+=c}
  else if(c==='"')q=true;else if(c===",")row.push("");else if(c==="\n")out.push([""]);else if(c!=="\r")row[row.length-1]+=c}
 return out}
async function imp(file){
 const [head,...body]=parse((await file.text()).replace(/^\ufeff/,"")),kind=$("#type").value;
 const list=body.map(r=>Object.fromEntries(head.map((h,i)=>[h.trim().toLowerCase(),(r[i]||"").trim()])))
  .filter(x=>x.src!=="online"&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&x.name);
 if(!list.length||list.length>400)return alert("No new rows found, or more than 400 rows. Columns needed: date (YYYY-MM-DD), name. Optional: time, phone, what, total, pay, status.");
 if(!confirm(`Import ${list.length} records?`))return;
 const bt=writeBatch(db);
 list.forEach(x=>{const rec={kind,date:x.date,time:(x.time||"").slice(0,12),name:x.name.slice(0,60),phone:(x.phone||"").slice(0,15),what:(x.what||"").slice(0,300),total:Math.max(0,+x.total||0),pay:(x.pay||"").slice(0,10),status:(x.status||(kind==="orders"?"delivered":"done")).slice(0,12)};
  bt.set(doc(db,"businesses",slug,"records",encodeURIComponent([kind,rec.date,rec.time,rec.name,rec.phone,rec.total].join("_")).slice(0,500)),rec)});
 await bt.commit();await load();
}
async function load(){
 $("#msg").textContent="Loading…";
 const a=$("#from").value,b=$("#to").value,orders=$("#type").value==="orders";
 const q=orders?query(collection(db,"businesses",slug,"orders"),where("createdAt",">=",new Date(a+"T00:00:00+05:30")),where("createdAt","<=",new Date(b+"T23:59:59+05:30")))
  :query(collection(db,"businesses",slug,"bookings"),where("date",">=",a),where("date","<=",b));
 rows=(await getDocs(q)).docs.map(d=>{const x=d.data(),at=orders&&x.createdAt.toDate();
  return {date:orders?day(at):x.date,time:orders?at.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"}):x.time,name:x.name,phone:x.phone,token:x.token||"",total:+x.total||0,status:x.status,pay:x.pay||"",
   what:orders?(x.items||[]).map(i=>`${i.n} x${i.q}`).join(", "):[...(x.svc||[]).map(i=>i.n),x.prov].filter(Boolean).join(", ")}}).concat(await extra(a,b)).sort((m,n)=>(n.date+n.time).localeCompare(m.date+m.time));
 const all=[...new Set(rows.map(r=>r.status))];
 $("#st").innerHTML='<option value="">All status</option>'+all.map(s=>`<option>${esc(s)}</option>`).join("");
 $("#msg").textContent="";paint();
}
function csv(){
 const cell=v=>{let s=String(v??"");if(/^[=+\-@\t\r]/.test(s))s="'"+s;return `"${s.replace(/"/g,'""')}"`};
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+table().map(r=>r.map(cell).join(",")).join("\n")],{type:"text/csv"}));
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
  <input id="q" placeholder="Search name, mobile, item or token"><select id="st"></select><button id="csv">Export Excel</button> <button id="cp">Copy</button> <button id="pr">Print / PDF</button> <label>Import CSV<input id="im" type="file" accept=".csv"></label><button id="lo">Log out</button><p id="msg"></p><div id="out"></div>`;
  ["type","from","to"].forEach(i=>$("#"+i).onchange=()=>load().catch(fail));
  $("#q").oninput=paint;$("#st").onchange=paint;$("#csv").onclick=csv;$("#pr").onclick=()=>print();
  $("#cp").onclick=()=>navigator.clipboard.writeText(table().map(r=>r.map(v=>String(v??"").replace(/^[=+\-@]/,"'$&").replace(/\s+/g," ")).join("\t")).join("\n")).then(()=>$("#msg").textContent="Copied.",fail);
  $("#im").onchange=e=>{const f=e.target.files[0];if(f)imp(f).catch(fail);e.target.value=""};$("#lo").onclick=()=>signOut(auth);
  await load();
 }catch(e){fail(e)}
});
