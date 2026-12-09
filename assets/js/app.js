(function () {
  const cfg = window.GYMASISTENCIA_CONFIG;
  if (!cfg) return;

  const STORAGE_KEY = "gymasistencia_theme_key";

  function buildWhatsAppUrl(customText) {
    const number = cfg.brand.whatsappNumber;
    const text = encodeURIComponent(customText || cfg.brand.whatsappDefaultMessage);
    return `https://wa.me/${number}?text=${text}`;
  }

  function applyBrandIcons() {
    if (!cfg.brand.iconPath) return;
    document.querySelectorAll(".brand-icon-img").forEach((img) => {
      img.src = cfg.brand.iconPath;
      img.alt = cfg.brand.name;
    });
  }

  function applyTheme(themeKey) {
    const theme = cfg.themes[themeKey] || cfg.themes[cfg.defaultTheme] || Object.values(cfg.themes)[0];
    if (!theme) return;

    const root = document.documentElement;
    root.style.setProperty("--gym-primary", theme.primary);
    root.style.setProperty("--gym-primary-dark", theme.primaryDark);
    root.style.setProperty("--gym-primary-light", theme.primaryLight);
    root.style.setProperty("--gym-accent", theme.accent);

    try {
      localStorage.setItem(STORAGE_KEY, themeKey);
    } catch (_) {}

    document.querySelectorAll("[data-theme-key]").forEach((el) => {
      const isMatch = el.getAttribute("data-theme-key") === themeKey;
      el.classList.toggle("active", isMatch);
      if (el.type === "radio") {
        el.checked = isMatch;
      }
    });

    document.querySelectorAll(".active-theme-name").forEach((el) => {
      el.textContent = theme.label;
    });
  }

  function renderThemeControls() {
    const headerSwatches = document.getElementById("headerThemeSwatches");
    const simList = document.getElementById("simulatorColorList");

    Object.entries(cfg.themes).forEach(([key, t]) => {
      if (headerSwatches) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "theme-chip";
        btn.setAttribute("data-theme-key", key);
        btn.title = `Cambiar color a ${t.label}`;
        btn.innerHTML = `<span class="theme-dot" style="background:${t.swatch}"></span><span>${t.label}</span>`;
        btn.addEventListener("click", () => applyTheme(key));
        headerSwatches.appendChild(btn);
      }

      if (simList) {
        const row = document.createElement("label");
        row.className = "d-flex align-items-center justify-content-between border rounded-3 px-3 py-2 mb-2";
        row.style.cursor = "pointer";
        row.innerHTML = `
          <span class="d-flex align-items-center gap-3">
            <input type="radio" name="simThemeRadio" value="${key}" data-theme-key="${key}" class="form-check-input mt-0">
            <span class="theme-dot" style="width:18px;height:18px;background:${t.swatch}"></span>
          </span>
          <strong class="small">${t.label}</strong>
        `;
        row.querySelector("input").addEventListener("change", () => applyTheme(key));
        simList.appendChild(row);
      }
    });
  }

  function formatPrice(amount) {
    const num = Number(amount || 0).toLocaleString("es-AR");
    return `${cfg.brand.currencySymbol}${num}`;
  }

  function formatPlanPriceDisplay(plan) {
    if (plan.isFree || Number(plan.price) === 0) {
      return plan.priceLabel || "Gratis";
    }
    return formatPrice(plan.price);
  }

  function renderPlans() {
    const container = document.getElementById("plansContainer");
    if (!container) return;
    container.innerHTML = "";

    cfg.plans.forEach((plan) => {
      const col = document.createElement("div");
      col.className = "col-xl-4 col-md-6";

      const featuresHtml = (plan.features || [])
        .map((f) => `<li><i class="bi bi-check-circle-fill"></i><span>${f}</span></li>`)
        .join("");

      const priceDisplay = formatPlanPriceDisplay(plan);
      const waHref = buildWhatsAppUrl(
        plan.whatsappMessage || `Hola! Quiero consultar por el plan ${plan.name} (${priceDisplay} ${plan.period}).`
      );

      const badgeClass = plan.featured
        ? "text-bg-dark"
        : plan.isFree
          ? "text-bg-success"
          : "text-bg-light border";

      col.innerHTML = `
        <div class="plan-card ${plan.featured ? "featured" : ""}">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge rounded-pill ${badgeClass}">${plan.badge || "Plan"}</span>
            ${plan.featured ? `<span class="small fw-bold" style="color:var(--gym-primary)">Recomendado</span>` : ""}
          </div>
          <h3 class="h4 fw-bold mt-1 mb-1">${plan.name}</h3>
          <p class="text-muted small mb-3">${plan.billingNote || ""}</p>
          <div class="mb-3">
            <span class="plan-price">${priceDisplay}</span>
            <span class="text-muted fw-semibold">${plan.period || "/ mes"}</span>
          </div>
          <p class="small text-secondary mb-0">${plan.summary || ""}</p>
          <ul class="plan-feature-list">${featuresHtml}</ul>
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn ${plan.featured ? "btn-gym-primary" : "btn-gym-outline"} w-100">
            <i class="bi bi-whatsapp me-1"></i> ${plan.ctaLabel || `Consultar ${plan.name}`}
          </a>
        </div>
      `;
      container.appendChild(col);
    });
  }

  function renderScreenshots() {
    const grid = document.getElementById("screenshotsGrid");
    if (!grid) return;
    grid.innerHTML = "";

    const modalEl = document.getElementById("screenshotModal");
    const modalImg = document.getElementById("modalShotImg");
    const modalTitle = document.getElementById("modalShotTitle");
    const modalDesc = document.getElementById("modalShotDesc");
    const modalWa = document.getElementById("modalShotWa");
    const bsModal = modalEl && window.bootstrap ? new window.bootstrap.Modal(modalEl) : null;

    cfg.screenshots.forEach((shot) => {
      const col = document.createElement("div");
      col.className = "col-sm-6 col-lg-3";
      col.innerHTML = `
        <div class="shot-card">
          <div class="shot-thumb-wrap">
            <img src="${shot.file}" alt="${shot.title}" loading="lazy">
          </div>
          <div class="p-3 d-flex flex-column flex-grow-1">
            <div class="mb-1">
              <span class="badge rounded-pill" style="background:var(--gym-primary-light);color:var(--gym-primary-dark)">${shot.tab}</span>
            </div>
            <h4 class="h6 fw-bold mb-1">${shot.title}</h4>
            <p class="small text-muted mb-3 flex-grow-1">${shot.desc}</p>
            <button type="button" class="btn btn-sm btn-outline-secondary w-100 view-shot-btn">
              <i class="bi bi-arrows-fullscreen me-1"></i> Ampliar captura
            </button>
          </div>
        </div>
      `;

      const openPreview = () => {
        if (!bsModal) return;
        modalImg.src = shot.file;
        modalImg.alt = shot.title;
        modalTitle.textContent = `${shot.tab} — ${shot.title}`;
        modalDesc.textContent = shot.desc;
        if (modalWa) {
          modalWa.href = buildWhatsAppUrl(
            `Hola! Vi la pantalla de *${shot.tab}* (${shot.title}) de GymAsistencia y quiero más información.`
          );
        }
        bsModal.show();
      };

      col.querySelector("img").addEventListener("click", openPreview);
      col.querySelector(".view-shot-btn").addEventListener("click", openPreview);
      grid.appendChild(col);
    });
  }

  function evaluatePlanForMembers(socios) {
    // Excluye planes gratuitos/promocionales (isFree o maxMembers no numérico) del cálculo por cantidad de socios
    const tieredPlans = cfg.plans
      .filter((p) => !p.isFree && typeof p.maxMembers === "number" && !Number.isNaN(p.maxMembers))
      .sort((a, b) => a.maxMembers - b.maxMembers);

    const freePromoPlan = cfg.plans.find((p) => p.isFree) || null;
    const maxDefinedLimit = tieredPlans.length
      ? tieredPlans[tieredPlans.length - 1].maxMembers
      : 900;

    if (socios > maxDefinedLimit) {
      return {
        exceeded: true,
        maxLimit: maxDefinedLimit,
        plan: null,
        freePromoPlan
      };
    }

    for (const plan of tieredPlans) {
      if (socios <= plan.maxMembers) {
        return {
          exceeded: false,
          maxLimit: maxDefinedLimit,
          plan,
          freePromoPlan
        };
      }
    }

    return {
      exceeded: true,
      maxLimit: maxDefinedLimit,
      plan: null,
      freePromoPlan
    };
  }

  function setupQuotaSimulator() {
    const sociosRange = document.getElementById("simSocios");
    const sociosNumber = document.getElementById("simSociosNumber");
    const promoBannerEl = document.getElementById("simPromoBanner");
    const planNameEl = document.getElementById("simPlanNombre");
    const planPriceEl = document.getElementById("simPlanPrecio");
    const planLimitEl = document.getElementById("simPlanLimite");
    const costPerMemberEl = document.getElementById("simCostoPorSocio");
    const overLimitAlertEl = document.getElementById("simOverLimitAlert");
    const simWaBtn = document.getElementById("simWhatsappBtn");
    const simWaBtnText = document.getElementById("simWhatsappBtnText");

    if (!sociosRange) return;

    const tieredLimits = cfg.plans
      .filter((p) => !p.isFree && typeof p.maxMembers === "number")
      .map((p) => p.maxMembers);
    const highestPlanLimit = tieredLimits.length ? Math.max(...tieredLimits) : 900;
    const sliderMax = highestPlanLimit + 300;
    sociosRange.max = String(sliderMax);
    if (sociosNumber) sociosNumber.max = "5000";

    function syncAndUpdate(rawValue) {
      let socios = parseInt(rawValue, 10);
      if (isNaN(socios) || socios < 1) socios = 1;
      if (socios > 5000) socios = 5000;

      sociosRange.value = String(Math.min(socios, sliderMax));
      if (sociosNumber && document.activeElement !== sociosNumber) {
        sociosNumber.value = String(socios);
      }

      const evaluation = evaluatePlanForMembers(socios);

      if (promoBannerEl) {
        if (evaluation.freePromoPlan) {
          const promoPrice = formatPlanPriceDisplay(evaluation.freePromoPlan);
          promoBannerEl.innerHTML = `<i class="bi bi-gift-fill me-1"></i> <strong>Promoción inicial:</strong> ${evaluation.freePromoPlan.name} (${promoPrice} ${evaluation.freePromoPlan.period || "/ 15 días"}, ${evaluation.freePromoPlan.billingNote || "Carga todos tus socios."}). Luego se aplica el plan según cantidad de socios.`;
          promoBannerEl.classList.remove("d-none");
        } else {
          promoBannerEl.classList.add("d-none");
        }
      }

      if (evaluation.exceeded) {
        if (planNameEl) planNameEl.textContent = "Plan Corporativo / A medida";
        if (planPriceEl) planPriceEl.textContent = "Cotización personalizada";
        if (planLimitEl) planLimitEl.textContent = `Supera los ${evaluation.maxLimit.toLocaleString("es-AR")} socios del catálogo vigente`;
        if (costPerMemberEl) costPerMemberEl.textContent = "A definir según volumen";
        if (overLimitAlertEl) {
          overLimitAlertEl.classList.remove("d-none");
          overLimitAlertEl.innerHTML = `<i class="bi bi-chat-dots-fill me-1"></i> Tenés <strong>${socios.toLocaleString("es-AR")} socios</strong> (más de ${evaluation.maxLimit.toLocaleString("es-AR")}). Escribinos por WhatsApp para charlar y armar un plan a medida.`;
        }
        if (simWaBtnText) {
          simWaBtnText.textContent = `Charlar por WhatsApp (+${evaluation.maxLimit} socios)`;
        }
        if (simWaBtn) {
          simWaBtn.href = buildWhatsAppUrl(
            `Hola! Mi gimnasio tiene *${socios.toLocaleString("es-AR")} socios* (supera los ${evaluation.maxLimit} socios). Quiero charlar por un plan a medida de GymAsistencia.`
          );
        }
        return;
      }

      const plan = evaluation.plan;
      if (!plan) return;
      if (overLimitAlertEl) overLimitAlertEl.classList.add("d-none");

      const priceDisplay = formatPlanPriceDisplay(plan);
      const perMemberCost = `${formatPrice(Math.round(Number(plan.price) / socios))} / socio`;

      if (planNameEl) planNameEl.textContent = plan.name;
      if (planPriceEl) planPriceEl.textContent = `${priceDisplay} ${plan.period || "/ mes"}`;
      if (planLimitEl) planLimitEl.textContent = `Cubre hasta ${plan.maxMembers.toLocaleString("es-AR")} socios (${socios.toLocaleString("es-AR")} seleccionados)`;
      if (costPerMemberEl) costPerMemberEl.textContent = perMemberCost;

      if (simWaBtnText) {
        simWaBtnText.textContent = `Consultar plan ${plan.name} por WhatsApp`;
      }
      if (simWaBtn) {
        simWaBtn.href = buildWhatsAppUrl(
          `Hola! Calculé para *${socios.toLocaleString("es-AR")} socios* y me corresponde el plan *${plan.name}* (${priceDisplay} ${plan.period || "/ mes"}, hasta ${plan.maxMembers} socios). Quiero más info.`
        );
      }
    }

    sociosRange.addEventListener("input", () => syncAndUpdate(sociosRange.value));
    if (sociosNumber) {
      sociosNumber.addEventListener("input", () => syncAndUpdate(sociosNumber.value));
    }

    syncAndUpdate(sociosNumber ? sociosNumber.value : sociosRange.value);
  }

  function bindGlobalWhatsAppLinks() {
    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      const customMsg = el.getAttribute("data-wa-msg");
      el.setAttribute("href", buildWhatsAppUrl(customMsg));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyBrandIcons();
    renderThemeControls();
    renderPlans();
    renderScreenshots();
    setupQuotaSimulator();
    bindGlobalWhatsAppLinks();

    let savedTheme = cfg.defaultTheme;
    try {
      const fromStorage = localStorage.getItem(STORAGE_KEY);
      if (fromStorage && cfg.themes[fromStorage]) {
        savedTheme = fromStorage;
      }
    } catch (_) {}
    applyTheme(savedTheme);
  });
})();
