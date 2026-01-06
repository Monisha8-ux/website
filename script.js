// Mobile nav toggle and smooth scrolling
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle && navToggle.addEventListener('click', ()=>{
  if(mainNav.style.display === 'flex'){
    mainNav.style.display = '';
  } else {
    mainNav.style.display = 'flex';
    mainNav.style.flexDirection = 'column';
    mainNav.style.position = 'absolute';
    mainNav.style.right = '36px';
    mainNav.style.top = '64px';
    mainNav.style.background = 'rgba(0,0,0,0.6)';
    mainNav.style.padding = '10px';
    mainNav.style.borderRadius = '8px';
  }
});

// smooth scroll for in-page anchors
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.length > 1){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      // close mobile nav
      if(window.innerWidth <= 680 && mainNav) mainNav.style.display = '';
    }
  });
});
// Contact form submission
const contactForm = document.querySelector(".contact-form");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: { "Accept": "application/json" }
      });

      if (response.ok) {
        formStatus.textContent =
          "Message sent successfully! I’ll get back to you soon.";
        formStatus.style.color = "#00f5a0";
        contactForm.reset();
      } else {
        formStatus.textContent =
          "Something went wrong. Please try again.";
        formStatus.style.color = "red";
      }
    } catch (error) {
      formStatus.textContent =
        "Network error. Please try again later.";
      formStatus.style.color = "red";
    }
  });
}
