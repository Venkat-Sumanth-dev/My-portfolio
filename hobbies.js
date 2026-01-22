document.querySelectorAll(".hobby-card").forEach(card => {
  card.addEventListener("click", () => {
    const hobby = card.getAttribute("data-hobby");
 
    if (hobby === "writing") {
      window.location.href = "novel.html";
    }

    if (hobby === "gaming") {
      window.location.href = "games.html";
    }

    if (hobby === "photography") {
      window.location.href = "photography.html";
    }
  });
});