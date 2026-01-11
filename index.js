/*=========== toggle icon navbar ===========*/
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

// scroll section active link

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");
    if (top >= offset && top < offset + height) {
      navLinks.forEach((links) => {
        links.classList.remove("active");
        document
          .querySelector("header nav a[href*= " + id + " ]")
          .classList.add("active");
      });
    }
  });

  // sticky navbar

  let header = document.querySelector("header");

  header.classList.toggle("sticky", window.scrollY > 100);

  /*=============== remove toggle icone and navbar when click navbar link (scroll) ===================*/

  menuIcon.classList.remove("bx-x");
  navbar.classList.remove("active");
};

/*================= scroll reveal =================*/
//   reset: true,
window.onload = function () {
  ScrollReveal({
    distance: "80px",
    duration: 2000,
    delay: 200,
  });

  ScrollReveal().reveal(".home-content, .heading", { origin: "top" });
  ScrollReveal().reveal(
    ".home-img, .services-container, .portfolio-box, .contact form",
    { origin: "bottom" }
  );
  ScrollReveal().reveal(".home-content h1, .about-img", { origin: "left" });
  ScrollReveal().reveal(".home-content p, .about-content", { origin: "right" });
};

/*================= CONTACT FORM BACKEND SEND =================*/
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  // Safest way: querySelector inside the form
  const formData = {
    fullname: contactForm.querySelector("input[name='fullname']").value,
    email: contactForm.querySelector("input[name='email']").value,
    mobile: contactForm.querySelector("input[name='mobile']").value,
    subject: contactForm.querySelector("input[name='subject']").value,
    message: contactForm.querySelector("textarea[name='message']").value,
  };

  console.log("Sending Data:", formData); // Debug: check in console

  try {
    const res = await fetch(
      "https://portfoliovarsha.onrender.com/submit-form",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }
    );
    const data = await res.json();
    alert(data.message);
  } catch (err) {
    alert("Something went wrong!");
    console.log(err);
  }
});
