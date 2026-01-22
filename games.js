function goHome(){
  window.location.href="index.html";
}
function goBack(){
  history.back();
}

// Reveal Animation
const sections=document.querySelectorAll(".reveal");
window.addEventListener("scroll",()=>{
  sections.forEach(sec=>{
    if(sec.getBoundingClientRect().top < window.innerHeight-120){
      sec.classList.add("active");
    }
  });
});
