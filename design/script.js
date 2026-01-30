const API_ENDPOINTS = ["/api/v1/employees/", "/api/v1/employees"];
const palette = [
  "#3E7BFA",
  "#46B3A0",
  "#F47C2C",
  "#7B2A8A",
  "#1F2CCB",
  "#F2B84B",
];
const pageSize = 9;

const employeesGrid = document.getElementById("employeeGrid");
const searchInput = document.getElementById("globalSearch");
const statusFilter = document.getElementById("statusFilter");
const teamFilter = document.getElementById("teamFilter");
const activeFilters = document.getElementById("activeFilters");
const filterCount = document.getElementById("filterCount");
const resetFiltersBtn = document.getElementById("resetFilters");
const filterActionBtn = document.getElementById("filterAction");
const sortActionBtn = document.getElementById("sortAction");
const segmentedButtons = document.querySelectorAll(".view-btn");
const prevPageBtn = document.getElementById("prevPage");
const nextPageBtn = document.getElementById("nextPage");
const pageNumbers = document.getElementById("pageNumbers");

const kpiNodes = {
  total: document.querySelector('[data-kpi="total"]'),
  active: document.querySelector('[data-kpi="active"]'),
  teams: document.querySelector('[data-kpi="teams"]'),
  offices: document.querySelector('[data-kpi="offices"]'),
};

const state = {
  employees: [],
  filtered: [],
  search: "",
  status: "",
  team: "",
  view: "grid",
  sortNewest: true,
  currentPage: 1,
};

function hexToRgba(hex, alpha) {
  const sanitized = hex.replace("#", "");
  const bigint = parseInt(sanitized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function renderEmptyState(message = "Aucune donnée n’est disponible pour le moment.") {
  employeesGrid.innerHTML = `
    <div class="empty-state">
      <p>${message}</p>
      <span>Le backend renvoie ${state.employees.length ? "0 correspondances" : "pas encore de données"}</span>
    </div>
  `;
}

function renderLoading() {
  employeesGrid.innerHTML = `
    <div class="empty-state">
      <p>Chargement des employés…</p>
      <span>Connexion au endpoint principal en cours.</span>
    </div>
  `;
}

function buildPlaceholderEmployees() {
  const teams = ["Experience digitale", "Produit", "Talent", "Support"];
  const offices = ["Paris", "Remote", "Abidjan", "Lagos"];
  const statuses = ["Actif", "En mission", "En congé", "Absents"];
  return Array.from({ length: 12 }, (_, index) => ({
    id: index + 1,
    name: `Nom employé ${index + 1}`,
    position: "Intitulé du poste",
    employmentType: index % 2 === 0 ? "CDI" : "Temps partiel",
    manager: "Responsable hiérarchique",
    office: offices[index % offices.length],
    team: teams[index % teams.length],
    salary: "Confidentiel",
    status: statuses[index % statuses.length],
    avatar: "",
    updatedAt: new Date(Date.now() - index * 86400000).toISOString(),
  }));
}

function normalize(raw, index) {
  return {
    id: raw.id ?? index + 1,
    name: raw.full_name || raw.name || `Nom employé ${index + 1}`,
    position: raw.job_title || raw.position || "Intitulé du poste",
    employmentType: raw.employment_type || raw.type || "Type d’emploi",
    manager: raw.manager || raw.responsible || "Responsable hiérarchique",
    office: raw.office || raw.location || "Bureau",
    team: raw.team || raw.department || "Équipe",
    salary: raw.salary ?? "Confidentiel",
    status: raw.status || "Actif",
    avatar: raw.avatar_url || raw.photo || "",
    updatedAt: raw.updated_at || raw.start_date || new Date().toISOString(),
  };
}

function updateKpis(data) {
  if (!kpiNodes.total || !kpiNodes.active || !kpiNodes.teams || !kpiNodes.offices) {
    return;
  }
  const total = data.length;
  const active = data.filter((employee) => employee.status === "Actif").length;
  const teams = new Set(data.map((employee) => employee.team));
  const offices = new Set(data.map((employee) => employee.office));

  kpiNodes.total.textContent = total;
  kpiNodes.active.textContent = active;
  kpiNodes.teams.textContent = teams.size;
  kpiNodes.offices.textContent = offices.size;
}

function renderEmployeeCard(employee, index) {
  const accent = palette[index % palette.length];
  const badgeBg = hexToRgba(accent, 0.12);
  const badgeBorder = hexToRgba(accent, 0.3);
  const initials = employee.name
    .split(" ")
    .map((segment) => segment[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const avatar = employee.avatar
    ? `<img src="${employee.avatar}" alt="" loading="lazy" />`
    : `<span aria-hidden="true">${initials || "👤"}</span>`;

  return `
    <article
      class="employee-card"
      style="--highlight-color:${accent}; --badge-bg:${badgeBg}; --badge-border:${badgeBorder};"
    >
      <div class="employee-header">
        <div class="avatar" style="background:${hexToRgba(accent, 0.15)};">
          ${avatar}
        </div>
        <div>
          <p class="employee-name">${employee.name}</p>
          <p class="employee-position">${employee.position}</p>
        </div>
      </div>

      <div class="employee-meta">
        <span>Type : ${employee.employmentType}</span>
        <span>Responsable : ${employee.manager}</span>
        <span>Bureau : ${employee.office}</span>
        <span>Équipe : ${employee.team}</span>
        <span>Salaire : ${employee.salary}</span>
        <span>Statut : ${employee.status}</span>
      </div>

      <div class="badges">
        <span class="badge status-badge">${employee.status}</span>
        <span class="badge badge-team">${employee.team}</span>
        <span class="badge badge-office">${employee.office}</span>
      </div>

      <div class="actions">
        <button class="action-btn" aria-label="Voir">
          <span>👁️</span>
        </button>
        <button class="action-btn" aria-label="Éditer">
          <span>✏️</span>
        </button>
        <button class="action-btn" aria-label="Supprimer">
          <span>🗑️</span>
        </button>
      </div>
    </article>
  `;
}

function renderEmployees() {
  if (!state.filtered.length) {
    renderEmptyState();
    return;
  }

  const start = (state.currentPage - 1) * pageSize;
  const finish = start + pageSize;
  const pageItems = state.filtered.slice(start, finish);
  employeesGrid.innerHTML = pageItems
    .map((employee, index) => renderEmployeeCard(employee, start + index))
    .join("");
}

function renderFilterChips() {
  const chips = [];
  if (state.status) {
    chips.push(
      `<span class="filter-tall-chip" data-type="status" data-value="${state.status}">
        Statut : ${state.status}
        <span aria-hidden="true">×</span>
      </span>`
    );
  }
  if (state.team) {
    chips.push(
      `<span class="filter-tall-chip" data-type="team" data-value="${state.team}">
        Équipe : ${state.team}
        <span aria-hidden="true">×</span>
      </span>`
    );
  }
  if (state.search) {
    chips.push(
      `<span class="filter-tall-chip" data-type="search">
        Recherche : "${state.search}"
        <span aria-hidden="true">×</span>
      </span>`
    );
  }

  activeFilters.innerHTML = chips.join("");
  filterCount.textContent = state.filtered.length;

  activeFilters.querySelectorAll(".filter-tall-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const type = chip.dataset.type;
      if (type === "search") {
        state.search = "";
        searchInput.value = "";
      } else if (type === "status") {
        state.status = "";
        statusFilter.value = "";
      } else if (type === "team") {
        state.team = "";
        teamFilter.value = "";
      }
      applyFilters();
    });
  });
}

function applyFilters() {
  const searchTerm = state.search.trim().toLowerCase();
  state.filtered = state.employees
    .filter((employee) => {
      if (state.status && employee.status !== state.status) return false;
      if (state.team && employee.team !== state.team) return false;
      if (!searchTerm) return true;
      return (
        employee.name.toLowerCase().includes(searchTerm) ||
        employee.position.toLowerCase().includes(searchTerm) ||
        employee.team.toLowerCase().includes(searchTerm) ||
        employee.office.toLowerCase().includes(searchTerm)
      );
    })
    .sort((a, b) => {
      const dateA = new Date(a.updatedAt).getTime();
      const dateB = new Date(b.updatedAt).getTime();
      return state.sortNewest ? dateB - dateA : dateA - dateB;
    });

  state.currentPage = 1;
  renderEmployees();
  renderPagination();
  renderFilterChips();
  updateKpis(state.filtered);
}

function renderPagination() {
  const totalPages = Math.max(1, Math.ceil(state.filtered.length / pageSize));
  pageNumbers.innerHTML = "";
  for (let page = 1; page <= totalPages; page += 1) {
    const button = document.createElement("button");
    button.className = "page-btn";
    button.type = "button";
    button.textContent = page;
    if (page === state.currentPage) {
      button.classList.add("active");
    }
    button.addEventListener("click", () => {
      state.currentPage = page;
      renderEmployees();
      renderPagination();
    });
    pageNumbers.appendChild(button);
  }
  prevPageBtn.disabled = state.currentPage === 1;
  nextPageBtn.disabled = state.currentPage === totalPages;
}

function populateFilters() {
  const statusSet = new Set(state.employees.map((employee) => employee.status));
  const teamSet = new Set(state.employees.map((employee) => employee.team));

  statusFilter.innerHTML = `<option value="">Statut : Tous</option>`;
  teamFilter.innerHTML = `<option value="">Équipe / Catégorie</option>`;

  statusSet.forEach((status) => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    statusFilter.appendChild(option);
  });

  teamSet.forEach((team) => {
    const option = document.createElement("option");
    option.value = team;
    option.textContent = team;
    teamFilter.appendChild(option);
  });
}

function setView(view) {
  state.view = view;
  employeesGrid.dataset.view = view;
  employeesGrid.classList.toggle("list-view", view === "list");
  segmentedButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
}

function bindEvents() {
  searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    applyFilters();
  });

  statusFilter.addEventListener("change", (event) => {
    state.status = event.target.value;
    applyFilters();
  });

  teamFilter.addEventListener("change", (event) => {
    state.team = event.target.value;
    applyFilters();
  });

  filterActionBtn.addEventListener("click", () => {
    applyFilters();
  });

  sortActionBtn.addEventListener("click", () => {
    state.sortNewest = !state.sortNewest;
    sortActionBtn.textContent = state.sortNewest
      ? "Trier par : Plus récents"
      : "Trier par : Plus anciens";
    applyFilters();
  });

  segmentedButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setView(button.dataset.view);
    });
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.search = "";
    state.status = "";
    state.team = "";
    searchInput.value = "";
    statusFilter.value = "";
    teamFilter.value = "";
    applyFilters();
  });

  document.getElementById("addFilter").addEventListener("click", () => {
    searchInput.focus();
  });

  prevPageBtn.addEventListener("click", () => {
    if (state.currentPage > 1) {
      state.currentPage -= 1;
      renderEmployees();
      renderPagination();
    }
  });

  nextPageBtn.addEventListener("click", () => {
    const totalPages = Math.max(1, Math.ceil(state.filtered.length / pageSize));
    if (state.currentPage < totalPages) {
      state.currentPage += 1;
      renderEmployees();
      renderPagination();
    }
  });
}

async function loadEmployees() {
  renderLoading();
  for (const endpoint of API_ENDPOINTS) {
    try {
      const response = await fetch(endpoint, { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Fetch failed");
      }
      const payload = await response.json();
      const employees = Array.isArray(payload)
        ? payload
        : payload?.results ?? [];
      state.employees = employees.map((raw, index) => normalize(raw, index));
      populateFilters();
      applyFilters();
      return;
    } catch (error) {
      console.error(`Impossible d’atteindre ${endpoint}`, error);
    }
  }

  state.employees = buildPlaceholderEmployees().map((item, index) => normalize(item, index));
  populateFilters();
  applyFilters();
}

bindEvents();
setView(state.view);
loadEmployees();
