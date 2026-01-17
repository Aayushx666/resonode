
const blob = document.getElementById("blob");

window.onpointermove = event => { 
  const { clientX, clientY } = event;
  
  blob.animate({
    left: `${clientX}px`,
    top: `${clientY}px`
  }, { duration: 3000, fill: "forwards" });
}

// Scroll Animations
const scrollElements = document.querySelectorAll(".animate-on-scroll");

const elementInView = (el, dividend = 1) => {
  const elementTop = el.getBoundingClientRect().top;
  return (elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend);
};

const displayScrollElement = (element) => { element.classList.add("is-visible"); }
const hideScrollElement = (element) => { element.classList.remove("is-visible"); }

const handleScrollAnimation = () => {
  scrollElements.forEach((el) => {
    if (elementInView(el, 1.25)) {
      displayScrollElement(el);
    } 
  });
}

window.addEventListener("scroll", () => { 
  handleScrollAnimation();
});

// Mobile Navigation
const navToggle = document.getElementById('mobile-nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
    const isVisible = navLinks.getAttribute('data-visible') === 'true';
    if (isVisible) {
        navLinks.setAttribute('data-visible', 'false');
        navToggle.setAttribute('aria-expanded', 'false');
    } else {
        navLinks.setAttribute('data-visible', 'true');
        navToggle.setAttribute('aria-expanded', 'true');
    }
});

// Feature Card Hover Effect
document.querySelectorAll('.feature-card').forEach(card => {
    card.onmousemove = e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    }
});
