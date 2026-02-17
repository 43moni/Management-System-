let role="";
let attempts=3;
let editIndex=null;

const defaultStudents=[
 {name:"Hema",marks:[78,85,90,88,92]},
 {name:"Gopika",marks:[65,72,70,68,75]},
 {name:"Arthi",marks:[35,60,55,70,65]}
];

let students=JSON.parse(localStorage.getItem("students")) ||
 defaultStudents.map(s=>calc(s));

function selectRole(r){
 role=r;
 localStorage.setItem("role",r);
 roleSection.classList.add("hidden");
 loginSection.classList.remove("hidden");
}

function login(){
 if(--attempts<0){
  loginError.textContent="Account Locked";
  return;
 }
 loginSection.classList.add("hidden");
 dashboard.classList.remove("hidden");
 welcome.textContent=`Welcome ${role.toUpperCase()}`;

 if(role==="admin"){
  adminInputs.classList.remove("hidden");
  actionHead.style.display="";
 } else {
  actionHead.style.display="none";
 }

 renderStudents();
}

function logout(){
 localStorage.clear();
 location.reload();
}

function calc(s){
 const total=s.marks.reduce((a,b)=>a+b,0);
 const avg=(total/5).toFixed(2);
 let grade="C";
 if(s.marks.some(m=>m<40)) grade="Fail";
 else if(avg>=90) grade="O";
 else if(avg>=80) grade="A+";
 else if(avg>=70) grade="A";
 else if(avg>=60) grade="B";
 return {...s,total,average:avg,grade};
}

function renderStudents(){
 const q=search.value?.toLowerCase()||"";
 const sorted=[...students]
  .filter(s=>s.name.toLowerCase().includes(q))
  .sort((a,b)=>b.total-a.total);

 studentTable.innerHTML=sorted.map((s,i)=>`
 <tr class="rank-${i+1}">
  <td>${i+1}</td>
  <td>${s.name}</td>
  <td>${s.total}</td>
  <td>${s.average}</td>
  <td class="${s.grade==="Fail"?"fail":""}">${s.grade}</td>
  ${role==="admin"?`
  <td>
   <i class="fa fa-edit" onclick="editStudent(${i})"></i>
   <i class="fa fa-trash" onclick="deleteStudent(${i})"></i>
  </td>`:""}
 </tr>`).join("");

 totalCount.textContent=sorted.length;
 classAvg.textContent=(sorted.reduce((a,b)=>a+Number(b.average),0)/sorted.length).toFixed(2);
 topper.textContent=sorted[0]?.name||"-";
}

function addStudent(){
 const name=sname.value.trim();
 const marks=[...document.querySelectorAll(".mark")].map(m=>+m.value);

 if(!name||marks.some(m=>m<0||m>100)) return alert("Invalid input");

 const data=calc({name,marks});
 editIndex!==null?students[editIndex]=data:students.push(data);
 editIndex=null;

 localStorage.setItem("students",JSON.stringify(students));
 sname.value="";
 document.querySelectorAll(".mark").forEach(m=>m.value="");
 renderStudents();
}

function editStudent(i){
 const s=students[i];
 sname.value=s.name;
 document.querySelectorAll(".mark").forEach((m,j)=>m.value=s.marks[j]);
 editIndex=i;
}

function deleteStudent(i){
 if(confirm("Delete student?")){
  students.splice(i,1);
  localStorage.setItem("students",JSON.stringify(students));
  renderStudents();
 }
}

function showAnalyzer(){
 studentAnalyzer.classList.remove("hidden");
}
