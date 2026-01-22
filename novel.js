// Home & Back
function goHome(){
  window.location.href = "index.html";
}
function goBack(){
  history.back();
}

// Modal
function openModal(title, desc, link, img){
  document.getElementById("modal").style.display="flex";
  document.getElementById("modal-title").innerText=title;
  document.getElementById("modal-desc").innerText=desc;
  document.getElementById("modal-link").href=link;
  document.getElementById("modal-img").src=img;
}
function closeModal(){
  document.getElementById("modal").style.display="none";
}

// Netflix-style reveal
const reveals = document.querySelectorAll(".reveal");
window.addEventListener("scroll", ()=>{
  reveals.forEach(r=>{
    if(r.getBoundingClientRect().top < window.innerHeight-100){
      r.classList.add("active");
    }
  });
});
