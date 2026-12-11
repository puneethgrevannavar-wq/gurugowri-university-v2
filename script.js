
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close navigation after clicking a link
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Admission enquiry demonstration
const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");

enquiryForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const formData = new FormData(enquiryForm);
  const studentName = formData.get("name");

  formMessage.textContent =
    `Thank you, ${studentName}! The enquiry form is working. ` +
    "Connect a backend to send your enquiry to the university.";

  enquiryForm.reset();
});

// Demo portal buttons
document.querySelectorAll(".demo-login").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();

    alert(
      "The portal interface will be developed in the next phase. " +
      "Secure login is not yet configured."
    );
  });
});
