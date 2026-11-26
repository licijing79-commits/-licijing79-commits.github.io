"use strict";

const navigation = document.querySelector("#navigation");
const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  navigation.classList.toggle("open", !expanded);
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  navigation.classList.remove("open");
}));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("open");
    menuToggle.focus();
  }
});

const money = new Intl.NumberFormat("en-US", {style: "currency", currency: "USD"});
const selectedIds = ["A1002", "A1005", "A1007", "A1013"];
const versionButtons = [...document.querySelectorAll("[data-version]")];

function renderVersion(version) {
  const orders = window.PORTFOLIO_DATA.orders.map(order => ({...order}));
  if (version === "initial") {
    orders.find(order => order.id === "A1007").quantity = null;
    orders.find(order => order.id === "A1013").price = null;
  }
  const included = orders.filter(order => order.status === "Paid" && order.quantity !== null && order.price !== null);
  document.querySelector("#metric-orders").textContent = String(included.length);
  document.querySelector("#metric-units").textContent = String(included.reduce((sum, order) => sum + order.quantity, 0));
  const cents = included.reduce((sum, order) => sum + order.quantity * Math.round(order.price * 100), 0);
  document.querySelector("#metric-sales").textContent = money.format(cents / 100);
  document.querySelector("#demo-context").textContent = version === "initial"
    ? "Two orders are held out while missing values are clarified."
    : "Client-confirmed quantities and prices are included.";
  document.querySelector("#change-explanation").textContent = version === "initial"
    ? "A1002’s conflict was resolved using the confirmed quantity of 2. A1007’s quantity and A1013’s price remain blank, so those two orders are excluded from the summary."
    : "A1007’s quantity was confirmed as 4. A1013’s unit price was confirmed as $11.00. Both are now included, adding $35.00 to the summary.";
  const tbody = document.querySelector("#demo-table");
  tbody.replaceChildren();
  selectedIds.forEach(id => {
    const order = orders.find(item => item.id === id);
    const missing = order.quantity === null || order.price === null;
    const note = order.status === "Cancelled" ? "Cancelled · retained"
      : order.id === "A1002" ? "Conflict resolved"
      : missing ? "Missing · excluded" : "Confirmed · included";
    const row = document.createElement("tr");
    [order.id, order.product, order.quantity ?? "—", order.price === null ? "—" : money.format(order.price), note].forEach((value, index) => {
      const cell = document.createElement("td");
      if (index === 2 || index === 3) cell.className = "numeric";
      if (index === 4) {
        const label = document.createElement("span");
        label.className = missing ? "review-note note-flag" : "review-note";
        label.textContent = String(value);
        cell.append(label);
      } else cell.textContent = String(value);
      row.append(cell);
    });
    tbody.append(row);
  });
  versionButtons.forEach(button => {
    const active = button.dataset.version === version;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
versionButtons.forEach(button => button.addEventListener("click", () => renderVersion(button.dataset.version)));
renderVersion("final");

const form = document.querySelector("#brief-form");
const status = document.querySelector("#brief-status");
function projectBrief() {
  return ["Hi Lyucheng,", "", `Project type: ${form.elements["project-kind"].value}`, "", "Goal and existing material:", form.elements["project-details"].value.trim(), "", `Preferred deadline: ${form.elements["project-deadline"].value.trim() || "To discuss"}`, "", "Please let me know what you need to review the scope and provide a quote.", "", "Best,"].join("\n");
}
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const subject = `Project inquiry: ${form.elements["project-kind"].value}`;
  window.location.href = `mailto:licijing79@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(projectBrief())}`;
  status.textContent = "Email draft prepared. If your email app does not open, copy the brief and email it to licijing79@gmail.com.";
});
document.querySelector(".copy-brief").addEventListener("click", async () => {
  if (!form.reportValidity()) return;
  try {
    await navigator.clipboard.writeText(projectBrief());
    status.textContent = "Project brief copied. Paste it into your email to licijing79@gmail.com.";
  } catch {
    status.textContent = "Clipboard access is unavailable. You can select your project details and email them to licijing79@gmail.com.";
  }
});
document.querySelector("#year").textContent = String(new Date().getFullYear());
