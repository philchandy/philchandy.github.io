function ProjectsModule(listID = "#cardList") {
  const me = {};

  // Console has error: main.js:32 Uncaught (in promise) TypeError: Cannot set properties of null (setting 'innerHTML')
  // ProjectsModule() runs before the DOM is ready, so document.querySelector(listID) can be null
  const cardElement = document.querySelector(listID);

  function getListingCode(card) {
    return `
      <div class="roundedCard">
        
            <div class="headerBox">
            <h2 class="cardTitle"><a href="${card.url}" target="_blank" rel="noopener noreferrer" class="project-link">${card.title}</a></h2>
            <div class="cardDate">${card.date}</div>
            </div>
            <div class="descriptionBox">
            <div>
                <img src="${card.image}" alt="${card.title}" class="cardImage"/>
            </div>
            <div class="cardDescription">
                <ul>
                    <li>${card.description[0]}</li>
                    <li>${card.description[1]}</li>
                    <li>${card.description[2]}</li>
                </ul>
            </div>
            </div>
        
      </div>
    `;
  }

  function redraw(cards) {
    cardElement.innerHTML = cards.map(getListingCode).join("\n");
  }

  async function loadData() {
    const res = await fetch("../projects.json");
    const cards = await res.json();

    me.redraw(cards.slice(0, 50));
  }

  me.redraw = redraw;
  me.loadData = loadData;

  return me;
}

console.log("main.js loaded");
const main = ProjectsModule();
main.loadData();

// Small client-side handler for the contact form (prevents actual submit)
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // simple validation
    const name = form.querySelector("#name");
    const email = form.querySelector("#email");
    const message = form.querySelector("#message");
    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      // show a temporary inline alert
      showFormAlert(
        "Please fill in name, email, and a short message.",
        "danger",
      );
      return;
    }

    // Simulate success
    showFormAlert(
      "Thanks — your message has been queued. I will reply within 48 hours.",
      "success",
    );
    form.reset();
  });

  function showFormAlert(text, type = "success") {
    const existing = document.getElementById("contact-form-alert");
    if (existing) existing.remove();
    const alert = document.createElement("div");
    alert.id = "contact-form-alert";
    alert.className = `alert alert-${type} mt-3`;
    alert.role = "alert";
    alert.textContent = text;
    form.parentNode.insertBefore(alert, form.nextSibling);
    setTimeout(() => alert.remove(), 6000);
  }
});
