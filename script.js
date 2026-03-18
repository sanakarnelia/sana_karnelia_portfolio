const text = "Hello, I'm Sana Karnelia";
let i = 0;

function typeEffect() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeEffect, 60);
  }
}

window.onload = function () {
  setTimeout(() => {
    document.querySelectorAll(".hero-reveal").forEach((element) => {
      element.classList.add("is-visible");
    });
    typeEffect();
  }, 500);

  setupTabs("[data-project-tab]", "[data-project-panel]", "projectTab", "projectPanel");
  setupTabs("[data-record-tab]", "[data-record-panel]", "recordTab", "recordPanel");
};

function setupTabs(tabSelector, panelSelector, tabKey, panelKey) {
  const tabs = document.querySelectorAll(tabSelector);
  const panels = document.querySelectorAll(panelSelector);

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset[tabKey];

      tabs.forEach((item) => {
        const isActive = item === tab;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-selected", String(isActive));
      });

      panels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset[panelKey] === target);
      });
    });
  });
}


function showMessage(e) {
  e.preventDefault();
  const name = document.getElementById("contactName")?.value.trim() || "";
  const email = document.getElementById("contactEmail")?.value.trim() || "";
  const subject = document.getElementById("contactSubject")?.value.trim() || "";
  const message = document.getElementById("contactMessage")?.value.trim() || "";
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  window.location.href = `mailto:sanakarnelia@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  document.getElementById("formMsg").innerText = "Your email app is opening with your message.";
}
