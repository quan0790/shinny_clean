// Mobile menu toggle
document.getElementById("menu-btn").addEventListener("click", () => {
  document.getElementById("mobile-menu").classList.toggle("hidden");
});

// Booking form handler
document.getElementById("booking-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;

  if (!name || !email || !service) {
    alert("Please fill in all fields before booking.");
    return;
  }
  alert(`Thank you ${name}! Your booking for ${service} has been received.`);
});

// Contact form handler
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const cname = document.getElementById("cname").value.trim();
  const cemail = document.getElementById("cemail").value.trim();
  const cmessage = document.getElementById("cmessage").value.trim();

  if (!cname || !cemail || !cmessage) {
    alert("All fields are required.");
    return;
  }
  alert("Thank you! Your message has been sent.");
});

// Smooth scrolling for nav links
document.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
    document.getElementById("mobile-menu").classList.add("hidden");
  });
});

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

document.querySelectorAll(".gallery-img").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.classList.remove("hidden");
  });
});

lightbox.addEventListener("click", () => {
  lightbox.classList.add("hidden");
});
var swiper = new Swiper(".mySwiper", {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    });