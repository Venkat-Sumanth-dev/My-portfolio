let currentImg="";
let downloads={};

fetch("wallpapers.json")
.then(res=>res.json())
.then(data=>{
  setupSection(data.mobile,"mobileTopics","mobileGallery");
  setupSection(data.pc,"pcTopics","pcGallery");
});

function setupSection(section,buttonsId,galleryId){
  const buttons=document.getElementById(buttonsId);
  const gallery=document.getElementById(galleryId);

  for(const topic in section){
    const btn=document.createElement("button");
    btn.className="topic-btn";
    btn.innerText=topic;

    btn.onclick=()=>{
      gallery.innerHTML="";
      gallery.classList.add("active");

      const grid=document.createElement("div");
      grid.className="wall-grid";

      section[topic].forEach(w=>{
        const img=document.createElement("img");
        img.src=w.img;
        img.onclick=()=>openModal(w.img);
        grid.appendChild(img);
      });

      gallery.appendChild(grid);
      gallery.scrollIntoView({behavior:"smooth",block:"center"});
    };

    buttons.appendChild(btn);
  }
}

/* MODAL */
function openModal(src){
  currentImg=src;
  document.getElementById("modal").style.display="flex";
  document.getElementById("modalImg").src=src;
  downloads[src] ??= 0;
  document.getElementById("downloadCount").innerText="Downloads: "+downloads[src];
  document.getElementById("userText").value="";
  toggleBtn(false);
}
function closeModal(){
  document.getElementById("modal").style.display="none";
}

document.getElementById("userText").addEventListener("input",e=>{
  toggleBtn(e.target.value.trim().length>0);
});
function toggleBtn(state){
  const btn=document.getElementById("downloadBtn");
  btn.disabled=!state;
  btn.classList.toggle("enabled",state);
}
function downloadWallpaper(){
  downloads[currentImg]++;
  document.getElementById("downloadCount").innerText="Downloads: "+downloads[currentImg];
  const a=document.createElement("a");
  a.href=currentImg;
  a.download="wallpaper.jpg";
  a.click();
}
