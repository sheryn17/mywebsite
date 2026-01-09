// Smooth scroll for navigation links
document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Add "scroll down" button if you want
const scrollBtn = document.createElement("div");
scrollBtn.innerText = "Scroll ↓";
scrollBtn.className = "scroll-btn";
document.body.appendChild(scrollBtn);

scrollBtn.onclick = () => {
  window.scrollTo({
    top: window.innerHeight,
    behavior: "smooth"
  });
};
