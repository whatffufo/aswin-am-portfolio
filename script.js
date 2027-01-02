/* =========================================================
   ASWIN AM — PORTFOLIO INTERACTIVITY
   ========================================================= */

const CONTACT_EMAIL = "aswinam.digitalpro@gmail.com";
const WHATSAPP_NUMBER = "918590456494";

const projects = [
  {
    id: "outfit-streets",
    index: "01",
    name: "Outfit Streets",
    industry: "FASHION & E-COMMERCE",
    theme: "theme-lime",
    categories: ["web", "ads", "social"],
    summary: "Complete digital launch spanning a Shopify online store with integrated payments, ongoing social media management, and product & sales ad campaigns.",
    deliverables: [
      "Shopify e-commerce store setup with payment gateway integration",
      "Social media content planning and channel management",
      "Product and sales-focused Meta Ads campaigns"
    ],
    tags: ["Shopify", "Meta Ads", "Social Media"]
  },
  {
    id: "nilambur-farms",
    index: "02",
    name: "Nilambur Farms",
    industry: "AGRI & E-COMMERCE",
    theme: "theme-emerald",
    categories: ["web", "social"],
    summary: "Built a payment-ready e-commerce storefront alongside multi-lingual social media management tailored across four languages.",
    deliverables: [
      "E-commerce website setup with online payment integration",
      "Social media management across four languages",
      "Consistent brand messaging for diverse regional audiences"
    ],
    tags: ["E-commerce", "4 Languages", "Social Media"]
  },
  {
    id: "evoque",
    index: "03",
    name: "Evoque Productions & School of Creativity",
    industry: "PRODUCTION & EDUCATION",
    theme: "theme-indigo",
    categories: ["ads", "social", "design"],
    summary: "Full-funnel social media management, lead-generation Meta Ads, and creative artwork supporting both production services and academy admissions.",
    deliverables: [
      "Meta Ads campaigns focused on reach, enquiries, and leads",
      "End-to-end social media content handling",
      "Promotional creatives, ad artwork, and brand assets"
    ],
    tags: ["Meta Ads", "Lead Gen", "Ad Creatives"]
  },
  {
    id: "vessora",
    index: "04",
    name: "Vessora",
    industry: "LUXURY RETAIL & WEB",
    theme: "theme-violet",
    categories: ["web", "design"],
    summary: "Designed and built a premium Shopify website with clean visual hierarchy and modern storefront customisation.",
    deliverables: [
      "Premium Shopify storefront design and customisation",
      "Responsive layout tailored for mobile shoppers",
      "Cohesive visual styling aligned with brand positioning"
    ],
    tags: ["Shopify", "Premium UI", "E-commerce"]
  },
  {
    id: "aami-wedding",
    index: "05",
    name: "AAMI Wedding Centre",
    industry: "WEDDING & RETAIL",
    theme: "theme-rose",
    categories: ["ads"],
    summary: "Performance-driven Meta Ads campaigns structured to capture qualified enquiries and generate consistent leads.",
    deliverables: [
      "Meta Ads campaign planning and optimisation",
      "Targeted lead-generation funnels and audience targeting",
      "Performance tracking focused on enquiry growth"
    ],
    tags: ["Meta Ads", "Lead Generation", "Performance"]
  },
  {
    id: "harvest-caterers",
    index: "06",
    name: "Harvest Caterers",
    industry: "FOOD & HOSPITALITY",
    theme: "theme-amber",
    categories: ["ads", "social"],
    summary: "End-to-end social media management paired with Meta Ads campaigns to build local visibility, engagement, and event bookings.",
    deliverables: [
      "End-to-end social media management",
      "Meta Ads campaigns for reach and enquiries",
      "Audience-focused promotional content strategy"
    ],
    tags: ["Meta Ads", "Social Media", "Hospitality"]
  },
  {
    id: "jamboree-events",
    index: "07",
    name: "Jamboree Events",
    industry: "EVENTS & ENTERTAINMENT",
    theme: "theme-cyan",
    categories: ["ads", "social"],
    summary: "Managed social media presence and targeted Meta Ads campaigns designed to amplify event reach and audience engagement.",
    deliverables: [
      "End-to-end social media management",
      "Meta Ads campaign planning and optimisation",
      "Engagement and reach-focused campaign delivery"
    ],
    tags: ["Meta Ads", "Social Media", "Events"]
  },
  {
    id: "set-app",
    index: "08",
    name: "SET App",
    industry: "DIGITAL PRODUCT & APP",
    theme: "theme-indigo",
    categories: ["ads", "social"],
    summary: "End-to-end social media execution and Meta advertising to build brand awareness and user engagement.",
    deliverables: [
      "Meta Ads campaigns aimed at reach and engagement",
      "End-to-end social media management",
      "Ongoing campaign coordination and optimisation"
    ],
    tags: ["Meta Ads", "Social Media", "App Marketing"]
  },
  {
    id: "shans-designs",
    index: "09",
    name: "Shans Designs",
    industry: "FASHION & CREATIVE",
    theme: "theme-rose",
    categories: ["social", "design"],
    summary: "Dedicated Instagram management combined with promotional creatives designed to keep the brand feed sharp and engaging.",
    deliverables: [
      "Instagram account management and publishing",
      "Promotional social posts and ad creatives",
      "Consistent visual identity across posts"
    ],
    tags: ["Instagram", "Promotional Creatives", "Design"]
  },
  {
    id: "docu-vault",
    index: "10",
    name: "Docu Vault",
    industry: "SERVICES & CONTENT",
    theme: "theme-cyan",
    categories: ["social"],
    summary: "Scripted engaging video content and managed social media channels to communicate value clearly and consistently.",
    deliverables: [
      "Video scripting for social media storytelling",
      "Social media channel management",
      "Content flow aligned with brand messaging"
    ],
    tags: ["Video Scripts", "Social Media", "Content"]
  },
  {
    id: "auro-events",
    index: "11",
    name: "Auro Events",
    industry: "EVENTS & WEB",
    theme: "theme-amber",
    categories: ["web"],
    summary: "Website development focused on clean presentation, mobile responsiveness, and clear enquiry pathways.",
    deliverables: [
      "Full website development and structure",
      "Mobile-responsive layout across devices",
      "Clear navigation for event enquiries"
    ],
    tags: ["Website Dev", "Responsive", "Events"]
  }
];

// Render Project Cards
const projectsGrid = document.getElementById("projectsGrid");

function renderProjects() {
  if (!projectsGrid) return;
  projectsGrid.innerHTML = projects
    .map(
      (p) => `
      <button type="button" class="project-card reveal" data-id="${p.id}" data-categories="${p.categories.join(" ")}" aria-label="View details for ${p.name}">
        <div class="project-poster ${p.theme}">
          <div class="project-poster-top">
            <span class="project-idx mono">${p.index}</span>
            <span class="project-arrow" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
            </span>
          </div>
          <div>
            <div class="project-poster-title">${p.name}</div>
            <div class="project-poster-sub">${p.industry}</div>
          </div>
        </div>
        <div class="project-body">
          <p>${p.summary}</p>
          <div class="project-tags">
            ${p.tags.map((t) => `<span>${t}</span>`).join("")}
          </div>
        </div>
      </button>
    `
    )
    .join("");
}

renderProjects();

// Filter Logic
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    document.querySelectorAll(".project-card").forEach((card) => {
      const cats = card.dataset.categories.split(" ");
      const show = filter === "all" || cats.includes(filter);
      card.classList.toggle("hidden", !show);
      if (show) {
        card.classList.add("in-view");
      }
    });
  });
});

// Project Modal
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalPoster = document.getElementById("modalPoster");
const modalIndex = document.getElementById("modalIndex");
const modalIndustry = document.getElementById("modalIndustry");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalDeliverables = document.getElementById("modalDeliverables");
const modalTags = document.getElementById("modalTags");
const modalCta = document.getElementById("modalCta");

function openProjectModal(project) {
  modalPoster.className = `modal-poster ${project.theme}`;
  modalIndex.textContent = `PROJECT ${project.index}`;
  modalIndustry.textContent = project.industry;
  modalTitle.textContent = project.name;
  modalSummary.textContent = project.summary;
  modalDeliverables.innerHTML = project.deliverables.map((item) => `<li>${item}</li>`).join("");
  modalTags.innerHTML = project.tags.map((tag) => `<li>${tag}</li>`).join("");
  const msg = encodeURIComponent(`Hi Aswin, I saw your work for ${project.name} and would love to discuss a similar project.`);
  modalCta.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  if (window.__lenis) window.__lenis.stop();
}

function closeProjectModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  if (window.__lenis) window.__lenis.start();
}

projectsGrid?.addEventListener("click", (e) => {
  const card = e.target.closest(".project-card");
  if (!card) return;
  const proj = projects.find((p) => p.id === card.dataset.id);
  if (proj) openProjectModal(proj);
});

modalClose?.addEventListener("click", closeProjectModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeProjectModal();
  }
});

// Mobile Navigation Drawer
const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");

function setMenuState(isOpen) {
  menuToggle?.setAttribute("aria-expanded", String(isOpen));
  mobileDrawer?.classList.toggle("open", isOpen);
  mobileDrawer?.setAttribute("aria-hidden", String(!isOpen));
  document.body.classList.toggle("no-scroll", isOpen);
  if (window.__lenis) {
    isOpen ? window.__lenis.stop() : window.__lenis.start();
  }
}

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuState(!expanded);
});

document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => setMenuState(false));
});

// Toast Helper
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Copy to Clipboard
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied: ${value}`);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = value;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      showToast(`Copied: ${value}`);
    }
  });
});

// Contact Form (WhatsApp & Email)
const contactForm = document.getElementById("contactForm");
const sendEmailBtn = document.getElementById("sendEmailBtn");

function getFormMessage() {
  const name = document.getElementById("senderName").value.trim() || "there";
  const service = document.getElementById("serviceType").value;
  const details = document.getElementById("projectMsg").value.trim();
  return {
    name,
    service,
    details,
    body: `Hi Aswin,\n\nMy name is ${name}.\nI'm interested in: ${service}\n\n${details || "Let's connect and discuss."}`
  };
}

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const { body } = getFormMessage();
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  showToast("Opening WhatsApp...");
});

sendEmailBtn?.addEventListener("click", () => {
  const { name, service, body } = getFormMessage();
  const subject = encodeURIComponent(`Project Inquiry: ${service} — ${name}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
  showToast("Opening email app...");
});

// Scroll Reveal Observer
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("in-view"));
}

// Active Nav Highlight on Scroll
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((sec) => navObserver.observe(sec));
}

// FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const trigger = item.querySelector(".faq-trigger");
  trigger?.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    faqItems.forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
});

// Dynamic Footer Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Desktop-Only Animated Custom Cursor (Enchanted Diamond Sword)
const customCursor = document.getElementById("customCursor");
const isFinePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (customCursor && isFinePointer) {
  document.documentElement.classList.add("has-custom-cursor");

  const interactiveSelector = 'a, button, [role="tab"], input, select, textarea, label, .project-card, .faq-trigger, .copy-btn, .filter-btn';

  document.addEventListener("mousemove", (e) => {
    customCursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    customCursor.classList.add("visible");
    const isInteractive = Boolean(e.target.closest(interactiveSelector));
    customCursor.classList.toggle("is-pointer", isInteractive);
  });

  document.addEventListener("mousedown", () => {
    customCursor.classList.add("is-pressed");
  });

  document.addEventListener("mouseup", () => {
    customCursor.classList.remove("is-pressed");
  });

  document.addEventListener("mouseleave", () => {
    customCursor.classList.remove("visible");
  });

  document.addEventListener("mouseenter", () => {
    customCursor.classList.add("visible");
  });
}

// Butter-Smooth Momentum Scrolling (Lenis)
const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typeof Lenis !== "undefined" && !prefersReducedMotion) {
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
    infinite: false
  });
  window.__lenis = lenis;

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Smooth anchor navigation with floating header offset
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      if (targetId === "#top") {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 1.1 });
        return;
      }
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        lenis.scrollTo(targetEl, { offset: -86, duration: 1.1 });
      }
    });
  });
}
