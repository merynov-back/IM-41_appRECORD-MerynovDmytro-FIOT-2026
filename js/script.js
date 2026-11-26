const tabs = document.querySelectorAll(".tab");
const labs = document.querySelectorAll(".lab");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    labs.forEach((l) => l.classList.remove("show"));
    tab.classList.add("active");
    document.getElementById("lab" + tab.dataset.lab).classList.add("show");
  });
});

document.querySelectorAll(".side").forEach((side) => {
  const buttons = side.querySelectorAll(".side-btn");
  const parts = side.parentElement.querySelectorAll(".part");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      parts.forEach((p) => p.classList.remove("show"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.target).classList.add("show");
      window.scrollTo({ top: side.parentElement.offsetTop - 10, behavior: "smooth" });
    });
  });
});
