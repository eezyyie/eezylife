function updateClockAndGreeting() {
  const now = new Date();
  const hour = now.getHours();

  let greeting = "Welcome to EEZYLIFE!";
  if (hour >= 5 && hour < 12) {
    greeting = "Good morning! Fresh start today.";
  } else if (hour >= 12 && hour < 18) {
    greeting = "Good afternoon! Keep going steady.";
  } else {
    greeting = "Good evening! Get cozy.";
  }

  const greetingEl = document.getElementById("greeting-text");
  const clockEl = document.getElementById("live-clock");

  if (greetingEl) {
    greetingEl.textContent = greeting;
  }
  if (clockEl) {
    clockEl.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }
}
function spawnPinkSplash(x, y) {
  const shapes = ["♥", "★", "✦", "✿", "❀", "♡", "•"];
  const colors = ["#ff6fa5", "#e86b99", "#c94779", "#ff9ec4", "#ff4d94", "#f78fb3"];
  const particleCount = 10;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("span");
    particle.className = "pink-splash";
    particle.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    particle.style.left = x + "px";
    particle.style.top = y + "px";
    particle.style.color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.fontSize = (12 + Math.random() * 12) + "px";

    const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
    const distance = 35 + Math.random() * 55;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 12;
    const rot = (Math.random() - 0.5) * 160;

    particle.style.setProperty("--dx", dx.toFixed(1) + "px");
    particle.style.setProperty("--dy", dy.toFixed(1) + "px");
    particle.style.setProperty("--rot", rot.toFixed(0) + "deg");

    document.body.appendChild(particle);

    setTimeout(function () {
      particle.remove();
    }, 860);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  updateClockAndGreeting();
  setInterval(updateClockAndGreeting, 1000);

  const moodBtn = document.getElementById("mood-btn");
  const cozyNote = document.getElementById("cozy-note");

  if (moodBtn && cozyNote) {
    moodBtn.addEventListener("click", function () {
      const isHidden = cozyNote.hasAttribute("hidden");
      if (isHidden) {
        cozyNote.removeAttribute("hidden");
        moodBtn.textContent = "Hide Note";
      } else {
        cozyNote.setAttribute("hidden", "");
        moodBtn.textContent = "Tap for Cozy Note";
      }
    });
  }

  document.addEventListener("click", function (event) {
    spawnPinkSplash(event.clientX, event.clientY);
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const slidersData = {
    yb: {
      label: "Yayasan Bujang",
      slides: [
        {
          src: "images/yb-1.jpg",
          alt: "Yayasan Bujang early internship moment 1",
          caption: "Yayasan Bujang — Early Days Random Photo (1/2)",
          desc: "Early Days — Random Photo 1"
        },
        {
          src: "images/yb-2.jpg",
          alt: "Yayasan Bujang early internship moment 2",
          caption: "Yayasan Bujang — Early Days Random Photo (2/2)",
          desc: "Early Days — Random Photo 2"
        },
        {
          src: "images/yb-3.jpg",
          alt: "Maulidur Rasul celebration as emcee - photo 1",
          caption: "Maulidur Rasul Celebration — Emcee (1/2)",
          desc: "Maulidur Rasul Emcee — Photo 1"
        },
        {
          src: "images/yb-4.jpg",
          alt: "Maulidur Rasul celebration as emcee - photo 2",
          caption: "Maulidur Rasul Celebration — Emcee (2/2)",
          desc: "Maulidur Rasul Emcee — Photo 2"
        },
        {
          src: "images/yb-5.jpg",
          alt: "Aid distribution to recipients - photo 1",
          caption: "Aid Distribution to Recipients (1/2)",
          desc: "Aid Distribution — Photo 1"
        },
        {
          src: "images/yb-6.jpg",
          alt: "Aid distribution to recipients - photo 2",
          caption: "Aid Distribution to Recipients (2/2)",
          desc: "Aid Distribution — Photo 2"
        }
      ]
    },
    lm: {
      label: "Lazy Monday JB",
      slides: [
        {
          src: "images/lm-1.jpg",
          alt: "Lazy Monday Johor Bahru part-time service crew - photo 1",
          caption: "Lazy Monday Johor Bahru — Service Crew (1/6)",
          desc: "Part-Time Service Crew — Photo 1"
        },
        {
          src: "images/lm-2.jpg",
          alt: "Lazy Monday Johor Bahru part-time service crew - photo 2",
          caption: "Lazy Monday Johor Bahru — Service Crew (2/6)",
          desc: "Part-Time Service Crew — Photo 2"
        },
        {
          src: "images/lm-3.jpg",
          alt: "Lazy Monday Johor Bahru part-time service crew - photo 3",
          caption: "Lazy Monday Johor Bahru — Service Crew (3/6)",
          desc: "Part-Time Service Crew — Photo 3"
        },
        {
          src: "images/lm-4.jpg",
          alt: "Lazy Monday Johor Bahru part-time service crew - photo 4",
          caption: "Lazy Monday Johor Bahru — Service Crew (4/6)",
          desc: "Part-Time Service Crew — Photo 4"
        },
        {
          src: "images/lm-5.jpg",
          alt: "Lazy Monday Johor Bahru part-time service crew - photo 5",
          caption: "Lazy Monday Johor Bahru — Service Crew (5/6)",
          desc: "Part-Time Service Crew — Photo 5"
        },
        {
          src: "images/lm-6.jpg",
          alt: "Lazy Monday Johor Bahru part-time service crew - photo 6",
          caption: "Lazy Monday Johor Bahru — Service Crew (6/6)",
          desc: "Part-Time Service Crew — Photo 6"
        }
      ]
    },
    parlimen: {
      label: "Parlimen Mahasiswa",
      slides: [
        {
          src: "images/parlimen-1.jpg",
          alt: "Parlimen Mahasiswa Setiausaha Pentadbiran photo 1",
          caption: "Parlimen Mahasiswa — Setiausaha Pentadbiran (1/3)",
          desc: "Setiausaha Pentadbiran — Photo 1"
        },
        {
          src: "images/parlimen-2.jpg",
          alt: "Parlimen Mahasiswa Setiausaha Pentadbiran photo 2",
          caption: "Parlimen Mahasiswa — Setiausaha Pentadbiran (2/3)",
          desc: "Setiausaha Pentadbiran — Photo 2"
        },
        {
          src: "images/parlimen-3.jpg",
          alt: "Parlimen Mahasiswa Setiausaha Pentadbiran photo 3",
          caption: "Parlimen Mahasiswa — Setiausaha Pentadbiran (3/3)",
          desc: "Setiausaha Pentadbiran — Photo 3"
        }
      ]
    },
    jpjpp: {
      label: "JPJPP",
      slides: [
        {
          src: "images/jpjpp-1.jpg",
          alt: "JPJPP Ketua Keselamatan photo 1",
          caption: "JPJPP — Ketua Keselamatan (1/3)",
          desc: "Ketua Keselamatan — Photo 1"
        },
        {
          src: "images/jpjpp-2.jpg",
          alt: "JPJPP Ketua Keselamatan photo 2",
          caption: "JPJPP — Ketua Keselamatan (2/3)",
          desc: "Ketua Keselamatan — Photo 2"
        },
        {
          src: "images/jpjpp-3.jpg",
          alt: "JPJPP Ketua Keselamatan photo 3",
          caption: "JPJPP — Ketua Keselamatan (3/3)",
          desc: "Ketua Keselamatan — Photo 3"
        }
      ]
    },
    rakanmuda: {
      label: "Sekreteriat Rakan Muda",
      slides: [
        {
          src: "images/rakanmuda-1.jpg",
          alt: "Sekreteriat Rakan Muda Protokol and Emcee photo 1",
          caption: "Sekreteriat Rakan Muda — Protokol & 2x Emcee (1/3)",
          desc: "Protokol & Emcee — Photo 1"
        },
        {
          src: "images/rakanmuda-2.jpg",
          alt: "Sekreteriat Rakan Muda Protokol and Emcee photo 2",
          caption: "Sekreteriat Rakan Muda — Protokol & 2x Emcee (2/3)",
          desc: "Protokol & Emcee — Photo 2"
        },
        {
          src: "images/rakanmuda-3.jpg",
          alt: "Sekreteriat Rakan Muda Protokol and Emcee photo 3",
          caption: "Sekreteriat Rakan Muda — Protokol & 2x Emcee (3/3)",
          desc: "Protokol & Emcee — Photo 3"
        }
      ]
    },
    classmate: {
      label: "Classmate Program",
      slides: [
        {
          src: "images/classmate-1.jpg",
          alt: "Program bersama rakan sekelas photo 1",
          caption: "Program Bersama Rakan Sekelas — Moment (1/4)",
          desc: "Program Bersama Rakan Sekelas — Photo 1"
        },
        {
          src: "images/classmate-2.jpg",
          alt: "Program bersama rakan sekelas photo 2",
          caption: "Program Bersama Rakan Sekelas — Moment (2/4)",
          desc: "Program Bersama Rakan Sekelas — Photo 2"
        },
        {
          src: "images/classmate-3.jpg",
          alt: "Program bersama rakan sekelas photo 3",
          caption: "Program Bersama Rakan Sekelas — Moment (3/4)",
          desc: "Program Bersama Rakan Sekelas — Photo 3"
        },
        {
          src: "images/classmate-4.jpg",
          alt: "Program bersama rakan sekelas photo 4",
          caption: "Program Bersama Rakan Sekelas — Moment (4/4)",
          desc: "Program Bersama Rakan Sekelas — Photo 4"
        }
      ]
    }
  };

  document.querySelectorAll(".photo-slider-box").forEach((box) => {
    const key = box.getAttribute("data-slider");
    const config = slidersData[key];
    if (!config) return;

    let currentIndex = 0;
    const total = config.slides.length;

    const stage = box.querySelector(".slider-stage");
    const img = box.querySelector(".slider-img");
    const fallback = box.querySelector(".slider-fallback");
    const counter = box.querySelector(".slider-counter");
    const caption = box.querySelector(".slider-caption");
    const prevBtn = box.querySelector(".prev-btn");
    const nextBtn = box.querySelector(".next-btn");
    const dots = Array.from(box.querySelectorAll(".slider-dot"));

    function renderSlide(index) {
      currentIndex = (index + total) % total;
      const slide = config.slides[currentIndex];

      counter.textContent = `${currentIndex + 1} / ${total}`;
      caption.textContent = slide.caption;

      dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentIndex);
      });

      if (fallback) {
        fallback.innerHTML = `
          <span class="fallback-title">${config.icon} ${config.label} (${currentIndex + 1}/${total})</span>
          <small class="fallback-desc">${slide.desc}</small>
          <small>Save as <code>${slide.src}</code></small>
        `;
      }

      if (img) {
        img.style.display = "block";
        if (fallback) fallback.style.display = "none";
        img.alt = slide.alt;
        img.src = slide.src;
      }
    }

    prevBtn?.addEventListener("click", () => renderSlide(currentIndex - 1));
    nextBtn?.addEventListener("click", () => renderSlide(currentIndex + 1));
    stage?.addEventListener("click", (e) => {
      if (e.target.closest(".slider-counter")) return;
      renderSlide(currentIndex + 1);
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.getAttribute("data-index"));
        if (!Number.isNaN(idx)) renderSlide(idx);
      });
    });

    renderSlide(0);
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const slidersData = {
    uni: {
      label: "University",
      slides: [
        {
          src: "images/uni-1.jpg",
          alt: "University moment photo 1",
          caption: "University — Photo (1/3)",
          desc: "University Memory — Photo 1"
        },
        {
          src: "images/uni-2.jpg",
          alt: "University moment photo 2",
          caption: "University — Photo (2/3)",
          desc: "University Memory — Photo 2"
        },
        {
          src: "images/uni-3.jpg",
          alt: "University moment photo 3",
          caption: "University — Photo (3/3)",
          desc: "University Memory — Photo 3"
        }
      ]
    },
    spm: {
      label: "SPM Days",
      slides: [
        {
          src: "images/spm-1.jpg",
          alt: "SPM school moment photo 1",
          caption: "SPM — Photo (1/3)",
          desc: "SPM Memory — Photo 1"
        },
        {
          src: "images/spm-2.jpg",
          alt: "SPM school moment photo 2",
          caption: "SPM — Photo (2/3)",
          desc: "SPM Memory — Photo 2"
        },
        {
          src: "images/spm-3.jpg",
          alt: "SPM school moment photo 3",
          caption: "SPM — Photo (3/3)",
          desc: "SPM Memory — Photo 3"
        }
      ]
    }
  };

  document.querySelectorAll(".photo-slider-box").forEach((box) => {
    const key = box.getAttribute("data-slider");
    const config = slidersData[key];
    if (!config) return;

    let currentIndex = 0;
    const total = config.slides.length;

    const stage = box.querySelector(".slider-stage");
    const img = box.querySelector(".slider-img");
    const fallback = box.querySelector(".slider-fallback");
    const counter = box.querySelector(".slider-counter");
    const caption = box.querySelector(".slider-caption");
    const prevBtn = box.querySelector(".prev-btn");
    const nextBtn = box.querySelector(".next-btn");
    const dots = Array.from(box.querySelectorAll(".slider-dot"));

    function renderSlide(index) {
      currentIndex = (index + total) % total;
      const slide = config.slides[currentIndex];

      counter.textContent = `${currentIndex + 1} / ${total}`;
      caption.textContent = slide.caption;

      dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentIndex);
      });

      if (fallback) {
        fallback.innerHTML = `
          <span class="fallback-title">${config.icon} ${config.label} (${currentIndex + 1}/${total})</span>
          <small class="fallback-desc">${slide.desc}</small>
          <small>Save as <code>${slide.src}</code></small>
        `;
      }

      if (img) {
        img.style.display = "block";
        if (fallback) fallback.style.display = "none";
        img.alt = slide.alt;
        img.src = slide.src;
      }
    }

    prevBtn?.addEventListener("click", () => renderSlide(currentIndex - 1));
    nextBtn?.addEventListener("click", () => renderSlide(currentIndex + 1));
    stage?.addEventListener("click", (e) => {
      if (e.target.closest(".slider-counter")) return;
      renderSlide(currentIndex + 1);
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.getAttribute("data-index"));
        if (!Number.isNaN(idx)) renderSlide(idx);
      });
    });

    renderSlide(0);
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const slidersData = {
    genting: {
      label: "Genting Highlands",
      slides: [
        {
          src: "images/genting-1.jpg",
          alt: "Genting Highlands trip with friends photo 1",
          caption: "Genting Highlands — Photo (1/4)",
          desc: "Genting Trip With Friends — Photo 1"
        },
        {
          src: "images/genting-2.jpg",
          alt: "Genting Highlands trip with friends photo 2",
          caption: "Genting Highlands — Photo (2/4)",
          desc: "Genting Trip With Friends — Photo 2"
        },
        {
          src: "images/genting-3.jpg",
          alt: "Genting Highlands trip with friends photo 3",
          caption: "Genting Highlands — Photo (3/4)",
          desc: "Genting Trip With Friends — Photo 3"
        },
        {
          src: "images/genting-4.jpg",
          alt: "Genting Highlands trip with friends photo 4",
          caption: "Genting Highlands — Photo (4/4)",
          desc: "Genting Trip With Friends — Photo 4"
        }
      ]
    },
    campusFriends: {
      label: "Campus Friends",
      slides: [
        {
          src: "images/campus-friends-1.jpg",
          alt: "Campus friends moment photo 1",
          caption: "Campus Friends — Photo (1/4)",
          desc: "With Friends at Campus — Photo 1"
        },
        {
          src: "images/campus-friends-2.jpg",
          alt: "Campus friends moment photo 2",
          caption: "Campus Friends — Photo (2/4)",
          desc: "With Friends at Campus — Photo 2"
        },
        {
          src: "images/campus-friends-3.jpg",
          alt: "Campus friends moment photo 3",
          caption: "Campus Friends — Photo (3/4)",
          desc: "With Friends at Campus — Photo 3"
        },
        {
          src: "images/campus-friends-4.jpg",
          alt: "Campus friends moment photo 4",
          caption: "Campus Friends — Photo (4/4)",
          desc: "With Friends at Campus — Photo 4"
        }
      ]
    },
    randomPhotos: {
      label: "Random Photos",
      slides: [
        {
          src: "images/random-friends-1.jpg",
          alt: "Random photo with friends 1",
          caption: "Random Photos — Photo (1/4)",
          desc: "Random Moment — Photo 1"
        },
        {
          src: "images/random-friends-2.jpg",
          alt: "Random photo with friends 2",
          caption: "Random Photos — Photo (2/4)",
          desc: "Random Moment — Photo 2"
        },
        {
          src: "images/random-friends-3.jpg",
          alt: "Random photo with friends 3",
          caption: "Random Photos — Photo (3/4)",
          desc: "Random Moment — Photo 3"
        },
        {
          src: "images/random-friends-4.jpg",
          alt: "Random photo with friends 4",
          caption: "Random Photos — Photo (4/4)",
          desc: "Random Moment — Photo 4"
        }
      ]
    }
  };

  document.querySelectorAll(".photo-slider-box").forEach((box) => {
    const key = box.getAttribute("data-slider");
    const config = slidersData[key];
    if (!config) return;

    let currentIndex = 0;
    const total = config.slides.length;

    const stage = box.querySelector(".slider-stage");
    const img = box.querySelector(".slider-img");
    const fallback = box.querySelector(".slider-fallback");
    const counter = box.querySelector(".slider-counter");
    const caption = box.querySelector(".slider-caption");
    const prevBtn = box.querySelector(".prev-btn");
    const nextBtn = box.querySelector(".next-btn");
    const dots = Array.from(box.querySelectorAll(".slider-dot"));

    function renderSlide(index) {
      currentIndex = (index + total) % total;
      const slide = config.slides[currentIndex];

      counter.textContent = `${currentIndex + 1} / ${total}`;
      caption.textContent = slide.caption;

      dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentIndex);
      });

      if (fallback) {
        fallback.innerHTML = `
          <span class="fallback-title">${config.icon} ${config.label} (${currentIndex + 1}/${total})</span>
          <small class="fallback-desc">${slide.desc}</small>
          <small>Save as <code>${slide.src}</code></small>
        `;
      }

      if (img) {
        img.style.display = "block";
        if (fallback) fallback.style.display = "none";
        img.alt = slide.alt;
        img.src = slide.src;
      }
    }

    prevBtn?.addEventListener("click", () => renderSlide(currentIndex - 1));
    nextBtn?.addEventListener("click", () => renderSlide(currentIndex + 1));
    stage?.addEventListener("click", (e) => {
      if (e.target.closest(".slider-counter")) return;
      renderSlide(currentIndex + 1);
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.getAttribute("data-index"));
        if (!Number.isNaN(idx)) renderSlide(idx);
      });
    });

    renderSlide(0);
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const tiles = Array.from(document.querySelectorAll(".gallery-tile"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

      tiles.forEach((tile) => {
        const category = tile.getAttribute("data-category");
        const show = selected === "all" || category === selected;
        tile.style.display = show ? "" : "none";
      });
    });
  });

  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "Gallery photo";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lightboxImg) lightboxImg.src = "";
  }

  tiles.forEach((tile) => {
    const img = tile.querySelector("img");
    img?.addEventListener("click", () => {
      if (!img.complete || img.naturalWidth === 0 || img.style.display === "none") return;
      openLightbox(img.src, img.alt);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
});