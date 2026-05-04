// EV Recommendation App - Vanilla JavaScript
class EVApp {
  constructor() {
    this.filters = {
      category: "All",
      status: "All",
      quarter: "All",
      priceMin: 0,
      priceMax: 1000000,
      rangeMin: 0,
      sortBy: "price",
    };
    this.selectedEV = null;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.render();
  }

  setupEventListeners() {
    // Filter controls
    document.getElementById("categoryFilter").addEventListener("change", (e) => {
      this.filters.category = e.target.value;
      this.render();
    });

    document.getElementById("statusFilter").addEventListener("change", (e) => {
      this.filters.status = e.target.value;
      this.render();
    });

    document.getElementById("quarterFilter").addEventListener("change", (e) => {
      this.filters.quarter = e.target.value;
      this.render();
    });

    document.getElementById("sortFilter").addEventListener("change", (e) => {
      this.filters.sortBy = e.target.value;
      this.render();
    });

    // Price range slider
    const priceSlider = document.getElementById("priceSlider");
    priceSlider.addEventListener("input", (e) => {
      this.filters.priceMax = parseInt(e.target.value);
      document.getElementById("priceValue").textContent = `SGD ${(
        this.filters.priceMax / 1000
      ).toFixed(0)}k`;
      this.render();
    });

    // Range slider
    const rangeSlider = document.getElementById("rangeSlider");
    rangeSlider.addEventListener("input", (e) => {
      this.filters.rangeMin = parseInt(e.target.value);
      document.getElementById("rangeValue").textContent = `${this.filters.rangeMin} km or more`;
      this.render();
    });

    // Reset button
    document.getElementById("resetBtn").addEventListener("click", () => {
      this.resetFilters();
    });

    // Modal close button
    document
      .getElementById("modalClose")
      .addEventListener("click", () => this.closeModal());
    document
      .getElementById("modalOverlay")
      .addEventListener("click", () => this.closeModal());
  }

  filterAndSort() {
    let result = evModels.filter((ev) => {
      if (
        this.filters.category !== "All" &&
        ev.category !== this.filters.category
      ) {
        return false;
      }
      if (this.filters.status !== "All" && ev.status !== this.filters.status) {
        return false;
      }
      if (
        this.filters.quarter !== "All" &&
        ev.quarter !== this.filters.quarter
      ) {
        return false;
      }

      const avgPrice = (ev.price.min + ev.price.max) / 2;
      if (
        avgPrice < this.filters.priceMin ||
        avgPrice > this.filters.priceMax
      ) {
        return false;
      }

      if (ev.range < this.filters.rangeMin) {
        return false;
      }

      return true;
    });

    // Sort
    result.sort((a, b) => {
      switch (this.filters.sortBy) {
        case "price":
          return a.price.min - b.price.min;
        case "range":
          return b.range - a.range;
        case "name":
          return a.name.localeCompare(b.name);
        case "launch":
          return (
            new Date(a.launchDate).getTime() -
            new Date(b.launchDate).getTime()
          );
        default:
          return 0;
      }
    });

    return result;
  }

  render() {
    const filtered = this.filterAndSort();
    this.updateStats(filtered);
    this.renderEVCards(filtered);
  }

  updateStats(filtered) {
    const resultCount = document.getElementById("resultCount");
    resultCount.textContent = `${filtered.length} vehicle${
      filtered.length !== 1 ? "s" : ""
    } found`;
  }

  renderEVCards(filtered) {
    const container = document.getElementById("evGrid");

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">⚡</div>
          <h3>No vehicles found</h3>
          <p>Try adjusting your filters to see more results</p>
          <button class="btn btn-outline" onclick="app.resetFilters()">Reset Filters</button>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered
      .map((ev) => this.createEVCard(ev))
      .join("");

    // Add click listeners to cards
    document.querySelectorAll(".ev-card").forEach((card) => {
      card.addEventListener("click", () => {
        const evId = card.dataset.evId;
        const ev = evModels.find((e) => e.id === evId);
        this.openModal(ev);
      });
    });
  }

  createEVCard(ev) {
    const avgPrice = (ev.price.min + ev.price.max) / 2;
    const priceDisplay =
      ev.price.min === ev.price.max
        ? `SGD ${ev.price.min.toLocaleString()}`
        : `SGD ${ev.price.min.toLocaleString()} - ${ev.price.max.toLocaleString()}`;

    const statusClass =
      ev.status === "Available" ? "status-available" : "status-coming";
    const statusText =
      ev.status === "Available" ? "✓ Available" : "Coming Soon";

    return `
      <div class="ev-card" data-ev-id="${ev.id}">
        <div class="card-header">
          <div>
            <p class="card-brand">${ev.brand}</p>
            <h3 class="card-name">${ev.name}</h3>
          </div>
          <span class="badge ${statusClass}">${statusText}</span>
        </div>

        <div class="card-badges">
          <span class="badge-secondary">${ev.category}</span>
          <span class="badge-secondary">${ev.quarter}</span>
        </div>

        <div class="card-price">
          <div class="price-icon">💰</div>
          <div>
            <p class="price-label">Price</p>
            <p class="price-value">${priceDisplay}</p>
          </div>
        </div>

        <div class="card-specs">
          <div class="spec-item">
            <div class="spec-icon">📏</div>
            <span class="spec-label">Range</span>
            <p class="spec-value">${ev.range} km</p>
          </div>
          <div class="spec-item">
            <div class="spec-icon">⚡</div>
            <span class="spec-label">Power</span>
            <p class="spec-value">${ev.power} kW</p>
          </div>
          <div class="spec-item">
            <div class="spec-icon">🔋</div>
            <span class="spec-label">Fast Charge</span>
            <p class="spec-value">${ev.chargingTime.fast}m</p>
          </div>
          <div class="spec-item">
            <div class="spec-icon">👥</div>
            <span class="spec-label">Seats</span>
            <p class="spec-value">${ev.seating}</p>
          </div>
        </div>

        <div class="card-highlights">
          <p class="highlights-label">Key Features</p>
          <div class="highlights-list">
            ${ev.highlights
              .slice(0, 2)
              .map((h) => `<span class="highlight-tag">${h}</span>`)
              .join("")}
          </div>
        </div>

        ${
          ev.status === "Coming Soon"
            ? `
          <div class="card-launch">
            <span class="launch-icon">📅</span>
            <span>Launching ${new Date(ev.launchDate).toLocaleDateString(
              "en-SG",
              {
                month: "short",
                year: "numeric",
              }
            )}</span>
          </div>
        `
            : ""
        }
      </div>
    `;
  }

  openModal(ev) {
    this.selectedEV = ev;
    const modal = document.getElementById("detailModal");
    const modalContent = document.getElementById("modalContent");

    const avgPrice = (ev.price.min + ev.price.max) / 2;
    const priceDisplay =
      ev.price.min === ev.price.max
        ? `SGD ${ev.price.min.toLocaleString()}`
        : `SGD ${ev.price.min.toLocaleString()} - ${ev.price.max.toLocaleString()}`;

    const statusClass =
      ev.status === "Available" ? "status-available" : "status-coming";
    const statusText =
      ev.status === "Available" ? "✓ Available" : "Coming Soon";

    modalContent.innerHTML = `
      <div class="modal-header">
        <div>
          <p class="modal-brand">${ev.brand}</p>
          <h2 class="modal-title">${ev.name}</h2>
        </div>
        <span class="badge ${statusClass}">${statusText}</span>
      </div>

      <p class="modal-description">${ev.description}</p>

      <div class="modal-section">
        <h3 class="section-title">💰 Pricing</h3>
        <div class="modal-price">
          <p class="price-label">Price Range</p>
          <p class="price-value">${priceDisplay}</p>
        </div>
      </div>

      <div class="modal-section">
        <h3 class="section-title">📊 Performance</h3>
        <div class="modal-specs-grid">
          <div class="modal-spec">
            <div class="spec-icon">⚡</div>
            <p class="spec-label">Power Output</p>
            <p class="spec-value">${ev.power} kW</p>
            <p class="spec-subtext">${Math.round(ev.power * 1.34)} Bhp</p>
          </div>
          <div class="modal-spec">
            <div class="spec-icon">🔧</div>
            <p class="spec-label">Torque</p>
            <p class="spec-value">${ev.torque} Nm</p>
          </div>
          <div class="modal-spec">
            <div class="spec-icon">📏</div>
            <p class="spec-label">Range</p>
            <p class="spec-value">${ev.range} km</p>
          </div>
          <div class="modal-spec">
            <div class="spec-icon">👥</div>
            <p class="spec-label">Seating</p>
            <p class="spec-value">${ev.seating} seats</p>
          </div>
        </div>
      </div>

      <div class="modal-section">
        <h3 class="section-title">🔋 Charging</h3>
        <div class="modal-charging-grid">
          <div class="modal-charging">
            <p class="spec-label">Fast Charge (80%)</p>
            <p class="spec-value">${ev.chargingTime.fast} <span class="unit">min</span></p>
          </div>
          <div class="modal-charging">
            <p class="spec-label">Standard Charge (100%)</p>
            <p class="spec-value">${ev.chargingTime.standard} <span class="unit">hrs</span></p>
          </div>
        </div>
      </div>

      <div class="modal-section">
        <h3 class="section-title">🏷️ Classification</h3>
        <div class="classification-badges">
          <span class="badge-secondary">${ev.category}</span>
          <span class="badge-secondary">${ev.quarter}</span>
        </div>
      </div>

      <div class="modal-section">
        <h3 class="section-title">✨ Key Highlights</h3>
        <ul class="highlights-list-modal">
          ${ev.highlights.map((h) => `<li class="highlight-item">✓ ${h}</li>`).join("")}
        </ul>
      </div>

      ${
        ev.status === "Coming Soon"
          ? `
        <div class="modal-launch">
          <span class="launch-icon">📅</span>
          <div>
            <p class="launch-label">Expected Launch</p>
            <p class="launch-date">${new Date(ev.launchDate).toLocaleDateString(
              "en-SG",
              {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              }
            )}</p>
          </div>
        </div>
      `
          : ""
      }
    `;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  closeModal() {
    const modal = document.getElementById("detailModal");
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
  }

  resetFilters() {
    this.filters = {
      category: "All",
      status: "All",
      quarter: "All",
      priceMin: 0,
      priceMax: 1000000,
      rangeMin: 0,
      sortBy: "price",
    };

    document.getElementById("categoryFilter").value = "All";
    document.getElementById("statusFilter").value = "All";
    document.getElementById("quarterFilter").value = "All";
    document.getElementById("sortFilter").value = "price";
    document.getElementById("priceSlider").value = 1000000;
    document.getElementById("rangeSlider").value = 0;
    document.getElementById("priceValue").textContent = "SGD 1000k";
    document.getElementById("rangeValue").textContent = "0 km or more";

    this.render();
  }
}

// Initialize app when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  window.app = new EVApp();
});
