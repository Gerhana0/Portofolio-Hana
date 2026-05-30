// ===== CUSTOM CURSOR =====
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursorRing");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;

document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + "px";
  cursor.style.top = my + "px";
});

(function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + "px";
  ring.style.top = ry + "px";
  requestAnimationFrame(animRing);
})();

document
  .querySelectorAll("a, button, .skill-pill, .project-card, .contact-link")
  .forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("active");
      ring.classList.add("active");
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("active");
      ring.classList.remove("active");
    });
  });

// ===== NAVBAR SCROLL + PROGRESS BAR =====
const navbar = document.getElementById("navbar");
const progressBar = document.getElementById("progressBar");
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  const scrolled = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrolled / max) * 100 + "%";
  navbar.classList.toggle("scrolled", scrolled > 50);
  backTop.classList.toggle("show", scrolled > 300);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll("section[id]");
const navAs = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navAs.forEach((a) =>
          a.classList.toggle(
            "active",
            a.getAttribute("href") === "#" + e.target.id,
          ),
        );
      }
    });
  },
  { threshold: 0.4 },
);

sections.forEach((s) => sectionObserver.observe(s));

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);

reveals.forEach((el) => revealObserver.observe(el));

// ===== BACK TO TOP =====
backTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);

// ===== STAR RATING =====
let rating = 0;
const starBtns = document.querySelectorAll(".star-btn");

starBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    rating = +btn.dataset.val;
    starBtns.forEach((b, i) => b.classList.toggle("lit", i < rating));
    document.getElementById("starValidation").style.display = "none";
  });
  btn.addEventListener("mouseenter", () => {
    const val = +btn.dataset.val;
    starBtns.forEach((b, i) => b.classList.toggle("lit", i < val));
  });
});

document.getElementById("starRow").addEventListener("mouseleave", () => {
  starBtns.forEach((b, i) => b.classList.toggle("lit", i < rating));
});

// ===== EXIT OVERLAY =====
const overlay = document.getElementById("exitOverlay");
let exitShown = false;
let leaveTimeout;

function showExit() {
  if (!exitShown) {
    exitShown = true;
    overlay.classList.add("active");
    // Sembunyikan custom cursor saat modal terbuka
    cursor.style.opacity = "0";
    ring.style.opacity = "0";
  }
}

function hideExit() {
  overlay.classList.remove("active");
  // Tampilkan kembali custom cursor
  cursor.style.opacity = "1";
  ring.style.opacity = "0.5";
}

// Trigger when mouse leaves viewport (upward)
document.addEventListener("mouseleave", (e) => {
  if (e.clientY <= 0) {
    leaveTimeout = setTimeout(showExit, 300);
  }
});
document.addEventListener("mouseenter", () => clearTimeout(leaveTimeout));

// Trigger on tab/window close
window.addEventListener("beforeunload", (e) => {
  if (!exitShown) {
    showExit();
    e.preventDefault();
    e.returnValue = "";
    return "";
  }
});

// ===== SUBMIT FEEDBACK =====
document.getElementById("submitFeedback").addEventListener("click", () => {
  let valid = true;

  if (!rating) {
    document.getElementById("starValidation").style.display = "block";
    valid = false;
  }

  const txt = document.getElementById("feedbackText").value.trim();
  if (!txt) {
    document.getElementById("feedbackValidation").style.display = "block";
    valid = false;
  }

  if (!valid) return;

  // Save to localStorage
  const entries = JSON.parse(localStorage.getItem("hana_feedback") || "[]");
  entries.push({
    rating,
    section: document.getElementById("feedbackSection").value,
    message: txt,
    date: new Date().toISOString(),
  });
  localStorage.setItem("hana_feedback", JSON.stringify(entries));

  // Show thank-you screen
  document.getElementById("modalForm").style.display = "none";
  document.getElementById("modalThanks").style.display = "block";
});

// ===== SKIP FEEDBACK =====
document.getElementById("skipFeedback").addEventListener("click", () => {
  hideExit();
  showToast("Sampai jumpa lagi! 👋");
});

// ===== CLOSE THANK YOU =====
document.getElementById("closeThanks").addEventListener("click", () => {
  hideExit();
  showToast("Terima kasih atas feedback-mu! 🌸");
});

// ===== TOAST HELPER =====
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}
