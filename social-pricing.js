(function(){
  const catalog = [
    { platform: "Instagram", services: [{ name: "Followers", tiers: [
      { name: "Standard", packages: [[100,349],[250,599],[500,799],[1000,1499],[2000,2599],[5000,5199],[10000,10299]] },
      { name: "Premium", packages: [[100,499],[500,1299],[1000,2299],[2000,3999],[5000,8999],[10000,13399]] },
      { name: "VIP", packages: [[100,649],[500,2099],[1000,3999],[2000,7499],[2500,9099],[5000,17499],[7500,24999],[10000,30999]] }
    ]},
      { name: "Likes", tiers: [{ name: "Standard", packages: [[50,199],[100,349],[250,599],[500,799],[1000,1499],[2500,2699],[5000,4999],[10000,9999]] }] },
      { name: "Views", tiers: [{ name: "Standard", packages: [[500,249],[2500,849],[5000,1699],[10000,2699],[25000,5499],[50000,7999],[100000,13099],[250000,25199]] }] },
      { name: "Comments", tiers: [{ name: "Premium", packages: [[5,999],[10,1999],[25,4799],[50,9599]] }] }
    ]},
    { platform: "TikTok", services: [{ name: "Followers", tiers: [
      { name: "Standard", packages: [[100,599],[200,899],[500,1899],[1000,2999],[2000,3999],[5000,6999],[10000,11999],[20000,16499]] },
      { name: "Premium", packages: [[100,899],[500,2899],[1000,4499],[2000,5999],[5000,10499],[10000,17999],[20000,23999]] },
      { name: "VIP", packages: [[100,1399],[500,4999],[1000,7999],[2500,15999],[5000,18499],[10000,31499],[20000,62899]] }
    ]},
      { name: "Likes", tiers: [{ name: "Standard", packages: [[100,299],[200,449],[500,899],[1000,1399],[2000,2299],[5000,4499],[10000,7499],[20000,13549]] }] },
      { name: "Views", tiers: [{ name: "Standard", packages: [[1000,199],[2000,299],[5000,549],[10000,999],[50000,3499],[100000,6999]] }] }
    ]},
    { platform: "YouTube", services: [{ name: "Subscribers", tiers: [
      { name: "Standard", packages: [[100,1199],[250,2999],[500,5899],[1000,11799],[2500,29399],[5000,58699],[7500,88099],[10000,117399]] },
      { name: "Premium", packages: [[100,1599],[250,3899],[500,7699],[1000,15399],[2500,38299],[5000,76399],[7500,114599],[10000,152699]] }
    ]},
      { name: "Likes", tiers: [{ name: "Standard", packages: [[100,299],[250,499],[500,749],[1000,999],[2500,1899],[5000,3299],[7500,4599],[10000,6099]] }] },
      { name: "Views", tiers: [{ name: "Standard", packages: [[100,249],[250,399],[500,649],[1000,799],[2500,1499],[5000,2499],[7500,3499],[10000,4299]] }] }
    ]}
  ];
  const number = new Intl.NumberFormat("en-US");
  const FI = window.FI;
  const money = new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR" });
  const USD_ZAR_RATE = 17.3578;
  const USD_ZAR_RATE_SCALE = Math.round(USD_ZAR_RATE * 10000);
  const quantityLabel = (quantity, service) => number.format(quantity) + " " + service.toLowerCase();
  const zarPriceCents = supplierCents => Math.floor((supplierCents * 3 * USD_ZAR_RATE_SCALE + 10000) / 20000);
  const sellingPrice = supplierCents => money.format(zarPriceCents(supplierCents) / 100);
  const platforms = document.getElementById("social-platforms");
  if (!platforms) return;
  platforms.innerHTML = catalog.map(platform =>
    '<details class="social-platform" open><summary class="social-platform__summary"><span class="social-platform__name">' + platform.platform + '</span><span class="social-platform__count">' + platform.services.length + (platform.services.length === 1 ? " service" : " services") + '</span></summary><div class="social-platform__content">' +
    platform.services.map(service =>
      '<details class="social-service"><summary class="social-service__summary"><span>' + service.name + '</span><span class="social-platform__count">' + service.tiers.length + (service.tiers.length === 1 ? " tier" : " tiers") + '</span></summary><div class="social-service__content">' +
      service.tiers.map(tier =>
        '<details class="social-tier"><summary class="social-tier__summary"><span>' + tier.name + '</span><span class="social-platform__count">' + tier.packages.length + (tier.packages.length === 1 ? " package" : " packages") + '</span></summary><div class="social-tier__content"><div class="social-packages">' +
        tier.packages.map(item =>
          '<button type="button" class="social-package" aria-pressed="false" data-quantity="' + item[0] + '" data-platform="' + platform.platform + '" data-service="' + service.name + '" data-tier="' + tier.name + '" data-price-cents="' + zarPriceCents(item[1]) + '"><span class="social-package__quantity">' + quantityLabel(item[0], service.name) + '</span><span class="social-package__price">' + sellingPrice(item[1]) + '</span></button>'
        ).join("") +
        '</div><p class="social-selection" aria-live="polite">Select a package to highlight your choice.</p><button type="button" class="social-whatsapp btn" disabled>Send selected package to WhatsApp</button></div></details>'
      ).join("") +
      '</div></details>'
    ).join("") +
    '</div></details>'
  ).join("");
  platforms.addEventListener("click", event => {
    const whatsappButton = event.target.closest(".social-whatsapp");
    if (whatsappButton) {
      const selected = whatsappButton.closest(".social-tier").querySelector('.social-package[aria-pressed="true"]');
      if (!selected || !FI || typeof FI.wa !== "function") return;
      const price = money.format(Number(selected.dataset.priceCents) / 100);
      const message = "Hello Frame It Agency. I'd like to order " + selected.dataset.platform + " " + selected.dataset.service + " — " + selected.dataset.tier + ", " + quantityLabel(Number(selected.dataset.quantity), selected.dataset.service) + " for " + price + ". Please help me with the order.";
      window.open(FI.wa(message), "_blank", "noopener,noreferrer");
      return;
    }
    const button = event.target.closest(".social-package");
    if (!button) return;
    const tier = button.closest(".social-tier");
    tier.querySelectorAll(".social-package").forEach(option => option.setAttribute("aria-pressed", String(option === button)));
    const price = money.format(Number(button.dataset.priceCents) / 100);
    tier.querySelector(".social-selection").textContent = "Selected: " + quantityLabel(Number(button.dataset.quantity), button.dataset.service) + " · " + button.dataset.tier + " · " + price;
    tier.querySelector(".social-whatsapp").disabled = false;
  });
})();