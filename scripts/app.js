import { FLOOR_PLANS, GALLERY_ITEMS } from "./data.js";

const WHATSAPP_NUMBER = "5531983418566";
const CONTACT_EMAIL = "construtoraprimelar@gmail.com";

/* ==========================================================================
   Header & Mobile Drawer
   ========================================================================== */
const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
const drawerClose = document.getElementById("drawerClose");
const drawerLinks = document.querySelectorAll(".mobile-drawer__link");

function updateHeaderScroll() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

function openDrawer() {
  if (!mobileDrawer) return;
  mobileDrawer.classList.add("is-open");
  mobileDrawer.setAttribute("aria-hidden", "false");
  menuToggle?.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeDrawer() {
  if (!mobileDrawer) return;
  mobileDrawer.classList.remove("is-open");
  mobileDrawer.setAttribute("aria-hidden", "true");
  menuToggle?.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

window.addEventListener("scroll", updateHeaderScroll, { passive: true });
menuToggle?.addEventListener("click", openDrawer);
drawerClose?.addEventListener("click", closeDrawer);
mobileDrawer?.addEventListener("click", (e) => {
  if (e.target === mobileDrawer) closeDrawer();
});
drawerLinks.forEach((link) => link.addEventListener("click", closeDrawer));

/* ==========================================================================
   Floor Plans Explorer
   ========================================================================== */
const planTabsContainer = document.getElementById("planTabs");
const planImg = document.getElementById("planImg");
const planBadge = document.getElementById("planBadge");
const planTitle = document.getElementById("planTitle");
const planArea = document.getElementById("planArea");
const planDesc = document.getElementById("planDesc");
const planSpecs = document.getElementById("planSpecs");
const planNote = document.getElementById("planNote");
const planInterestBtn = document.getElementById("planInterestBtn");
const planZoomBtn = document.getElementById("planZoomBtn");

let activePlanIndex = 0;

function renderPlanTabs() {
  if (!planTabsContainer) return;
  planTabsContainer.innerHTML = FLOOR_PLANS.map(
    (plan, index) => `
      <button
        type="button"
        class="plan-tab"
        role="tab"
        id="tab-${plan.id}"
        aria-selected="${index === activePlanIndex ? "true" : "false"}"
        aria-controls="planPanel"
        data-plan-index="${index}"
      >
        ${plan.tabLabel}
      </button>
    `
  ).join("");

  planTabsContainer.querySelectorAll(".plan-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activePlanIndex = Number(btn.dataset.planIndex);
      renderPlanTabs();
      renderPlanContent();
    });
  });
}

function renderPlanContent() {
  const plan = FLOOR_PLANS[activePlanIndex];
  if (!plan) return;

  if (planImg) {
    planImg.src = plan.image;
    planImg.alt = plan.alt;
  }
  if (planBadge) planBadge.textContent = plan.badge;
  if (planTitle) planTitle.textContent = plan.title;
  if (planArea) planArea.textContent = plan.area;
  if (planDesc) planDesc.textContent = plan.description;

  if (planSpecs) {
    planSpecs.innerHTML = plan.specs
      .map((s) => `<li><strong>${s.label}</strong><span>${s.value}</span></li>`)
      .join("");
  }

  if (planNote) {
    planNote.textContent = plan.note;
    planNote.hidden = !plan.note;
  }

  if (planInterestBtn) {
    planInterestBtn.dataset.typology = plan.typologyInterest;
  }
}

/* ==========================================================================
   Pre-select Typology -> Contact Form
   ========================================================================== */
const typologySelect = document.getElementById("leadTypology");

function selectTypologyAndScroll(typologyValue) {
  if (typologySelect && typologyValue) {
    const matchingOption = Array.from(typologySelect.options).find(
      (opt) => opt.value === typologyValue
    );
    if (matchingOption) {
      typologySelect.value = typologyValue;
    }
  }
  document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.getElementById("leadName")?.focus(), 450);
}

document.querySelectorAll("[data-select-typology]").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectTypologyAndScroll(btn.dataset.selectTypology);
  });
});

planInterestBtn?.addEventListener("click", () => {
  selectTypologyAndScroll(planInterestBtn.dataset.typology);
});

/* ==========================================================================
   Gallery & Filtering
   ========================================================================== */
const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
let activeCategory = "all";
let visibleGalleryItems = [...GALLERY_ITEMS];

function renderGallery() {
  if (!galleryGrid) return;
  visibleGalleryItems =
    activeCategory === "all"
      ? [...GALLERY_ITEMS]
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  galleryGrid.innerHTML = visibleGalleryItems
    .map(
      (item, index) => `
      <article class="gallery-card" tabindex="0" role="button" aria-label="Ampliar ${item.title}" data-gallery-index="${index}">
        <img
          class="gallery-card__img"
          src="${item.image}"
          alt="${item.title} — ${item.caption}"
          loading="lazy"
        />
        <div class="gallery-card__overlay">
          <span class="gallery-card__cat">${item.categoryLabel}</span>
          <h3 class="gallery-card__title">${item.title}</h3>
        </div>
      </article>
    `
    )
    .join("");

  galleryGrid.querySelectorAll(".gallery-card").forEach((card) => {
    const open = () => openLightbox(Number(card.dataset.galleryIndex), "gallery");
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.filter || "all";
    filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
    renderGallery();
  });
});

/* ==========================================================================
   Unified Lightbox Modal (Gallery + Floor Plan Zoom)
   ========================================================================== */
const modal = document.getElementById("mediaModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalCaption = document.getElementById("modalCaption");
const modalClose = document.getElementById("modalClose");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");

let modalMode = "gallery"; // "gallery" | "plan"
let modalIndex = 0;
let touchStartX = 0;

function updateModalContent() {
  if (!modal || !modalImg) return;
  if (modalMode === "plan") {
    const plan = FLOOR_PLANS[activePlanIndex];
    modalImg.src = plan.image;
    modalImg.alt = plan.alt;
    if (modalTitle) modalTitle.textContent = `${plan.title} — ${plan.area}`;
    if (modalCaption) modalCaption.textContent = plan.description;
    if (modalPrev) modalPrev.hidden = true;
    if (modalNext) modalNext.hidden = true;
  } else {
    const item = visibleGalleryItems[modalIndex];
    if (!item) return;
    modalImg.src = item.image;
    modalImg.alt = `${item.title} — ${item.caption}`;
    if (modalTitle) modalTitle.textContent = item.title;
    if (modalCaption) modalCaption.textContent = item.caption;
    const showNav = visibleGalleryItems.length > 1;
    if (modalPrev) modalPrev.hidden = !showNav;
    if (modalNext) modalNext.hidden = !showNav;
  }
}

function openLightbox(index, mode = "gallery") {
  if (!modal) return;
  modalMode = mode;
  modalIndex = index;
  updateModalContent();
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose?.focus();
}

function closeLightbox() {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modalImg?.removeAttribute("src");
  document.body.style.overflow = "";
}

function stepModal(delta) {
  if (modalMode !== "gallery" || visibleGalleryItems.length === 0) return;
  modalIndex = (modalIndex + delta + visibleGalleryItems.length) % visibleGalleryItems.length;
  updateModalContent();
}

planZoomBtn?.addEventListener("click", () => openLightbox(activePlanIndex, "plan"));
planImg?.addEventListener("click", () => openLightbox(activePlanIndex, "plan"));
modalClose?.addEventListener("click", closeLightbox);
modalPrev?.addEventListener("click", () => stepModal(-1));
modalNext?.addEventListener("click", () => stepModal(1));

modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeLightbox();
});

modal?.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0]?.clientX || 0;
  },
  { passive: true }
);

modal?.addEventListener(
  "touchend",
  (e) => {
    const diff = (e.changedTouches[0]?.clientX || 0) - touchStartX;
    if (Math.abs(diff) > 45) {
      stepModal(diff < 0 ? 1 : -1);
    }
  },
  { passive: true }
);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (modal?.classList.contains("is-open")) closeLightbox();
    if (mobileDrawer?.classList.contains("is-open")) closeDrawer();
  } else if (modal?.classList.contains("is-open")) {
    if (e.key === "ArrowRight") stepModal(1);
    if (e.key === "ArrowLeft") stepModal(-1);
  }
});

/* ==========================================================================
   Lead Capture Form -> Contextual WhatsApp + Email Fallback
   ========================================================================== */
const leadForm = document.getElementById("leadForm");
const formFeedback = document.getElementById("formFeedback");
const emailFallbackBtn = document.getElementById("emailFallbackBtn");

function buildLeadMessage({ name, phone, email, typology, message }) {
  const lines = [
    `Olá, Construtora Prime Lar! Tenho interesse no *Edifício Maria Alice* (Bairro União - BH).`,
    ``,
    `*Nome:* ${name}`,
    `*WhatsApp:* ${phone}`,
    email ? `*E-mail:* ${email}` : null,
    `*Tipologia de interesse:* ${typology}`,
    message ? `*Mensagem:* ${message}` : null
  ].filter((line) => line !== null);

  return lines.join("\n");
}

function getFormValues() {
  return {
    name: document.getElementById("leadName")?.value.trim() || "",
    phone: document.getElementById("leadPhone")?.value.trim() || "",
    email: document.getElementById("leadEmail")?.value.trim() || "",
    typology: typologySelect?.value || "Ainda estou avaliando as opções",
    message: document.getElementById("leadMessage")?.value.trim() || ""
  };
}

leadForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = getFormValues();
  if (!data.name || !data.phone) {
    if (formFeedback) {
      formFeedback.textContent = "Por favor, preencha seu nome e telefone/WhatsApp para continuar.";
    }
    return;
  }

  const text = encodeURIComponent(buildLeadMessage(data));
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;

  if (formFeedback) {
    formFeedback.innerHTML = `Mensagem preparada! Caso o WhatsApp não abra automaticamente, <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">clique aqui para enviar</a>.`;
  }

  window.open(waUrl, "_blank", "noopener,noreferrer");
});

emailFallbackBtn?.addEventListener("click", () => {
  const data = getFormValues();
  const subject = encodeURIComponent(`Interesse — Edifício Maria Alice (${data.typology})`);
  const body = encodeURIComponent(
    buildLeadMessage({
      ...data,
      name: data.name || "Interessado(a)",
      phone: data.phone || "Não informado"
    }).replace(/\*/g, "")
  );
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

/* ==========================================================================
   Scroll Reveal & Active Navigation Link
   ========================================================================== */
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("is-visible"));
}

/* ==========================================================================
   Init
   ========================================================================== */
renderPlanTabs();
renderPlanContent();
renderGallery();
updateHeaderScroll();
