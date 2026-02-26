document.addEventListener("DOMContentLoaded", () => {
  // Preloader
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.classList.add("loaded");
    }, 800);
  });

  // Fallback: hide preloader after 3 seconds max
  setTimeout(() => {
    preloader.classList.add("loaded");
  }, 3000);

  // Scroll Reveal using Intersection Observer
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, index * 100);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Countdown Timer - set to March 8, 2026 (Muhurtham date)
  const weddingDate = new Date("March 8, 2026 09:00:00").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
      document.getElementById("days").textContent = "00";
      document.getElementById("hours").textContent = "00";
      document.getElementById("minutes").textContent = "00";
      document.getElementById("seconds").textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Smooth parallax effect on hero section
  const hero = document.querySelector(".hero-section");
  const heroContent = document.querySelector(".hero-content");

  window.addEventListener(
    "scroll",
    () => {
      const scrolled = window.pageYOffset;
      const heroHeight = hero.offsetHeight;

      if (scrolled < heroHeight) {
        const opacity = 1 - (scrolled / heroHeight) * 1.2;
        const translateY = scrolled * 0.3;
        heroContent.style.transform = `translateY(${translateY}px)`;
        heroContent.style.opacity = Math.max(0, opacity);
      }
    },
    { passive: true },
  );

  // Stagger animation for event cards
  const eventCards = document.querySelectorAll(".event-card");
  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.parentElement.querySelectorAll(".event-card");
          cards.forEach((card, i) => {
            setTimeout(() => {
              card.classList.add("visible");
            }, i * 150);
          });
          cardObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  if (eventCards.length > 0) {
    cardObserver.observe(eventCards[0]);
  }

  // Stagger animation for things-to-know cards
  const thingCards = document.querySelectorAll(".thing-card");
  const thingObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.parentElement.querySelectorAll(".thing-card");
          cards.forEach((card, i) => {
            setTimeout(() => {
              card.classList.add("visible");
            }, i * 150);
          });
          thingObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  if (thingCards.length > 0) {
    thingObserver.observe(thingCards[0]);
  }
});
