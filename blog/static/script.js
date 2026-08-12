document.addEventListener("DOMContentLoaded", () => {
  // Mobile/Interactive features (if needed)
  const cartIcon = document.querySelector(".cart-icon");

  cartIcon.addEventListener("click", () => {
    alert("Cart clicked!");
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let currentSlide = 0;
  const totalSlides = slides.length;

  function showSlide(index) {
    slides.forEach((slide) => {
      slide.classList.remove("active");
    });

    // Class add hote hi CSS animation trigger hoga
    slides[index].classList.add("active");
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
  }

  // Event Listeners
  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlide);

  // Auto Play Slider every 6 seconds
  setInterval(nextSlide, 6000);
});

document.addEventListener("DOMContentLoaded", () => {
  // Counter Animation Logic
  const counters = document.querySelectorAll(".counter");
  const speed = 200;

  counters.forEach((counter) => {
    const animate = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText;
      const increment = target / speed;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(animate, 20);
      } else {
        counter.innerText = target.toLocaleString();
      }
    };
    animate();
  });

  // ---------------- Video Popup Modal Logic ----------------
  const playVideoBtn = document.getElementById("playVideoBtn");
  const videoModal = document.getElementById("videoModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalOverlay = document.getElementById("modalOverlay");
  const videoIframe = document.getElementById("videoIframe");

  // Aap yahan apni pasand ki koi bhi YouTube Video URL daal sakte hain:
  const youtubeVideoUrl =
    "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";

  // Open Modal on Click
  playVideoBtn.addEventListener("click", () => {
    videoIframe.setAttribute("src", youtubeVideoUrl);
    videoModal.classList.add("active");
  });

  // Function to Close Modal & Stop Video
  function closeModal() {
    videoModal.classList.remove("active");
    videoIframe.setAttribute("src", ""); // Video reset to stop sound
  }

  // Close Events
  closeModalBtn.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", closeModal);

  // Close on Escape Key Press
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && videoModal.classList.contains("active")) {
      closeModal();
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const cardsTrack = document.getElementById("cardsTrack");
  const prevBtn = document.getElementById("prevCardBtn");
  const nextBtn = document.getElementById("nextCardBtn");
  const cards = document.querySelectorAll(".service-card");

  let currentIndex = 0;

  function updateSliderPosition() {
    const cardWidth = cards[0].offsetWidth + 20; // Card width + gap
    cardsTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  }

  // Next Arrow Click
  nextBtn.addEventListener("click", () => {
    const visibleCards =
      window.innerWidth <= 480
        ? 1
        : window.innerWidth <= 768
          ? 2
          : window.innerWidth <= 1024
            ? 3
            : 4;
    const maxIndex = cards.length - visibleCards;

    if (currentIndex < maxIndex) {
      currentIndex++;
    } else {
      currentIndex = 0; // Loop back to start
    }
    updateSliderPosition();
  });

  // Prev Arrow Click
  prevBtn.addEventListener("click", () => {
    const visibleCards =
      window.innerWidth <= 480
        ? 1
        : window.innerWidth <= 768
          ? 2
          : window.innerWidth <= 1024
            ? 3
            : 4;
    const maxIndex = cards.length - visibleCards;

    if (currentIndex > 0) {
      currentIndex--;
    } else {
      currentIndex = maxIndex; // Jump to end
    }
    updateSliderPosition();
  });

  // Adjust slider on window resize
  window.addEventListener("resize", updateSliderPosition);
});

document.addEventListener("DOMContentLoaded", () => {
  const cardsTrack = document.getElementById("cardsTrack");
  const prevBtn = document.getElementById("prevCardBtn");
  const nextBtn = document.getElementById("nextCardBtn");
  const cards = document.querySelectorAll(".service-card");

  let currentIndex = 0;

  function updateSliderPosition() {
    if (cards.length === 0) return;

    // Exact 1 card ki width + gap (20px) calculate karna
    const cardWidth = cards[0].offsetWidth + 20;
    cardsTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  }

  // Calculate visible cards according to screen size
  function getVisibleCards() {
    if (window.innerWidth <= 480) return 1;
    if (window.innerWidth <= 768) return 2;
    if (window.innerWidth <= 1024) return 3;
    return 4;
  }

  // Next Arrow Click (Slides 1 card forward)
  nextBtn.addEventListener("click", () => {
    const visibleCards = getVisibleCards();
    const maxIndex = cards.length - visibleCards;

    if (currentIndex < maxIndex) {
      currentIndex++; // 1-by-1 Aage badhega
    } else {
      currentIndex = 0; // End me pahunchne par wapas Start par jayega
    }
    updateSliderPosition();
  });

  // Prev Arrow Click (Slides 1 card backward)
  prevBtn.addEventListener("click", () => {
    const visibleCards = getVisibleCards();
    const maxIndex = cards.length - visibleCards;

    if (currentIndex > 0) {
      currentIndex--; // 1-by-1 Peeche aayega
    } else {
      currentIndex = maxIndex < 0 ? 0 : maxIndex; // Start me hone par Last par jayega
    }
    updateSliderPosition();
  });

  // Adjust slider position on screen resize
  window.addEventListener("resize", () => {
    // Resize hone par max index boundary check karna
    const visibleCards = getVisibleCards();
    const maxIndex = cards.length - visibleCards;
    if (currentIndex > maxIndex) {
      currentIndex = maxIndex < 0 ? 0 : maxIndex;
    }
    updateSliderPosition();
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const cardsTrack = document.getElementById("cardsTrack");
  const prevBtn = document.getElementById("prevCardBtn");
  const nextBtn = document.getElementById("nextCardBtn");
  let cards = document.querySelectorAll(".service-card");

  let isTransitioning = false;

  // Exact 1 card ki width + gap (20px) calculate karna
  function getStepWidth() {
    return cards[0].offsetWidth + 20;
  }

  // Next Arrow Click (Forward 1-by-1 Infinite)
  nextBtn.addEventListener("click", () => {
    if (isTransitioning) return;
    isTransitioning = true;

    const stepWidth = getStepWidth();
    cardsTrack.style.transition = "transform 0.4s ease-in-out";
    cardsTrack.style.transform = `translateX(-${stepWidth}px)`;

    // Animation poori hone ke baad pehla card piche shift karna
    cardsTrack.addEventListener("transitionend", function handleTransition() {
      cardsTrack.removeEventListener("transitionend", handleTransition);
      cardsTrack.style.transition = "none";
      cardsTrack.appendChild(cardsTrack.firstElementChild);
      cardsTrack.style.transform = "translateX(0)";

      // Update node list
      cards = document.querySelectorAll(".service-card");
      isTransitioning = false;
    });
  });

  // Prev Arrow Click (Backward 1-by-1 Infinite)
  prevBtn.addEventListener("click", () => {
    if (isTransitioning) return;
    isTransitioning = true;

    const stepWidth = getStepWidth();
    cardsTrack.style.transition = "none";
    cardsTrack.prepend(cardsTrack.lastElementChild);
    cardsTrack.style.transform = `translateX(-${stepWidth}px)`;

    // Re-trigger layout for smooth slide animation
    setTimeout(() => {
      cardsTrack.style.transition = "transform 0.4s ease-in-out";
      cardsTrack.style.transform = "translateX(0)";
    }, 10);

    cardsTrack.addEventListener("transitionend", function handleTransition() {
      cardsTrack.removeEventListener("transitionend", handleTransition);
      cards = document.querySelectorAll(".service-card");
      isTransitioning = false;
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // Intersection Observer for smooth scroll reveal effect
  const featureItems = document.querySelectorAll(".feature-item, .awards-card");

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const featureObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  featureItems.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(20px)";
    item.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    featureObserver.observe(item);
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".image-card");

  // Simple Hover Effect Animation
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      const icon = card.querySelector(".green-icon-bubble i");
      if (icon) {
        icon.style.transform = "scale(1.2)";
        icon.style.transition = "transform 0.2s ease";
      }
    });

    card.addEventListener("mouseleave", () => {
      const icon = card.querySelector(".green-icon-bubble i");
      if (icon) {
        icon.style.transform = "scale(1)";
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const pins = document.querySelectorAll(".map-pin");
  const popup = document.getElementById("testimonialPopup");
  const popupText = document.getElementById("popupText");

  // Popup ko pin ke theek upar set karne ka function
  function positionPopup(pin) {
    const pinTop = parseFloat(pin.style.top);
    const pinLeft = parseFloat(pin.style.left);

    // Pin position ke top par popup offset karna
    popup.style.top = `${pinTop - 3}%`;
    popup.style.left = `${pinLeft}%`;
  }

  // Initial setup for the default active pin
  const activePin = document.querySelector(".map-pin.active") || pins[0];
  if (activePin) {
    positionPopup(activePin);
  }

  // Click event handling
  pins.forEach((pin) => {
    pin.addEventListener("click", () => {
      // Clean previous active status
      pins.forEach((p) => p.classList.remove("active"));

      // Set new active pin
      pin.classList.add("active");

      const newText = pin.getAttribute("data-text");

      // Fade out slightly during move
      popup.style.opacity = "0";

      setTimeout(() => {
        popupText.textContent = newText;
        positionPopup(pin);
        popup.style.opacity = "1";
      }, 120);
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const quoteForm = document.getElementById("quoteForm");

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const submitBtn = quoteForm.querySelector(".btn-submit");
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Submitting...';
      submitBtn.style.opacity = "0.8";

      // Simulate form submission
      setTimeout(() => {
        alert("Thank you! Your quote request has been submitted successfully.");
        quoteForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.style.opacity = "1";
      }, 1500);
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const articleCards = document.querySelectorAll(
    ".recent-articles-section .article-card",
  );

  articleCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      const icon = card.querySelector(".btn-icon i");
      if (icon) {
        icon.style.transform = "translateX(2px)";
        icon.style.transition = "transform 0.2s ease";
      }
    });

    card.addEventListener("mouseleave", () => {
      const icon = card.querySelector(".btn-icon i");
      if (icon) {
        icon.style.transform = "translateX(0)";
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const downloadBtn = document.querySelector(".download-pdf-btn");

  downloadBtn.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    const pdfUrl = this.getAttribute("href");

    const link = document.createElement("a");
    link.href = pdfUrl;
    link.setAttribute("download", "Solar-Catalogue.pdf");

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".hero-slide");
  const prevBtn = document.getElementById("heroPrevBtn");
  const nextBtn = document.getElementById("heroNextBtn");

  let currentSlide = 0;
  const totalSlides = slides.length;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.add("active");
      } else {
        slide.classList.remove("active");
      }
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);
  }

  // Optional: Auto slide every 5 seconds
  setInterval(nextSlide, 5000);
});
document.addEventListener("DOMContentLoaded", () => {
  const openVideoBtn = document.getElementById("openVideoBtn");
  const videoModal = document.getElementById("videoModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const closeModalOverlay = document.getElementById("closeModalOverlay");
  const youtubeIframe = document.getElementById("youtubeIframe");

  // Replace with your preferred intro video URL
  const videoUrl = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";

  if (openVideoBtn && videoModal) {
    openVideoBtn.addEventListener("click", () => {
      youtubeIframe.setAttribute("src", videoUrl);
      videoModal.classList.add("active");
    });

    const closeModal = () => {
      videoModal.classList.remove("active");
      youtubeIframe.setAttribute("src", "");
    };

    closeModalBtn.addEventListener("click", closeModal);
    closeModalOverlay.addEventListener("click", closeModal);
  }
});
document.addEventListener("DOMContentLoaded", () => {
  // Left/Right Arrow Navigation Handlers
  const vPrevBtn = document.getElementById("vPrevBtn");
  const vNextBtn = document.getElementById("vNextBtn");

  if (vPrevBtn) {
    vPrevBtn.addEventListener("click", () => {
      console.log("Previous slide triggered");
    });
  }

  if (vNextBtn) {
    vNextBtn.addEventListener("click", () => {
      console.log("Next slide triggered");
    });
  }

  // Auto Play Fallback for Video
  const video = document.querySelector(".v-bg-video");
  if (video) {
    video.play().catch((error) => {
      console.log("Autoplay was prevented by browser:", error);
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  // Button Interactions
  const learnBtn = document.getElementById("learnBtn");
  const startBtn = document.getElementById("startBtn");
  const requestBtn = document.getElementById("requestBtn");

  if (learnBtn) {
    learnBtn.addEventListener("click", () => {
      alert("Learn More button clicked!");
    });
  }

  if (startBtn) {
    startBtn.addEventListener("click", () => {
      alert("Get Started button clicked!");
    });
  }

  if (requestBtn) {
    requestBtn.addEventListener("click", () => {
      alert("Request A Quote button clicked!");
    });
  }

  // Slider Arrows Event Handlers
  const prevSlide = document.getElementById("prevSlide");
  const nextSlide = document.getElementById("nextSlide");

  if (prevSlide) {
    prevSlide.addEventListener("click", () => {
      console.log("Previous slide button clicked");
    });
  }

  if (nextSlide) {
    nextSlide.addEventListener("click", () => {
      console.log("Next slide button clicked");
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  // Explore Button Handler
  const exploreBtn = document.getElementById("lpExploreBtn");
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      alert("Explore All Projects click hua hai!");
    });
  }

  // Active State Toggle on Card Click
  const cards = document.querySelectorAll(".lp-card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      // Remove green active class from all boxes
      document.querySelectorAll(".lp-content-box").forEach((box) => {
        box.classList.remove("lp-green-active");
      });

      // Add green active class to clicked card's box
      const contentBox = card.querySelector(".lp-content-box");
      if (contentBox) {
        contentBox.classList.add("lp-green-active");
      }
    });
  });
});
// Function to change Background Image Class dynamically
function changeBgClass(newBgClass) {
  const banner = document.getElementById("bannerSection");

  if (banner) {
    // 1. Existing bg-* classes ko remove karein
    banner.classList.remove("bg-1", "bg-2", "bg-3");

    // 2. Nayi background class add karein
    banner.classList.add(newBgClass);
  }

  // Active Button State Update (UI indicator)
  const buttons = document.querySelectorAll(".switch-btn");
  buttons.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.textContent.toLowerCase().replace(" ", "-") === newBgClass) {
      btn.classList.add("active");
    }
  });
}

// Scroll Down Button Action
document.addEventListener("DOMContentLoaded", () => {
  const scrollBtn = document.getElementById("scrollDownBtn");

  if (scrollBtn) {
    scrollBtn.addEventListener("click", () => {
      window.scrollTo({
        top: window.innerHeight - 100,
        behavior: "smooth",
      });
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  // Explore Features Button Click Event
  const exploreBtn = document.getElementById("exploreFeaturesBtn");
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      alert("Explore All Features clicked!");
    });
  }

  // Card Arrow Click Handler
  const cardArrows = document.querySelectorAll(".df-card-arrow");
  cardArrows.forEach((arrow, index) => {
    arrow.addEventListener("click", (e) => {
      e.stopPropagation();
      alert(`Card ${index + 1} clicked!`);
    });
  });

  // Slider Dots Toggle Interaction
  const dots = document.querySelectorAll(".df-slider-dots .dot");
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      dots.forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  // Explore Button Handler
  const exploreBtn = document.getElementById("exploreBtn");
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      alert("Explore All Projects click hua hai!");
    });
  }

  // Card Click Handler
  const cards = document.querySelectorAll(".project-card");
  cards.forEach((card, index) => {
    card.addEventListener("click", () => {
      const heading = card.querySelector(".card-heading").innerText;
      console.log(`Project ${index + 1} Selected:`, heading);
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  // Read More Buttons Click Event
  const readMoreButtons = document.querySelectorAll(".solmat-read-btn");

  readMoreButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const cardTitle = button
        .closest(".solmat-card")
        .querySelector(".solmat-card-title").innerText;
      alert(`Aapne "${cardTitle}" par click kiya hai!`);
    });
  });

  // Entire Card Click Handler
  const cards = document.querySelectorAll(".solmat-card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const title = card.querySelector(".solmat-card-title").innerText;
      console.log(`Card Clicked: ${title}`);
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const quoteForm = document.getElementById("quoteForm");

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Form validation & feedback
      alert(
        "Aapka request safaltapoorvak submit ho gaya hai! Hum jald hi aapse contact karenge.",
      );

      // Reset form fields
      quoteForm.reset();
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".pft-tab");
  const cards = document.querySelectorAll(".pft-card");

  // Tab Filtering Logic
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      // Active class handling
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const filterValue = tab.getAttribute("data-filter");

      cards.forEach((card) => {
        const categories = card.getAttribute("data-category");

        if (filterValue === "all" || categories.includes(filterValue)) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".int-tab-btn");

  // Category change logic (Tabs functionality)
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Active class handling
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.getAttribute("data-category");
      console.log(`Selected Program: ${selectedCategory}`);

      // Cards me title update karne ka logic (Dynamic feeling ke liye)
      const cardTitles = document.querySelectorAll(".int-card-title");
      let titleText = "Python Internship";

      if (selectedCategory === "web") {
        titleText = "Web Dev Internship";
      } else if (selectedCategory === "combo") {
        titleText = "Combo Internship";
      }

      cardTitles.forEach((title) => {
        title.innerText = titleText;
      });
    });
  });

  // Apply Now Click Handler
  const applyButtons = document.querySelectorAll(".int-apply-btn");
  applyButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".int-card");
      const badge = card.querySelector(".int-badge").innerText;
      alert(`Aapne ${badge} level internship apply ki hai!`);
    });
  });
});

const modal = document.getElementById("videoModal");
const btn = document.getElementById("openVideoBtn");
const closeBtn = document.querySelector(".close-video");
const video = document.getElementById("introVideo");

btn.onclick = function () {
  modal.style.display = "flex";
  video.play();
};

closeBtn.onclick = function () {
  modal.style.display = "none";
  video.pause();
  video.currentTime = 0;
};

window.onclick = function (e) {
  if (e.target == modal) {
    modal.style.display = "none";
    video.pause();
    video.currentTime = 0;
  }
};
