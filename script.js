const STORAGE = {
  users: "equiprent_users",
  equipment: "equiprent_equipment",
  bookings: "equiprent_bookings",
  session: "equiprent_session"
};

const seedEquipment = [
  {id:"EQ001",name:"Sony Alpha Camera",category:"Camera",price:1500,status:"Available",condition:"Excellent",icon:"📷",description:"Mirrorless camera suitable for photography and video."},
  {id:"EQ002",name:"Epson Projector",category:"Projector",price:800,status:"Available",condition:"Good",icon:"📽️",description:"HD projector for meetings, classrooms and events."},
  {id:"EQ003",name:"Canon DSLR",category:"Camera",price:1200,status:"Rented",condition:"Excellent",icon:"📸",description:"DSLR camera for photography and content production."},
  {id:"EQ004",name:"DJI Drone",category:"Drone",price:2500,status:"Available",condition:"Excellent",icon:"🚁",description:"Aerial camera drone for approved photography projects."},
  {id:"EQ005",name:"JBL Sound System",category:"Audio",price:1000,status:"Maintenance",condition:"Good",icon:"🔊",description:"Portable sound system for events and presentations."},
  {id:"EQ006",name:"Dell Business Laptop",category:"Computer",price:900,status:"Available",condition:"Excellent",icon:"💻",description:"Laptop suitable for office work and presentations."}
];

const seedUsers = [
  {id:"U001",name:"Admin",email:"admin@equiprent.com",password:"admin123",role:"admin"},
  {id:"U002",name:"Demo User",email:"user@example.com",password:"user123",role:"customer"}
];

function load(key, fallback){
  const value = localStorage.getItem(key);
  if(!value){ localStorage.setItem(key, JSON.stringify(fallback)); return structuredClone(fallback); }
  try{return JSON.parse(value)}catch{return structuredClone(fallback)}
}
function save(key,value){localStorage.setItem(key,JSON.stringify(value))}
let equipment = load(STORAGE.equipment, seedEquipment);
let users = load(STORAGE.users, seedUsers);
let bookings = load(STORAGE.bookings, []);
let session = JSON.parse(localStorage.getItem(STORAGE.session) || "null");

const $ = id => document.getElementById(id);
const money = n => "₹" + Number(n).toLocaleString("en-IN");

function currentUser(){ return session ? users.find(u => u.id === session.userId) : null; }
function setMessage(id,text,ok=false){ const el=$(id); if(!el)return; el.textContent=text; el.style.color=ok?"#15803d":"#dc2626"; }

function showPage(page){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  const target=$(page) || $("home");
  target.classList.add("active");
  history.replaceState(null,"","#"+target.id);
  window.scrollTo({top:0,behavior:"smooth"});
  renderAll();
}

function updateAuth(){
  const area=$("authArea");
  const user=currentUser();
  if(user){
    area.innerHTML = `<span class="user-pill">${escapeHtml(user.name)} · ${user.role}</span>
      <button class="logout" id="logoutBtn">Logout</button>`;
    $("logoutBtn").onclick=()=>{session=null;localStorage.removeItem(STORAGE.session);showPage("home")};
  }else{
    area.innerHTML=`<a class="btn secondary" href="#login" data-page="login">Login</a>
      <a class="btn primary" href="#register" data-page="register">Register</a>`;
  }
}

function renderEquipment(){
  const grid=$("equipmentGrid"); if(!grid)return;
  const q=($("searchInput").value||"").toLowerCase();
  const cat=$("categoryFilter").value;
  const status=$("statusFilter").value;
  const list=equipment.filter(e =>
    (e.name.toLowerCase().includes(q)||e.category.toLowerCase().includes(q)) &&
    (cat==="all"||e.category===cat) &&
    (status==="all"||e.status===status)
  );
  grid.innerHTML=list.length?list.map(e=>`
    <article class="equipment-card">
      <div class="equipment-image">${e.icon}</div>
      <div class="equipment-body">
        <span class="status ${e.status.toLowerCase()}">${e.status}</span>
        <h3>${escapeHtml(e.name)}</h3>
        <p class="muted">${escapeHtml(e.category)} · ${escapeHtml(e.condition)}</p>
        <p class="price">${money(e.price)} <small>/ day</small></p>
        <p class="muted">${escapeHtml(e.description)}</p>
        ${e.status==="Available"?`<a class="btn primary" href="#booking" data-page="booking" data-book="${e.id}">Request</a>`:""}
      </div>
    </article>`).join(""):`<div class="empty-state"><h3>No equipment found</h3><p>Try another search or filter.</p></div>`;
}

function renderCategories(){
  const select=$("categoryFilter"); const current=select.value;
  const cats=[...new Set(equipment.map(e=>e.category))].sort();
  select.innerHTML='<option value="all">All categories</option>'+cats.map(c=>`<option>${escapeHtml(c)}</option>`).join("");
  select.value=cats.includes(current)?current:"all";
  const bookingSelect=$("bookingEquipment");
  const available=equipment.filter(e=>e.status==="Available");
  bookingSelect.innerHTML='<option value="">-- Select equipment --</option>'+available.map(e=>`<option value="${e.id}">${escapeHtml(e.name)} — ${money(e.price)}/day</option>`).join("");
}

function renderHomeStats(){
  $("heroAvailable").textContent=equipment.filter(e=>e.status==="Available").length;
  $("heroRented").textContent=equipment.filter(e=>e.status==="Rented").length;
  $("heroPending").textContent=bookings.filter(b=>b.status==="Pending").length;
}

function renderCustomer(){
  const user=currentUser();
  const customer=$("customerDashboard"), admin=$("adminDashboard"), prompt=$("loginPrompt");
  if(!user){customer.classList.add("hidden");admin.classList.add("hidden");prompt.classList.remove("hidden");return}
  prompt.classList.add("hidden");
  if(user.role==="admin"){customer.classList.add("hidden");admin.classList.remove("hidden");renderAdmin();return}
  admin.classList.add("hidden");customer.classList.remove("hidden");
  const mine=bookings.filter(b=>b.userId===user.id);
  $("customerStats").innerHTML=[
    ["Total requests",mine.length],["Pending",mine.filter(b=>b.status==="Pending").length],
    ["Approved",mine.filter(b=>b.status==="Approved").length],["Completed",mine.filter(b=>b.status==="Completed").length]
  ].map(x=>`<div class="stat"><strong>${x[1]}</strong><span>${x[0]}</span></div>`).join("");
  $("myBookingsBody").innerHTML=mine.length?mine.map(b=>`
    <tr><td>${b.id}</td><td>${escapeHtml(b.equipmentName)}</td><td>${b.start} → ${b.end}</td><td>${b.quantity}</td><td><span class="status ${b.status.toLowerCase()}">${b.status}</span></td></tr>`).join(""):`<tr><td colspan="5">No bookings yet.</td></tr>`;
}

function renderAdmin(){
  $("adminStats").innerHTML=[
    ["Equipment",equipment.length],["Available",equipment.filter(e=>e.status==="Available").length],
    ["Rented",equipment.filter(e=>e.status==="Rented").length],["Requests",bookings.length]
  ].map(x=>`<div class="stat"><strong>${x[1]}</strong><span>${x[0]}</span></div>`).join("");
  $("adminEquipmentBody").innerHTML=equipment.map(e=>`
    <tr><td>${escapeHtml(e.name)}</td><td>${escapeHtml(e.category)}</td><td>${money(e.price)}</td>
    <td><span class="status ${e.status.toLowerCase()}">${e.status}</span></td>
    <td><button class="btn small secondary" onclick="editEquipment('${e.id}')">Edit</button>
    <button class="btn small" onclick="deleteEquipment('${e.id}')">Delete</button></td></tr>`).join("");
  $("adminBookingsBody").innerHTML=bookings.length?bookings.map(b=>`
    <tr><td>${b.id}</td><td>${escapeHtml(b.userName)}</td><td>${escapeHtml(b.equipmentName)}</td>
    <td><span class="status ${b.status.toLowerCase()}">${b.status}</span></td>
    <td>${b.status==="Pending"?`<button class="btn small primary" onclick="updateBooking('${b.id}','Approved')">Approve</button>
    <button class="btn small" onclick="updateBooking('${b.id}','Rejected')">Reject</button>`:
    b.status==="Approved"?`<button class="btn small secondary" onclick="updateBooking('${b.id}','Completed')">Complete</button>`:"—"}</td></tr>`).join("")
    :`<tr><td colspan="5">No rental requests.</td></tr>`;
}

function submitBooking(ev){
  ev.preventDefault();
  const user=currentUser();
  if(!user){showPage("login");setMessage("loginMessage","Please log in before booking.");return}
  if(user.role==="admin"){setMessage("bookingMessage","Administrators do not need to submit customer bookings.");return}
  const equipmentId=$("bookingEquipment").value;
  const item=equipment.find(e=>e.id===equipmentId);
  const start=$("startDate").value,end=$("endDate").value;
  if(!item||item.status!=="Available"){setMessage("bookingMessage","Please choose available equipment.");return}
  if(!start||!end||end<start){setMessage("bookingMessage","End date must be on or after start date.");return}
  const booking={
    id:"BK"+Date.now().toString().slice(-6),userId:user.id,userName:user.name,
    equipmentId,equipmentName:item.name,quantity:Number($("bookingQuantity").value),
    start,end,purpose:$("bookingPurpose").value,status:"Pending"
  };
  bookings.push(booking);save(STORAGE.bookings,bookings);
  $("bookingForm").reset();setMessage("bookingMessage","Request submitted successfully.",true);renderAll();
}

function updateBooking(id,status){
  const b=bookings.find(x=>x.id===id);if(!b)return;
  b.status=status;
  if(status==="Approved"){const item=equipment.find(e=>e.id===b.equipmentId);if(item)item.status="Rented";}
  if(status==="Completed"){const item=equipment.find(e=>e.id===b.equipmentId);if(item)item.status="Available";}
  save(STORAGE.bookings,bookings);save(STORAGE.equipment,equipment);renderAll();
}

function addEquipment(){
  const content=`<h2>Add equipment</h2>
    <form id="addEquipmentForm">
      <label>Name<input id="newName" required></label>
      <label>Category<input id="newCategory" required></label>
      <label>Price per day<input id="newPrice" type="number" min="0" required></label>
      <label>Condition<input id="newCondition" value="Good" required></label>
      <label>Icon<input id="newIcon" value="📦" maxlength="2"></label>
      <label>Description<textarea id="newDescription" rows="3"></textarea></label>
      <button class="btn primary" type="submit">Add equipment</button>
    </form>`;
  openModal(content);
  $("addEquipmentForm").onsubmit=e=>{e.preventDefault();
    equipment.push({id:"EQ"+String(Date.now()).slice(-5),name:$("newName").value,category:$("newCategory").value,
    price:Number($("newPrice").value),status:"Available",condition:$("newCondition").value,icon:$("newIcon").value||"📦",
    description:$("newDescription").value||"Rental equipment."});
    save(STORAGE.equipment,equipment);closeModal();renderAll();
  };
}

function editEquipment(id){
  const e=equipment.find(x=>x.id===id);if(!e)return;
  openModal(`<h2>Edit equipment</h2><form id="editForm">
    <label>Name<input id="editName" value="${attr(e.name)}" required></label>
    <label>Price/day<input id="editPrice" type="number" value="${e.price}" min="0" required></label>
    <label>Status<select id="editStatus"><option>Available</option><option>Rented</option><option>Maintenance</option></select></label>
    <label>Condition<input id="editCondition" value="${attr(e.condition)}"></label>
    <button class="btn primary">Save changes</button></form>`);
  $("editStatus").value=e.status;
  $("editForm").onsubmit=ev=>{ev.preventDefault();e.name=$("editName").value;e.price=Number($("editPrice").value);e.status=$("editStatus").value;e.condition=$("editCondition").value;save(STORAGE.equipment,equipment);closeModal();renderAll()};
}

function deleteEquipment(id){
  const e=equipment.find(x=>x.id===id);if(!e)return;
  if(bookings.some(b=>b.equipmentId===id && ["Pending","Approved"].includes(b.status))){alert("This equipment has an active booking and cannot be deleted.");return}
  if(confirm(`Delete ${e.name}?`)){equipment=equipment.filter(x=>x.id!==id);save(STORAGE.equipment,equipment);renderAll()}
}

function openModal(html){$("modalContent").innerHTML=html;$("modal").classList.remove("hidden")}
function closeModal(){$("modal").classList.add("hidden")}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function attr(s){return escapeHtml(s)}

function renderAll(){
  updateAuth();renderCategories();renderEquipment();renderHomeStats();renderCustomer();
  document.querySelectorAll("[data-page]").forEach(a=>{a.onclick=ev=>{if(a.getAttribute("href")?.startsWith("#"))showPage(a.dataset.page)}});
  document.querySelectorAll("[data-book]").forEach(a=>a.onclick=()=>setTimeout(()=>{$("bookingEquipment").value=a.dataset.book},50));
}

$("searchInput").addEventListener("input",renderEquipment);
$("categoryFilter").addEventListener("change",renderEquipment);
$("statusFilter").addEventListener("change",renderEquipment);
$("bookingForm").addEventListener("submit",submitBooking);
$("addEquipmentBtn").addEventListener("click",addEquipment);
$("modalClose").addEventListener("click",closeModal);
$("modal").addEventListener("click",e=>{if(e.target===$("modal"))closeModal()});
$("loginPromptBtn").addEventListener("click",()=>showPage("login"));

$("loginForm").addEventListener("submit",e=>{
  e.preventDefault();
  const email=$("loginEmail").value.trim().toLowerCase(),password=$("loginPassword").value,role=$("loginRole").value;
  const user=users.find(u=>u.email.toLowerCase()===email&&u.password===password&&u.role===role);
  if(!user){setMessage("loginMessage","Invalid email, password or role.");return}
  session={userId:user.id};localStorage.setItem(STORAGE.session,JSON.stringify(session));
  setMessage("loginMessage","Login successful.",true);showPage("dashboard");
});

$("registerForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=$("registerName").value.trim(),email=$("registerEmail").value.trim().toLowerCase(),password=$("registerPassword").value;
  if(users.some(u=>u.email.toLowerCase()===email)){setMessage("registerMessage","An account with this email already exists.");return}
  const user={id:"U"+Date.now().toString().slice(-7),name,email,password,role:"customer"};
  users.push(user);save(STORAGE.users,users);session={userId:user.id};localStorage.setItem(STORAGE.session,JSON.stringify(session));
  setMessage("registerMessage","Account created successfully.",true);showPage("dashboard");
});

window.editEquipment=editEquipment;window.deleteEquipment=deleteEquipment;window.updateBooking=updateBooking;

const initial=(location.hash||"#home").substring(1);
showPage(document.getElementById(initial)?initial:"home");
