/* =========================================================
   Sahil with Kamini — Easy Configuration
   Update your wedding date and personal photos below!
   ========================================================= */
const WEDDING_CONFIG = {
  // Wedding ceremony date/time (IST +05:30)
  weddingDate: "2027-01-29T09:30:00+05:30",

  // Background wedding song (place your MP3 inside d:/marrige/music/)
  // Example: musicUrl: "music/song.mp3"
  musicUrl: "music/wedding-melody.mp3",
  musicVolume: 0.5,

  // Replace "" with your image path after placing files in d:/marrige/images/
  // Example: groom: "images/groom.jpg"
  photos: {
    groom: "images/groom.jpg",
    bride: "images/bride.jpg",
    countdown: "images/countdown.jpg",
    gallery: [
      {
        src: "images/gallery_image1.jpg",
        caption: "Lost in each other's eyes",
        position: "center 22%",
      },
      {
        src: "images/gallery_image2.jpg",
        caption: "Quiet smiles together",
        position: "34% 25%",
      },
      {
        src: "images/gallery_image3.jpg",
        caption: "Hand in hand, forever",
        position: "center 3%",
      },
      {
        src: "images/gallery_image4.jpg",
        caption: "Side by side for life",
        position: "center 26%",
      },
    ],
  },
};

(function () {
  /* ---------------------------------------------------------
     1. Splash Cover Open / Reopen
  --------------------------------------------------------- */
  const splash = document.getElementById("splash-overlay");
  const openBtn = document.getElementById("open-invitation-btn");
  const reopenBtn = document.getElementById("reopen-cover-btn");
  const mainContent = document.getElementById("main-content");
  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");

  let isMusicConfigured = false;
  let wasPlayingBeforeHide = false;

  if (WEDDING_CONFIG.musicUrl && bgMusic && musicToggle) {
    bgMusic.src = WEDDING_CONFIG.musicUrl;
    bgMusic.volume = Math.min(1, Math.max(0, WEDDING_CONFIG.musicVolume ?? 0.45));
    musicToggle.hidden = false;
    isMusicConfigured = true;
  }

  function setMusicUI(playing) {
    if (!musicToggle) return;
    musicToggle.classList.toggle("is-playing", playing);
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicToggle.setAttribute(
      "aria-label",
      playing ? "Pause background music" : "Play background music"
    );
    const icon = musicToggle.querySelector("i");
    if (icon) {
      icon.className = playing ? "fa-solid fa-music" : "fa-solid fa-volume-xmark";
    }
  }

  function playMusic() {
    if (!isMusicConfigured) return;
    bgMusic
      .play()
      .then(() => setMusicUI(true))
      .catch(() => setMusicUI(false));
  }

  function pauseMusic() {
    if (!isMusicConfigured) return;
    bgMusic.pause();
    setMusicUI(false);
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", () => {
      if (bgMusic.paused) {
        playMusic();
      } else {
        pauseMusic();
      }
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (!isMusicConfigured) return;
    if (document.hidden) {
      wasPlayingBeforeHide = !bgMusic.paused;
      if (wasPlayingBeforeHide) bgMusic.pause();
    } else if (wasPlayingBeforeHide) {
      playMusic();
    }
  });

  function openInvitation() {
    splash.classList.add("is-hidden");
    document.body.classList.remove("locked");
    mainContent.setAttribute("aria-hidden", "false");
    reopenBtn.classList.add("is-visible");
    playMusic();
  }

  function showCover() {
    splash.classList.remove("is-hidden");
    document.body.classList.add("locked");
    mainContent.setAttribute("aria-hidden", "true");
    reopenBtn.classList.remove("is-visible");
  }

  openBtn.addEventListener("click", openInvitation);
  reopenBtn.addEventListener("click", showCover);

  /* ---------------------------------------------------------
     2. Hydrate Optional Personal Photos (no 404 console errors)
  --------------------------------------------------------- */
  function hydrateSingleSlot(slotName, imagePath, altText) {
    if (!imagePath) return;
    const container = document.querySelector(`[data-photo-slot="${slotName}"]`);
    if (!container) return;
    const img = document.createElement("img");
    img.src = imagePath;
    img.alt = altText;
    container.innerHTML = "";
    container.appendChild(img);
  }

  hydrateSingleSlot("groom", WEDDING_CONFIG.photos.groom, "Sahil — The Groom");
  hydrateSingleSlot("bride", WEDDING_CONFIG.photos.bride, "Kamini — The Bride");
  hydrateSingleSlot(
    "countdown",
    WEDDING_CONFIG.photos.countdown,
    "Sahil and Kamini"
  );

  WEDDING_CONFIG.photos.gallery.forEach((item, index) => {
    if (!item.src) return;
    const slot = document.querySelector(`[data-gallery-slot="${index}"]`);
    if (!slot) return;
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.caption || `Wedding photo ${index + 1}`;
    if (item.position) {
      img.style.objectPosition = item.position;
    }
    slot.innerHTML = "";
    slot.appendChild(img);
  });

  /* ---------------------------------------------------------
     3. Live Countdown Timer
  --------------------------------------------------------- */
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const messageEl = document.getElementById("countdown-message");
  const targetTime = new Date(WEDDING_CONFIG.weddingDate).getTime();

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function updateCountdown() {
    const diff = targetTime - Date.now();

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      messageEl.textContent = "We are happily married! Thank you for celebrating with us.";
      messageEl.hidden = false;
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------------------------------------------------------
     4. Scroll Reveal Animations
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-revealed"));
  }

  /* ---------------------------------------------------------
     5. Gallery Lightbox Modal (with Prev/Next + Keyboard)
  --------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const galleryButtons = document.querySelectorAll(".gallery-item");

  const configuredGallery = WEDDING_CONFIG.photos.gallery.filter((g) => Boolean(g.src));
  let currentIndex = 0;

  function showLightboxItem(index) {
    if (!configuredGallery.length) return;
    currentIndex = (index + configuredGallery.length) % configuredGallery.length;
    const item = configuredGallery[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || "Wedding photo";
    lightboxCaption.textContent = item.caption || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  galleryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-gallery-index"));
      const item = WEDDING_CONFIG.photos.gallery[idx];
      if (!item || !item.src) {
        lightboxImg.removeAttribute("src");
        lightboxImg.alt = "";
        lightboxCaption.textContent =
          `Add "${item ? item.caption : "your photo"}" in d:\\marrige\\images\\ and set its path in script.js to preview it here.`;
        lightboxPrev.style.display = "none";
        lightboxNext.style.display = "none";
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        return;
      }
      lightboxPrev.style.display = configuredGallery.length > 1 ? "flex" : "none";
      lightboxNext.style.display = configuredGallery.length > 1 ? "flex" : "none";
      const pos = configuredGallery.indexOf(item);
      showLightboxItem(pos >= 0 ? pos : 0);
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => showLightboxItem(currentIndex - 1));
  lightboxNext.addEventListener("click", () => showLightboxItem(currentIndex + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && configuredGallery.length > 1) {
      showLightboxItem(currentIndex - 1);
    }
    if (e.key === "ArrowRight" && configuredGallery.length > 1) {
      showLightboxItem(currentIndex + 1);
    }
  });
})();
