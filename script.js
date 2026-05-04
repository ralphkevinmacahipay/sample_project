const outcomeDomains = [
  "Diet Quality",
  "Food Security",
  "Livelihoods",
  "Environment",
  "Community Capacity",
];

const stageOrder = [
  "Production",
  "Aggregation/Storage",
  "Processing",
  "Distribution",
  "Consumption",
  "Support Systems",
];

const stageCode = {
  Production: "PR",
  "Aggregation/Storage": "AS",
  Processing: "PC",
  Distribution: "DS",
  Consumption: "CN",
  "Support Systems": "SS",
};

const skillRank = { basic: 1, intermediate: 2, advanced: 3 };
const resourceRank = { low: 1, medium: 2, high: 3 };

const interventionModules = [
  {
    id: "m1",
    title: "Climate-Resilient Home Gardening",
    stage: "Production",
    outcomes: ["Diet Quality", "Food Security", "Environment"],
    purpose:
      "Increase year-round access to diverse foods through small, resilient household plots.",
    howTo:
      "Assess household space, select resilient crops, set raised beds, schedule seedling cycles, and run weekly peer coaching.",
    adaptation:
      "Use salt-tolerant species, cyclone-safe garden layouts, and recycled water capture in drought periods.",
    materials: "Seeds, mulch, compost bins, hand tools, shade netting",
    duration: "6-12 weeks startup; ongoing maintenance",
    skills: "basic",
    resources: "low",
    context: ["coastal", "outer-island", "urban"],
    sustainability: ["soil", "water"],
    links: ["OneDrive field photos", "Canva garden IEC cards"],
    indicators: [
      "Vegetable diversity index",
      "Households with active home gardens",
    ],
  },
  {
    id: "m2",
    title: "Community Compost and Soil Recovery",
    stage: "Production",
    outcomes: ["Environment", "Food Security", "Community Capacity"],
    purpose: "Improve soil fertility while reducing organic waste.",
    howTo:
      "Map waste sources, train segregated collection, establish compost stations, and apply compost in shared plots.",
    adaptation:
      "Use covered composting for high rainfall and low-smoke biochar blending for poor soils.",
    materials:
      "Organic waste bins, compost bays, turning tools, moisture meter",
    duration: "8-week setup; 3-month compost cycle",
    skills: "intermediate",
    resources: "medium",
    context: ["coastal", "upland", "urban"],
    sustainability: ["soil", "waste"],
    links: ["Compost protocol PDF", "Field training video"],
    indicators: ["Volume of waste composted", "Soil organic matter"],
  },
  {
    id: "m3",
    title: "Seed Saving and Community Seed Bank",
    stage: "Aggregation/Storage",
    outcomes: ["Food Security", "Livelihoods", "Community Capacity"],
    purpose:
      "Protect climate-resilient local varieties and improve seasonal planting access.",
    howTo:
      "Train seed selection, dry and test seeds, catalog lots, and establish borrowing and replacement rules.",
    adaptation:
      "Use sealed moisture-proof storage and decentralized mini-seed banks for remote islands.",
    materials:
      "Seed envelopes, moisture absorbers, labeling sheets, lockable cabinet",
    duration: "4-6 weeks setup; seasonal cycles",
    skills: "intermediate",
    resources: "low",
    context: ["outer-island", "upland", "coastal"],
    sustainability: ["soil", "equity"],
    links: ["Seed bank template", "Excel seed catalog"],
    indicators: ["Seed viability rate", "Seed lots circulated"],
  },
  {
    id: "m4",
    title: "Collective Storage and Cooling Hub",
    stage: "Aggregation/Storage",
    outcomes: ["Food Security", "Livelihoods"],
    purpose: "Reduce post-harvest losses and stabilize local produce supply.",
    howTo:
      "Organize producer groups, assign intake standards, set low-energy cooling, and track incoming/outgoing volumes.",
    adaptation:
      "Use solar-powered coolers and insulated storage for intermittent electricity areas.",
    materials: "Crates, scales, cooling units, stock ledger",
    duration: "10-14 weeks startup",
    skills: "advanced",
    resources: "high",
    context: ["urban", "coastal", "outer-island"],
    sustainability: ["waste", "equity"],
    links: ["Storage SOP", "Cooling operation checklist"],
    indicators: ["Post-harvest loss reduction", "Volume stored"],
  },
  {
    id: "m5",
    title: "Food Drying and Safe Preservation",
    stage: "Processing",
    outcomes: ["Diet Quality", "Food Security", "Livelihoods"],
    purpose: "Extend shelf life and improve year-round nutritious food access.",
    howTo:
      "Select foods, standardize drying temperatures, train hygiene, package and label products.",
    adaptation:
      "Use solar dryers in high fuel-cost islands and moisture-safe packaging in humid zones.",
    materials: "Solar dryer, knives, trays, hygiene kit, food-grade packaging",
    duration: "3-5 weeks for initial training",
    skills: "basic",
    resources: "medium",
    context: ["coastal", "upland", "outer-island", "urban"],
    sustainability: ["waste", "livelihood"],
    links: ["Drying tutorial", "Food safety poster"],
    indicators: ["Kg of food preserved", "Spoilage incidents"],
  },
  {
    id: "m6",
    title: "Healthy Recipe and Cooking Labs",
    stage: "Consumption",
    outcomes: ["Diet Quality", "Community Capacity"],
    purpose:
      "Improve nutrition behavior through practical cooking demonstrations and peer learning.",
    howTo:
      "Run menu planning sessions, cooking demos, and household follow-ups using local foods.",
    adaptation:
      "Prioritize affordable ingredients, include no-electricity cooking options, and adapt to local taste preferences.",
    materials: "Recipe cards, cooking utensils, measuring tools",
    duration: "Monthly sessions",
    skills: "basic",
    resources: "low",
    context: ["urban", "coastal", "outer-island", "upland"],
    sustainability: ["equity", "waste"],
    links: ["Canva recipe series", "Nutrition facilitation guide"],
    indicators: ["Household diet diversity", "Attendance at cooking sessions"],
  },
  {
    id: "m7",
    title: "Local Market Linkages and Branding",
    stage: "Distribution",
    outcomes: ["Livelihoods", "Food Security"],
    purpose:
      "Improve producer income and market access for diverse local food products.",
    howTo:
      "Map buyers, align quality standards, launch branding, and schedule regular market days.",
    adaptation:
      "Use mixed online-offline selling channels in islands with transport disruptions.",
    materials: "Brand labels, transport crates, market calendars",
    duration: "8-10 weeks rollout",
    skills: "intermediate",
    resources: "medium",
    context: ["urban", "coastal", "outer-island"],
    sustainability: ["equity"],
    links: ["Market plan template", "Price tracking sheet"],
    indicators: ["Sales revenue", "Number of market channels"],
  },
  {
    id: "m8",
    title: "School and Youth Nutrition Clubs",
    stage: "Consumption",
    outcomes: ["Diet Quality", "Community Capacity", "Environment"],
    purpose:
      "Build long-term healthy food habits and local food appreciation among youth.",
    howTo:
      "Set weekly club sessions, practical gardening activities, and youth-led recipe contests.",
    adaptation:
      "Use low-cost visual tools and multilingual facilitation where literacy varies.",
    materials: "Activity kit, visual cards, garden starter packs",
    duration: "School term cycles",
    skills: "basic",
    resources: "low",
    context: ["urban", "coastal", "upland"],
    sustainability: ["equity", "soil"],
    links: ["Youth activity modules", "School action log"],
    indicators: ["Youth participation rate", "Nutrition knowledge score"],
  },
  {
    id: "m9",
    title: "Living Labs Co-Design Sessions",
    stage: "Support Systems",
    outcomes: ["Community Capacity", "Livelihoods", "Food Security"],
    purpose:
      "Co-create interventions and iterate with evidence from local implementation.",
    howTo:
      "Facilitate problem framing, prototype modules, test in pilot communities, and review results quarterly.",
    adaptation:
      "Use rotating venues across islands and remote feedback channels for dispersed communities.",
    materials: "Facilitation kit, feedback forms, prototype trackers",
    duration: "Quarterly cycles",
    skills: "advanced",
    resources: "medium",
    context: ["coastal", "urban", "outer-island", "upland"],
    sustainability: ["equity", "water", "soil"],
    links: ["Living lab facilitation pack", "Iteration tracker"],
    indicators: [
      "Prototype adoption rate",
      "Number of community-led adaptations",
    ],
  },
  {
    id: "m10",
    title: "Governance and MEL Coordination Unit",
    stage: "Support Systems",
    outcomes: ["Community Capacity", "Environment", "Food Security"],
    purpose:
      "Coordinate partners, monitor indicators, and sustain intervention quality.",
    howTo:
      "Define governance roles, set reporting calendars, maintain indicator dashboard, and host reflection sessions.",
    adaptation:
      "Align reporting with local government cycles and simplify data forms for low-connectivity contexts.",
    materials: "Indicator templates, reporting dashboard, governance charter",
    duration: "Initial 6-week setup; ongoing monthly review",
    skills: "advanced",
    resources: "medium",
    context: ["urban", "coastal", "outer-island", "upland"],
    sustainability: ["equity", "water", "waste", "soil"],
    links: ["MEL guide", "Governance SOP"],
    indicators: [
      "Reporting completeness",
      "Intervention adaptation actions taken",
    ],
  },
];

const planner = {
  latest: null,
};

const state = {
  selectedOutcomes: new Set(),
  selectedStages: new Set(),
  selectedModules: new Set(),
  contextFilter: "all",
  resourceFilter: "all",
  skillFilter: "all",
  sustainabilityFilter: "all",
  search: "",
  melEntries: [],
  activeDiagram: "toc",
};

const dom = {
  menuToggle: document.getElementById("menuToggle"),
  mainNav: document.getElementById("mainNav"),
  outcomeFilters: document.getElementById("outcomeFilters"),
  stageFilters: document.getElementById("stageFilters"),
  moduleGrid: document.getElementById("moduleGrid"),
  searchInput: document.getElementById("searchInput"),
  contextFilter: document.getElementById("contextFilter"),
  resourceFilter: document.getElementById("resourceFilter"),
  skillFilter: document.getElementById("skillFilter"),
  sustainabilityFilter: document.getElementById("sustainabilityFilter"),
  selectedModules: document.getElementById("selectedModules"),
  synergyGraph: document.getElementById("synergyGraph"),
  frameworkGraph: document.getElementById("frameworkGraph"),
  tabButtons: Array.from(document.querySelectorAll(".tab-btn")),
  plannerForm: document.getElementById("plannerForm"),
  plannerOutcomes: document.getElementById("plannerOutcomes"),
  plannerContext: document.getElementById("plannerContext"),
  plannerResources: document.getElementById("plannerResources"),
  plannerSkills: document.getElementById("plannerSkills"),
  plannerNotes: document.getElementById("plannerNotes"),
  planResults: document.getElementById("planResults"),
  downloadPdf: document.getElementById("downloadPdf"),
  downloadExcel: document.getElementById("downloadExcel"),
  melForm: document.getElementById("melForm"),
  melDate: document.getElementById("melDate"),
  melModule: document.getElementById("melModule"),
  melIndicator: document.getElementById("melIndicator"),
  melBaseline: document.getElementById("melBaseline"),
  melCurrent: document.getElementById("melCurrent"),
  melNotes: document.getElementById("melNotes"),
  melUpload: document.getElementById("melUpload"),
  melTableBody: document.getElementById("melTableBody"),
  languageToggle: document.getElementById("languageToggle"),
  profileDialog: document.getElementById("profileDialog"),
  openProfile: document.getElementById("openProfile"),
  closeProfile: document.getElementById("closeProfile"),
  profileForm: document.getElementById("profileForm"),
  profileName: document.getElementById("profileName"),
  profileCommunity: document.getElementById("profileCommunity"),
  profileRole: document.getElementById("profileRole"),
};

const frameworkDiagrams = {
  toc: `flowchart LR
  A[Inputs and Training] --> B[Production Diversity]
  B --> C[Aggregation and Storage]
  C --> D[Processing and Preservation]
  D --> E[Distribution and Market Access]
  E --> F[Healthy Diets and Nutrition]
  S1[Living Labs] -. iteration .-> B
  S2[Governance and MEL] -. feedback .-> C
  S2 -. adapt .-> D
  S3[Environmental Sustainability] -. safeguards .-> B
  S3 -. safeguards .-> D
  F --> O[Improved household food security, nutrition, and income]
  `,
  chain: `flowchart LR
  PR[Production] --> AS[Aggregation and Storage]
  AS --> PC[Processing]
  PC --> DS[Distribution]
  DS --> CN[Consumption]
  SS[Support Systems\nLiving Labs, Governance, MEL, Environment] -. supports .-> PR
  SS -. supports .-> AS
  SS -. supports .-> PC
  SS -. supports .-> DS
  SS -. supports .-> CN
  `,
  agro: `mindmap
  root((Agroecological\n10 Elements))
    Diversity
    Co-creation
    Synergies
    Efficiency
    Recycling
    Resilience
    Human and social values
    Culture and food traditions
    Responsible governance
    Circular and solidarity economy
  `,
};

const i18n = {
  en: {
    login: "Community Login",
  },
  local: {
    login: "Komyuniti Login",
  },
};

const melStorageKey = "cfah-mel-entries";
const profileStorageKey = "cfah-profile";
let melChart = null;

if (window.mermaid) {
  window.mermaid.initialize({ startOnLoad: false, theme: "default" });
}

function init() {
  buildFilterPills();
  buildPlannerOutcomes();
  buildMelModuleOptions();
  bindEvents();
  loadProfile();
  loadMelEntries();
  renderModules();
  renderSelectedModules();
  renderFrameworkDiagram();
  renderSynergyGraph();
  renderMelTable();
  renderMelChart();
  registerServiceWorker();
}

function bindEvents() {
  dom.menuToggle?.addEventListener("click", () => {
    const isOpen = dom.mainNav.classList.toggle("open");
    dom.menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  dom.searchInput?.addEventListener("input", (event) => {
    state.search = event.target.value.trim().toLowerCase();
    renderModules();
  });

  dom.contextFilter?.addEventListener("change", (event) => {
    state.contextFilter = event.target.value;
    renderModules();
  });

  dom.resourceFilter?.addEventListener("change", (event) => {
    state.resourceFilter = event.target.value;
    renderModules();
  });

  dom.skillFilter?.addEventListener("change", (event) => {
    state.skillFilter = event.target.value;
    renderModules();
  });

  dom.sustainabilityFilter?.addEventListener("change", (event) => {
    state.sustainabilityFilter = event.target.value;
    renderModules();
  });

  dom.tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.activeDiagram = button.dataset.diagram;
      dom.tabButtons.forEach((tab) => tab.classList.remove("active"));
      button.classList.add("active");
      renderFrameworkDiagram();
    });
  });

  dom.plannerForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    generatePlan();
  });

  dom.downloadPdf?.addEventListener("click", exportPlanPdf);
  dom.downloadExcel?.addEventListener("click", exportPlanCsv);

  dom.melForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    addMelEntry();
  });

  dom.melUpload?.addEventListener("change", handleMelUpload);

  dom.languageToggle?.addEventListener("change", (event) => {
    const language = event.target.value;
    dom.openProfile.textContent = i18n[language].login;
  });

  dom.openProfile?.addEventListener("click", () => {
    dom.profileDialog?.showModal();
  });

  dom.closeProfile?.addEventListener("click", () => {
    dom.profileDialog?.close();
  });

  dom.profileForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    saveProfile();
    dom.profileDialog?.close();
  });
}

function buildFilterPills() {
  outcomeDomains.forEach((outcome) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-pill";
    button.textContent = outcome;
    button.addEventListener("click", () => {
      toggleFromSet(state.selectedOutcomes, outcome);
      button.classList.toggle("is-active", state.selectedOutcomes.has(outcome));
      renderModules();
    });
    dom.outcomeFilters.append(button);
  });

  stageOrder.forEach((stage) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-pill";
    button.textContent = stage;
    button.addEventListener("click", () => {
      toggleFromSet(state.selectedStages, stage);
      button.classList.toggle("is-active", state.selectedStages.has(stage));
      renderModules();
    });
    dom.stageFilters.append(button);
  });
}

function buildPlannerOutcomes() {
  outcomeDomains.forEach((outcome) => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "plannerOutcome";
    checkbox.value = outcome;
    label.append(checkbox, document.createTextNode(` ${outcome}`));
    dom.plannerOutcomes.append(label);
  });
}

function buildMelModuleOptions() {
  interventionModules.forEach((module) => {
    const option = document.createElement("option");
    option.value = module.title;
    option.textContent = module.title;
    dom.melModule.append(option);
  });
}

function toggleFromSet(setValue, value) {
  if (setValue.has(value)) {
    setValue.delete(value);
    return;
  }
  setValue.add(value);
}

function getFilteredModules() {
  return interventionModules.filter((module) => {
    const outcomeMatch =
      !state.selectedOutcomes.size ||
      module.outcomes.some((outcome) => state.selectedOutcomes.has(outcome));

    const stageMatch =
      !state.selectedStages.size || state.selectedStages.has(module.stage);

    const contextMatch =
      state.contextFilter === "all" ||
      module.context.includes(state.contextFilter);

    const resourceMatch =
      state.resourceFilter === "all" ||
      module.resources === state.resourceFilter;

    const skillMatch =
      state.skillFilter === "all" || module.skills === state.skillFilter;

    const sustainabilityMatch =
      state.sustainabilityFilter === "all" ||
      module.sustainability.includes(state.sustainabilityFilter);

    const searchBlob =
      `${module.title} ${module.purpose} ${module.howTo} ${module.materials}`.toLowerCase();
    const searchMatch = !state.search || searchBlob.includes(state.search);

    return (
      outcomeMatch &&
      stageMatch &&
      contextMatch &&
      resourceMatch &&
      skillMatch &&
      sustainabilityMatch &&
      searchMatch
    );
  });
}

function renderModules() {
  const filtered = getFilteredModules();
  dom.moduleGrid.innerHTML = "";

  if (!filtered.length) {
    dom.moduleGrid.innerHTML = "<p>No modules match your filter settings.</p>";
    return;
  }

  filtered.forEach((module) => {
    const card = document.createElement("article");
    card.className = "module-card";

    const selected = state.selectedModules.has(module.id);
    const checked = selected ? "checked" : "";

    card.innerHTML = `
      <div class="module-top">
        <h3>${module.title}</h3>
        <label class="check-inline">
          <input type="checkbox" data-select-module="${module.id}" ${checked} />
          Connect
        </label>
      </div>
      <div>
        <span class="badge">${module.stage}</span>
        <span class="badge">${capitalize(module.skills)} skill</span>
        <span class="badge">${capitalize(module.resources)} resource</span>
      </div>
      <p><strong>Purpose:</strong> ${module.purpose}</p>
      <details>
        <summary>View How-To and Adaptation Guidance</summary>
        <p><strong>How-to:</strong> ${module.howTo}</p>
        <p><strong>Adaptation guidance:</strong> ${module.adaptation}</p>
        <p><strong>Required skills/materials:</strong> ${capitalize(module.skills)}; ${module.materials}</p>
        <p><strong>Duration:</strong> ${module.duration}</p>
        <p><strong>Monitoring indicators:</strong> ${module.indicators.join("; ")}</p>
        <p><strong>External resources:</strong> ${module.links.join(" | ")}</p>
      </details>
    `;

    const check = card.querySelector(`[data-select-module="${module.id}"]`);
    check.addEventListener("change", (event) => {
      if (event.target.checked) {
        state.selectedModules.add(module.id);
      } else {
        state.selectedModules.delete(module.id);
      }
      renderSelectedModules();
      renderSynergyGraph();
    });

    dom.moduleGrid.append(card);
  });
}

function renderSelectedModules() {
  const selected = interventionModules.filter((module) =>
    state.selectedModules.has(module.id),
  );

  if (!selected.length) {
    dom.selectedModules.innerHTML = "<p>No interventions selected yet.</p>";
    return;
  }

  const items = selected
    .sort((a, b) => stageOrder.indexOf(a.stage) - stageOrder.indexOf(b.stage))
    .map(
      (module) =>
        `<li>${module.title} <span class="badge">${module.stage}</span></li>`,
    )
    .join("");

  dom.selectedModules.innerHTML = `<ul>${items}</ul>`;
}

async function renderMermaid(target, graph) {
  if (!window.mermaid || !target) {
    return;
  }
  target.innerHTML = `<div class="mermaid">${graph}</div>`;
  await window.mermaid.run({ querySelector: `#${target.id} .mermaid` });
}

function getSynergyGraph() {
  const selected = interventionModules
    .filter((module) => state.selectedModules.has(module.id))
    .sort((a, b) => stageOrder.indexOf(a.stage) - stageOrder.indexOf(b.stage));

  if (selected.length < 2) {
    return `flowchart LR\nA[Select at least two interventions] --> B[Node map appears here]`;
  }

  const nodes = selected
    .map(
      (module) => `${module.id}[${module.title}\\n${stageCode[module.stage]}]`,
    )
    .join("\n");

  const links = [];
  for (let index = 0; index < selected.length - 1; index += 1) {
    links.push(`${selected[index].id} --> ${selected[index + 1].id}`);
  }

  // Add shared outcome links for stronger ToC coherence.
  for (let i = 0; i < selected.length; i += 1) {
    for (let j = i + 1; j < selected.length; j += 1) {
      const shared = selected[i].outcomes.filter((outcome) =>
        selected[j].outcomes.includes(outcome),
      );
      if (
        shared.length > 0 &&
        stageOrder.indexOf(selected[j].stage) -
          stageOrder.indexOf(selected[i].stage) >
          1
      ) {
        links.push(`${selected[i].id} -. ${shared[0]} .-> ${selected[j].id}`);
      }
    }
  }

  return `flowchart LR\n${nodes}\n${links.join("\n")}`;
}

function renderSynergyGraph() {
  const graph = getSynergyGraph();
  renderMermaid(dom.synergyGraph, graph);
}

function renderFrameworkDiagram() {
  renderMermaid(dom.frameworkGraph, frameworkDiagrams[state.activeDiagram]);
}

function generatePlan() {
  const selectedOutcomes = Array.from(
    document.querySelectorAll('input[name="plannerOutcome"]:checked'),
  ).map((input) => input.value);

  if (!selectedOutcomes.length) {
    dom.planResults.innerHTML =
      "Select at least one desired outcome to generate recommendations.";
    planner.latest = null;
    return;
  }

  const context = dom.plannerContext.value;
  const resources = dom.plannerResources.value;
  const skills = dom.plannerSkills.value;
  const notes = dom.plannerNotes.value.trim();

  const scored = interventionModules
    .map((module) => {
      let score = 0;
      score +=
        selectedOutcomes.filter((outcome) => module.outcomes.includes(outcome))
          .length * 3;
      score += module.context.includes(context) ? 2 : 0;
      score +=
        resourceRank[resources] >= resourceRank[module.resources] ? 2 : -2;
      score += skillRank[skills] >= skillRank[module.skills] ? 2 : -2;
      return { module, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .filter((item) => item.score > 0)
    .map((item) => item.module)
    .sort((a, b) => stageOrder.indexOf(a.stage) - stageOrder.indexOf(b.stage));

  if (!scored.length) {
    dom.planResults.innerHTML =
      "No strong match found. Try increasing available resources/skills or selecting different outcomes.";
    planner.latest = null;
    return;
  }

  const indicatorList = [
    ...new Set(scored.flatMap((module) => module.indicators)),
  ];

  planner.latest = {
    selectedOutcomes,
    context,
    resources,
    skills,
    notes,
    modules: scored,
    indicators: indicatorList,
    generatedAt: new Date().toISOString(),
  };

  const pathwayText = scored
    .map((module, index) => `${index + 1}. ${module.title} (${module.stage})`)
    .join("<br />");

  const indicatorsText = indicatorList
    .map((item) => `<li>${item}</li>`)
    .join("");

  dom.planResults.innerHTML = `
    <p><strong>Recommended pathway:</strong></p>
    <p>${pathwayText}</p>
    <p><strong>Outcome alignment:</strong> ${selectedOutcomes.join(", ")}</p>
    <p><strong>Context:</strong> ${context}; <strong>Resource:</strong> ${resources}; <strong>Skills:</strong> ${skills}</p>
    <p><strong>Priority notes:</strong> ${notes || "No additional notes provided."}</p>
    <p><strong>MEL indicators to track:</strong></p>
    <ul>${indicatorsText}</ul>
  `;

  // Mirror selected modules from the recommended path for quick synergy mapping.
  state.selectedModules = new Set(scored.map((module) => module.id));
  renderModules();
  renderSelectedModules();
  renderSynergyGraph();
}

function exportPlanPdf() {
  if (!planner.latest || !window.jspdf) {
    alert("Generate a plan first before downloading PDF.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const lineGap = 17;
  let y = 42;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("CFaH Intervention Plan Summary", 40, y);
  y += lineGap * 1.5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  const headerLines = [
    `Generated: ${new Date(planner.latest.generatedAt).toLocaleString()}`,
    `Outcomes: ${planner.latest.selectedOutcomes.join(", ")}`,
    `Context: ${planner.latest.context}`,
    `Resource level: ${planner.latest.resources}; Skills: ${planner.latest.skills}`,
    `Notes: ${planner.latest.notes || "None"}`,
    "Recommended pathway:",
  ];

  headerLines.forEach((line) => {
    const split = doc.splitTextToSize(line, 510);
    doc.text(split, 40, y);
    y += lineGap * split.length;
  });

  planner.latest.modules.forEach((module, index) => {
    const line = `${index + 1}. ${module.title} (${module.stage})`;
    const split = doc.splitTextToSize(line, 510);
    doc.text(split, 52, y);
    y += lineGap * split.length;
    if (y > 760) {
      doc.addPage();
      y = 42;
    }
  });

  y += lineGap * 0.5;
  doc.setFont("helvetica", "bold");
  doc.text("MEL indicators", 40, y);
  y += lineGap;
  doc.setFont("helvetica", "normal");

  planner.latest.indicators.forEach((indicator) => {
    const split = doc.splitTextToSize(`- ${indicator}`, 510);
    doc.text(split, 52, y);
    y += lineGap * split.length;
    if (y > 760) {
      doc.addPage();
      y = 42;
    }
  });

  doc.save("cfah-intervention-plan.pdf");
}

function exportPlanCsv() {
  if (!planner.latest) {
    alert("Generate a plan first before downloading Excel/CSV.");
    return;
  }

  const rows = [
    ["Generated", planner.latest.generatedAt],
    ["Outcomes", planner.latest.selectedOutcomes.join(" | ")],
    ["Context", planner.latest.context],
    ["Resource Level", planner.latest.resources],
    ["Skill Level", planner.latest.skills],
    ["Notes", planner.latest.notes],
    [],
    ["Pathway Order", "Module", "Stage", "Purpose"],
  ];

  planner.latest.modules.forEach((module, index) => {
    rows.push([String(index + 1), module.title, module.stage, module.purpose]);
  });

  rows.push([]);
  rows.push(["MEL Indicators"]);
  planner.latest.indicators.forEach((indicator) => rows.push([indicator]));

  const csv = rows
    .map((row) =>
      row
        .map((cell = "") => `"${String(cell).replaceAll('"', '""')}"`)
        .join(","),
    )
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "cfah-intervention-plan.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function addMelEntry() {
  const entry = {
    date: dom.melDate.value,
    module: dom.melModule.value,
    indicator: dom.melIndicator.value.trim(),
    baseline: Number(dom.melBaseline.value),
    current: Number(dom.melCurrent.value),
    notes: dom.melNotes.value.trim(),
  };

  if (!entry.date || !entry.module || !entry.indicator) {
    return;
  }

  state.melEntries.push(entry);
  persistMelEntries();
  renderMelTable();
  renderMelChart();
  dom.melForm.reset();
}

function renderMelTable() {
  dom.melTableBody.innerHTML = "";
  if (!state.melEntries.length) {
    dom.melTableBody.innerHTML =
      '<tr><td colspan="5">No MEL entries yet. Add data points or upload CSV.</td></tr>';
    return;
  }

  const sorted = [...state.melEntries].sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  sorted.forEach((entry) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${entry.date}</td>
      <td>${entry.module}</td>
      <td>${entry.indicator}</td>
      <td>${entry.baseline}</td>
      <td>${entry.current}</td>
    `;
    dom.melTableBody.append(row);
  });
}

function renderMelChart() {
  const canvas = document.getElementById("melChart");
  if (!canvas || !window.Chart) {
    return;
  }

  const sorted = [...state.melEntries].sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  const labels = sorted.map((entry) => entry.date);
  const values = sorted.map((entry) => entry.current);

  if (melChart) {
    melChart.destroy();
  }

  melChart = new window.Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Current indicator values",
          data: values,
          borderColor: "#0f8f5a",
          backgroundColor: "rgba(52, 179, 176, 0.2)",
          tension: 0.32,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
        },
      },
      plugins: {
        legend: {
          display: true,
        },
      },
    },
  });
}

function handleMelUpload(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    const text = String(reader.result || "");
    const lines = text.split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) {
      return;
    }

    // Expected CSV columns: date,module,indicator,baseline,current,notes
    const entries = lines.slice(1).map((line) => {
      const cells = parseCsvLine(line);
      return {
        date: cells[0] || "",
        module: cells[1] || "",
        indicator: cells[2] || "",
        baseline: Number(cells[3] || 0),
        current: Number(cells[4] || 0),
        notes: cells[5] || "",
      };
    });

    state.melEntries = state.melEntries.concat(
      entries.filter((entry) => entry.date && entry.indicator),
    );
    persistMelEntries();
    renderMelTable();
    renderMelChart();
  };
  reader.readAsText(file);
}

function parseCsvLine(line) {
  const cells = [];
  let current = "";
  let inQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"') {
      const nextChar = line[index + 1];
      if (inQuotes && nextChar === '"') {
        current += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (character === "," && !inQuotes) {
      cells.push(current.trim());
      current = "";
    } else {
      current += character;
    }
  }
  cells.push(current.trim());
  return cells;
}

function persistMelEntries() {
  localStorage.setItem(melStorageKey, JSON.stringify(state.melEntries));
}

function loadMelEntries() {
  const raw = localStorage.getItem(melStorageKey);
  if (!raw) {
    return;
  }
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      state.melEntries = parsed;
    }
  } catch (error) {
    state.melEntries = [];
  }
}

function saveProfile() {
  const profile = {
    name: dom.profileName.value.trim(),
    community: dom.profileCommunity.value.trim(),
    role: dom.profileRole.value,
  };

  localStorage.setItem(profileStorageKey, JSON.stringify(profile));
  if (profile.name) {
    dom.openProfile.textContent = `${profile.name} (${profile.role})`;
  }
}

function loadProfile() {
  const raw = localStorage.getItem(profileStorageKey);
  if (!raw) {
    return;
  }
  try {
    const profile = JSON.parse(raw);
    if (!profile || typeof profile !== "object") {
      return;
    }
    dom.profileName.value = profile.name || "";
    dom.profileCommunity.value = profile.community || "";
    dom.profileRole.value = profile.role || "facilitator";
    if (profile.name) {
      dom.openProfile.textContent = `${profile.name} (${profile.role || "facilitator"})`;
    }
  } catch (error) {
    localStorage.removeItem(profileStorageKey);
  }
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {
      // Safe fallback if service worker is not supported by host context.
    });
  }
}

init();
