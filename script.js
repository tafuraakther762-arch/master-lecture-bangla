const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".course-card");
const search = document.querySelector("#courseSearch");

function filterCourses() {
  const activeTab = document.querySelector(".tab.active");
  const category = activeTab.dataset.filter;
  const query = search.value.trim().toLowerCase();

  cards.forEach((card) => {
    const matchesCategory = category === "all" || card.dataset.category === category;
    const matchesSearch = card.dataset.title.includes(query) || card.textContent.toLowerCase().includes(query);
    card.hidden = !(matchesCategory && matchesSearch);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    filterCourses();
  });
});
search.addEventListener("input", filterCourses);

const modal = document.querySelector("#demoModal");
const openDemo = document.querySelector("#openDemo");
const closeModal = document.querySelector(".modal-close");
const backdrop = document.querySelector(".modal-backdrop");

function setModal(open) {
  modal.classList.toggle("open", open);
  modal.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
}

openDemo.addEventListener("click", () => setModal(true));
closeModal.addEventListener("click", () => setModal(false));
backdrop.addEventListener("click", () => setModal(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setModal(false);
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
