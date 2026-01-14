const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav.headin');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active'); // click pe open/close
});
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({
      behavior: "smooth"
    });
  });
});
