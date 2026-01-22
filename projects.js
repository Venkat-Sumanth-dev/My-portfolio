const PROJECTS = [
  {
    id: "todo",
    title: "Todo App",
    desc: "Simple todo app using JavaScript",
    category: "frontend",
    tags: ["HTML","JS"],
    code: {
      html: `<h3>Todo</h3><input id="i"><button onclick="add()">Add</button><ul id="l"></ul>`,
      css: `body{font-family:sans-serif}`,
      js: `const l=document.getElementById("l");function add(){const i=document.getElementById("i");const li=document.createElement("li");li.textContent=i.value;l.appendChild(li);i.value=""}`
    }
  },
  {
    id: "clock",
    title: "Analog Clock",
    desc: "CSS + JS analog clock",
    category: "frontend",
    tags: ["CSS","JS"],
    code: {
      html: `<div id="clock"></div>`,
      css: `#clock{width:200px;height:200px;border:10px solid #222;border-radius:50%}`,
      js: ``
    }
  }
];

const grid = document.getElementById("grid");
const overlay = document.getElementById("overlay");
const preview = document.getElementById("preview");
const codeBox = document.getElementById("code");
const codePanel = document.getElementById("codePanel");

PROJECTS.forEach(p=>{
  const card=document.createElement("div");
  card.className="card";
  card.dataset.cat=p.category;
  card.innerHTML=`
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
    <div class="actions">
      <button onclick="openProject('${p.id}',false)">View</button>
      <button onclick="openProject('${p.id}',true)">Code</button>
    </div>
  `;
  grid.appendChild(card);
});

function buildSrc(p){
  return `<!doctype html><html><head><style>${p.code.css}</style></head>
  <body>${p.code.html}<script>${p.code.js}<\/script></body></html>`;
}

window.openProject = function(id, showCode){
  const p = PROJECTS.find(x=>x.id===id);
  document.getElementById("modalTitle").textContent=p.title;
  document.getElementById("modalMeta").textContent=p.category;
  const src = buildSrc(p);
  preview.srcdoc = src;
  codeBox.textContent = src;
  codePanel.style.display = showCode ? "block" : "none";
  overlay.style.display="flex";
};

document.getElementById("closeBtn").onclick=()=>{
  overlay.style.display="none";
  preview.srcdoc="";
};

document.getElementById("copyBtn").onclick=()=>{
  navigator.clipboard.writeText(codeBox.textContent);
  alert("Code copied");
};

document.getElementById("filter").onchange=e=>{
  document.querySelectorAll(".card").forEach(c=>{
    c.style.display = (e.target.value==="all"||c.dataset.cat===e.target.value)?"":"none";
  });
};

document.querySelectorAll(".tab").forEach(t=>{
  t.onclick=()=>{
    document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));
    t.classList.add("active");
    codePanel.style.display = t.dataset.tab==="code"?"block":"none";
  };
});
