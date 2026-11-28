const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("quote-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Cleaning quote enquiry - ${form.get("service")}`);
  const body = encodeURIComponent(
`Hello Sen Perth Cleaning,

I'd like to enquire about a cleaning quote.

Name: ${form.get("name")}
Phone: ${form.get("phone")}
Email: ${form.get("email")}
Service: ${form.get("service")}
Suburb: ${form.get("suburb") || "Not provided"}

Additional details:
${form.get("message") || "No additional details provided."}

Thank you.`
  );
  document.getElementById("form-note").textContent =
    "Your email app should open with the enquiry ready. Please review it and press Send.";
  window.location.href = `mailto:senperthcleaningwa@gmail.com?subject=${subject}&body=${body}`;
});
