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
 const v=view(),done=v.filter(r=>["done","delivered"].includes(r.status)),off=v.filter(r=>["cancelled","noshow"].includes(r.status));
 const sum=a=>a.reduce((x,r)=>x+r.total,0),card=(l,n)=>`<div class="c"><span>${l}</span><b>${n}</b></div>`,days={};
 v.forEach(r=>{const d=days[r.date]||={c:0,d:0,e:0};d.c++;if(done.includes(r)){d.d++;d.e+=r.total}});
 const tbl=(h,b)=>`<div class="p"><table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${b}</table></div>`;
 $("#out").innerHTML=`<div class="g">${card("Total",v.length)}${card("Completed",done.length)}${card("Earning",rs(sum(done)))}${card("Cancelled",off.length)}</div>`
 +(!v.length?'<div class="p">No records found.</div>':
  (Object.keys(days).length>1?"<h3>Day-wise summary</h3>"+tbl(["Date","Total","Done","Earning"],Object.keys(days).sort().reverse().map(d=>`<tr><td>${d}</td><td>${days[d].c}</td><td>${days[d].d}</td><td>${rs(days[d].e)}</td></tr>`).join("")):"")
  +"<h3>Details</h3>"+tbl(["Date / time","Name","Item","Amount","Status"],v.map(r=>`<tr><td>${r.date}<br>${esc(r.time)}${r.token?" · #"+esc(r.token):""}</td><td>${esc(r.name)}<br><small>${esc(r.phone)}</small></td><td>${esc(r.what)}</td><td>${rs(r.total)}</td><td><i class="s ${esc(r.status)}">${esc(r.status)}</i></td></tr>`).join("")));
}
function range(k){
 const d=new Date(day(new Date())+"T00:00:00Z"),iso=x=>x.toISOString().slice(0,10),a=new Date(d),b=new Date(d);
 if(k==="week"){a.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);b.setTime(a.getTime()+6*864e5)}
 if(k==="month"){a.setUTCDate(1);b.setUTCMonth(d.getUTCMonth()+1,0)}
 $("#from").value=iso(a);$("#to").value=iso(b);
}
const mark=k=>root.querySelectorAll("[data-r]").forEach(x=>x.className=x.dataset.r===k?"on":"");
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
  root.innerHTML=`<header><h2>${esc(biz.name)}</h2><button id="lo">Log out</button></header>
  <nav><button data-r="today">Daily</button><button data-r="week">Weekly</button><button data-r="month">Monthly</button></nav>
  <div class="f"><label>From<input id="from" type="date"></label><label>To<input id="to" type="date"></label>
  <select id="type"><option value="bookings">Appointments</option><option value="orders" ${clinic?"":"selected"}>Orders</option></select><select id="st"></select></div>
  <input id="q" placeholder="Search name, mobile or token">
  <nav><button id="pr">Print / PDF</button><button id="csv">Export</button><button id="cp">Copy</button><label class="b">Import<input id="im" type="file" accept=".csv" hidden></label></nav>
  <p id="msg"></p><div id="out"></div>`;
  root.querySelectorAll("[data-r]").forEach(x=>x.onclick=()=>{range(x.dataset.r);mark(x.dataset.r);load().catch(fail)});
  range("today");mark("today");
  ["type","from","to"].forEach(i=>$("#"+i).onchange=()=>{if(i!=="type")mark("");load().catch(fail)});
  $("#q").oninput=paint;$("#st").onchange=paint;$("#csv").onclick=csv;$("#pr").onclick=()=>print();
  $("#cp").onclick=()=>navigator.clipboard.writeText(table().map(r=>r.map(v=>String(v??"").replace(/^[=+\-@]/,"'$&").replace(/\s+/g," ")).join("\t")).join("\n")).then(()=>$("#msg").textContent="Copied.",fail);
  $("#im").onchange=e=>{const f=e.target.files[0];if(f)imp(f).catch(fail);e.target.value=""};$("#lo").onclick=()=>signOut(auth);
  await load();
 }catch(e){fail(e)}
});
