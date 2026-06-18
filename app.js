const CATEGORY_COLORS = {
  academic: "#4a9eff",
  landmark: "#f5c518",
  nature: "#4caf7d",
  cultural: "#c084fc",
  sports: "#fb923c"
};

const CATEGORY_LABELS = {
  academic: "Academic",
  landmark: "Landmark",
  nature: "Nature",
  cultural: "Cultural",
  sports: "Sports"
};

const LOCATION_IMAGES = {
  "main-gate": "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=400&fit=crop&auto=format",
  "qizhen-lake": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&auto=format",
  library: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=400&fit=crop&auto=format",
  mengminwei: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=400&fit=crop&auto=format",
  "sports-center": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop&auto=format",
  "yuanzheng-hall": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=400&fit=crop&auto=format",
  "life-sciences": "https://images.unsplash.com/photo-1532094349884-543559921517?w=800&h=400&fit=crop&auto=format"
};

const LOCATIONS = [
  {
    id: "main-gate",
    name: "Main Gate",
    nameZh: "紫金港正门",
    category: "landmark",
    x: 400,
    y: 545,
    description: "The majestic southern entrance to Zijingang Campus, framed by towering stone pillars bearing the university seal.",
    details: "Standing at the threshold of Zhejiang University's Zijingang Campus, the Main Gate serves as a grand ceremonial entrance. The imposing stone archway is inscribed with the university's founding year and motto 'Seeking Truth', reflecting ZJU's legacy of academic excellence.",
    established: "2002",
    fact: "The gate columns are carved from Zhejiang granite and weigh over 40 tons each.",
    hours: "Open 24 hours"
  },
  {
    id: "qizhen-lake",
    name: "Qizhen Lake",
    nameZh: "启真湖",
    category: "nature",
    x: 310,
    y: 290,
    description: "A serene artificial lake at the heart of Zijingang Campus, named to inspire truth-seeking.",
    details: "Qizhen Lake is the shimmering heart of Zijingang Campus. Ringed by willows, lotus flowers, and stone paths, it is a place for study, reflection, and campus memory.",
    established: "2002",
    fact: "The lake supports aquatic plants and is home to mandarin ducks year-round.",
    hours: "Always accessible"
  },
  {
    id: "library",
    name: "Zijingang Library",
    nameZh: "紫金港图书馆",
    category: "academic",
    x: 200,
    y: 175,
    description: "The intellectual crown of Zijingang Campus, housing millions of volumes across luminous reading halls.",
    details: "The Zijingang Library is a cathedral of knowledge, its glass facade catching the morning light. Reading rooms, digital resources, and quiet study spaces make it one of the most important daily destinations on campus.",
    established: "2004",
    fact: "During exam season, students queue before sunrise to claim reading seats.",
    hours: "Mon-Sun: 7:00 AM - 10:00 PM"
  },
  {
    id: "mengminwei",
    name: "Mengminwei Building",
    nameZh: "蒙民伟楼",
    category: "academic",
    x: 530,
    y: 180,
    description: "Home to the School of Management, this striking building supports case study, innovation, and collaboration.",
    details: "The Mengminwei Building houses academic programs, innovation labs, and learning spaces that blend modern open planning with campus courtyard traditions.",
    established: "2005",
    fact: "The building's rooftop garden is irrigated by collected rainwater.",
    hours: "Mon-Fri: 7:00 AM - 10:00 PM"
  },
  {
    id: "sports-center",
    name: "Sports Center",
    nameZh: "体育馆",
    category: "sports",
    x: 560,
    y: 400,
    description: "A large athletic complex hosting competitive sports, fitness training, and student events.",
    details: "The Sports Center includes courts, track facilities, training rooms, and event spaces. It turns evening practice into one of the most social rituals on campus.",
    established: "2006",
    fact: "The swimming pool has hosted national-level university competitions.",
    hours: "Daily: 6:00 AM - 10:00 PM"
  },
  {
    id: "yuanzheng-hall",
    name: "Yuanzheng Hall",
    nameZh: "远征堂",
    category: "cultural",
    x: 390,
    y: 155,
    description: "The grand ceremonial hall for graduations, concerts, and major university convocations.",
    details: "Yuanzheng Hall is Zhejiang University's premier ceremony and performance venue, with a sweeping auditorium for lectures, concerts, and graduation events.",
    established: "2003",
    fact: "Major academic lectures here often draw large online and in-person audiences.",
    hours: "Event-based; check university calendar"
  },
  {
    id: "life-sciences",
    name: "Life Sciences Building",
    nameZh: "生命科学大楼",
    category: "academic",
    x: 190,
    y: 360,
    description: "A research complex where biologists and geneticists pursue ambitious scientific discoveries.",
    details: "The Life Sciences Building is a flagship research complex for biological and medical sciences, with laboratories, specimen spaces, and transparent research zones.",
    established: "2008",
    fact: "Research conducted here has contributed to national medical and biological science initiatives.",
    hours: "Research staff: 24/7. Visitors by appointment."
  }
];

const FOOTPRINTS = {
  "main-gate": [350, 525, 100, 30],
  library: [155, 140, 90, 65],
  mengminwei: [488, 150, 85, 58],
  "sports-center": [510, 370, 100, 65],
  "yuanzheng-hall": [350, 128, 80, 55],
  "life-sciences": [148, 330, 85, 58]
};

const BACKGROUND_BUILDINGS = [
  [60, 60, 80, 50], [60, 120, 80, 50], [60, 330, 80, 50], [60, 390, 80, 50],
  [440, 60, 80, 50], [520, 60, 80, 50], [640, 60, 80, 50], [700, 60, 80, 50],
  [440, 350, 80, 50], [520, 350, 80, 50], [640, 330, 80, 50], [700, 330, 80, 50],
  [440, 470, 80, 50], [520, 470, 80, 50], [240, 470, 80, 50], [320, 470, 80, 50],
  [240, 60, 80, 50], [320, 60, 80, 50]
];

const state = {
  checked: new Set(),
  selected: null,
  scale: 1,
  offsetX: 0,
  offsetY: 0,
  panning: false,
  start: null,
  completedShown: false
};

const $ = (selector) => document.querySelector(selector);

const els = {
  map: $("#campusMap"),
  bg: $("#backgroundBuildings"),
  layer: $("#interactiveLayer"),
  checkCount: $("#checkCount"),
  topProgress: $("#topProgressBar"),
  dots: $("#progressDots"),
  progressLabel: $("#progressLabel"),
  getPassBtn: $("#getPassBtn"),
  modal: $("#modal"),
  modalBackdrop: $(".modal-backdrop"),
  modalImage: $("#modalImage"),
  modalCategory: $("#modalCategory"),
  modalNameZh: $("#modalNameZh"),
  modalTitle: $("#modalTitle"),
  modalDescription: $("#modalDescription"),
  modalDetails: $("#modalDetails"),
  modalHours: $("#modalHours"),
  modalEstablished: $("#modalEstablished"),
  modalFact: $("#modalFact"),
  closeModal: $("#closeModal"),
  checkInBtn: $("#checkInBtn"),
  toast: $("#toast"),
  toastName: $("#toastName"),
  overlay: $("#completionOverlay"),
  viewPass: $("#viewPass"),
  continueExploring: $("#continueExploring"),
  mapView: $("#mapView"),
  publicationView: $("#publicationView"),
  passCards: $("#passCards"),
  passDate: $("#passDate"),
  exploreAgain: $("#exploreAgain"),
  savePass: $("#savePass")
};

function svg(name, attrs = {}, children = "") {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  if (children) node.innerHTML = children;
  return node;
}

function renderBackgroundBuildings() {
  els.bg.innerHTML = "";
  BACKGROUND_BUILDINGS.forEach(([x, y, width, height]) => {
    els.bg.appendChild(svg("rect", { x, y, width, height, rx: 3, class: "building" }));
  });
}

function renderLocations() {
  els.layer.innerHTML = "";
  LOCATIONS.forEach((loc) => {
    const group = svg("g", { class: `loc-group ${state.checked.has(loc.id) ? "checked" : ""}`, "data-id": loc.id });
    const color = CATEGORY_COLORS[loc.category];
    const footprint = FOOTPRINTS[loc.id];

    if (footprint) {
      const [x, y, width, height] = footprint;
      group.appendChild(svg("rect", {
        x, y, width, height, rx: 3,
        class: "interactive-building",
        fill: state.checked.has(loc.id) ? `${color}22` : "url(#buildingGrad)",
        stroke: state.checked.has(loc.id) ? color : "rgba(30,60,100,0.8)"
      }));
    }

    if (state.checked.has(loc.id)) {
      group.appendChild(svg("circle", { cx: loc.x, cy: loc.y, r: 28, fill: `${color}12`, filter: "url(#softGlow)" }));
      group.appendChild(svg("circle", { cx: loc.x, cy: loc.y, r: 22, fill: "none", stroke: color, "stroke-width": 1.4, opacity: 0.45 }));
    }

    group.appendChild(svg("circle", {
      cx: loc.x, cy: loc.y, r: state.checked.has(loc.id) ? 12 : 10,
      class: "loc-pin",
      fill: state.checked.has(loc.id) ? color : `${color}33`,
      stroke: color
    }));
    group.appendChild(svg("circle", { cx: loc.x, cy: loc.y, r: state.checked.has(loc.id) ? 4 : 3, class: "loc-dot", fill: state.checked.has(loc.id) ? "#07101f" : color }));

    if (state.checked.has(loc.id)) {
      group.appendChild(svg("text", { x: loc.x, y: loc.y + 5, class: "check-mark" }, "✓"));
    }

    const label = svg("g", { class: "label-group" });
    label.appendChild(svg("rect", { x: loc.x - 52, y: loc.y - 38, width: 104, height: 22, rx: 5, class: "loc-label-bg", stroke: `${color}55` }));
    label.appendChild(svg("text", { x: loc.x, y: loc.y - 22, class: "loc-label", fill: color }, loc.name));
    if (!state.checked.has(loc.id)) label.style.opacity = "0";
    group.appendChild(label);

    group.addEventListener("mouseenter", () => { label.style.opacity = "1"; });
    group.addEventListener("mouseleave", () => { if (!state.checked.has(loc.id)) label.style.opacity = "0"; });
    group.addEventListener("click", (event) => {
      event.stopPropagation();
      openModal(loc.id);
    });

    els.layer.appendChild(group);
  });
}

function updateProgress() {
  const count = state.checked.size;
  els.checkCount.textContent = count;
  els.topProgress.style.width = `${(count / LOCATIONS.length) * 100}%`;
  els.progressLabel.innerHTML = count >= LOCATIONS.length
    ? "All 7 visited!"
    : `<strong>${count}</strong>/${LOCATIONS.length} locations visited`;
  els.getPassBtn.hidden = count < LOCATIONS.length;

  els.dots.innerHTML = "";
  LOCATIONS.forEach((_, index) => {
    const dot = document.createElement("span");
    if (index < count) dot.className = "done";
    els.dots.appendChild(dot);
  });
}

function render() {
  renderLocations();
  updateProgress();
  applyMapTransform();
}

function openModal(id) {
  const loc = LOCATIONS.find((item) => item.id === id);
  if (!loc) return;
  state.selected = loc;
  const color = CATEGORY_COLORS[loc.category];
  const checked = state.checked.has(loc.id);

  els.modalImage.style.backgroundImage = `linear-gradient(rgba(7,16,31,.15), rgba(7,16,31,.7)), url("${LOCATION_IMAGES[loc.id]}")`;
  els.modalCategory.textContent = CATEGORY_LABELS[loc.category];
  els.modalCategory.style.color = color;
  els.modalCategory.style.border = `1px solid ${color}55`;
  els.modalCategory.style.background = `${color}22`;
  els.modalNameZh.textContent = loc.nameZh;
  els.modalTitle.textContent = loc.name;
  els.modalDescription.textContent = loc.description;
  els.modalDetails.textContent = loc.details;
  els.modalHours.textContent = loc.hours;
  els.modalEstablished.textContent = loc.established;
  els.modalFact.textContent = loc.fact;
  els.checkInBtn.textContent = checked ? "✓ Visited" : "✦ Check In Here";
  els.checkInBtn.classList.toggle("visited", checked);
  els.modal.hidden = false;
}

function closeModal() {
  els.modal.hidden = true;
  state.selected = null;
}

function checkInSelected() {
  if (!state.selected || state.checked.has(state.selected.id)) return;
  state.checked.add(state.selected.id);
  const name = state.selected.nameZh || state.selected.name;
  closeModal();
  showToast(name);
  render();

  if (state.checked.size >= LOCATIONS.length && !state.completedShown) {
    state.completedShown = true;
    setTimeout(() => { els.overlay.hidden = false; }, 500);
  }
}

function showToast(name) {
  els.toastName.textContent = name;
  els.toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    els.toast.hidden = true;
  }, 2500);
}

function showPublication() {
  els.overlay.hidden = true;
  els.mapView.hidden = true;
  els.publicationView.hidden = false;
  const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  els.passDate.textContent = `This certifies a complete exploration of Zhejiang University's Zijingang Campus on ${today}.`;
  els.passCards.innerHTML = "";

  LOCATIONS.forEach((loc, index) => {
    const card = document.createElement("article");
    card.className = "pass-card";
    card.innerHTML = `
      <div class="pass-card-image" style="background-image:url('${LOCATION_IMAGES[loc.id]}')">
        <div class="pass-number">${index + 1}</div>
        <div class="pass-card-title">
          <p>${loc.nameZh}</p>
          <h3>${loc.name}</h3>
        </div>
      </div>
      <div class="pass-card-body">
        <p>${loc.description}</p>
        <p class="fact">${loc.fact}</p>
      </div>
    `;
    els.passCards.appendChild(card);
  });
}

function resetExperience() {
  state.checked.clear();
  state.completedShown = false;
  els.overlay.hidden = true;
  els.publicationView.hidden = true;
  els.mapView.hidden = false;
  state.scale = 1;
  state.offsetX = 0;
  state.offsetY = 0;
  render();
}

function applyMapTransform() {
  els.map.style.transform = `translate(${state.offsetX}px, ${state.offsetY}px) scale(${state.scale})`;
}

function bindPanAndZoom() {
  const stage = $(".map-stage");
  stage.addEventListener("wheel", (event) => {
    event.preventDefault();
    state.scale = Math.min(3, Math.max(0.6, state.scale - event.deltaY * 0.001));
    applyMapTransform();
  }, { passive: false });

  stage.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".loc-group")) return;
    state.panning = true;
    state.start = { x: event.clientX, y: event.clientY, ox: state.offsetX, oy: state.offsetY };
    stage.setPointerCapture(event.pointerId);
  });

  stage.addEventListener("pointermove", (event) => {
    if (!state.panning || !state.start) return;
    state.offsetX = state.start.ox + event.clientX - state.start.x;
    state.offsetY = state.start.oy + event.clientY - state.start.y;
    applyMapTransform();
  });

  const stop = () => {
    state.panning = false;
    state.start = null;
  };
  stage.addEventListener("pointerup", stop);
  stage.addEventListener("pointerleave", stop);
}

$("#zoomIn").addEventListener("click", () => {
  state.scale = Math.min(3, state.scale + 0.2);
  applyMapTransform();
});

$("#zoomOut").addEventListener("click", () => {
  state.scale = Math.max(0.6, state.scale - 0.2);
  applyMapTransform();
});

$("#resetMap").addEventListener("click", () => {
  state.scale = 1;
  state.offsetX = 0;
  state.offsetY = 0;
  applyMapTransform();
});

els.closeModal.addEventListener("click", closeModal);
els.modalBackdrop.addEventListener("click", closeModal);
els.checkInBtn.addEventListener("click", checkInSelected);
els.getPassBtn.addEventListener("click", showPublication);
els.viewPass.addEventListener("click", showPublication);
els.continueExploring.addEventListener("click", () => {
  els.overlay.hidden = true;
});
els.exploreAgain.addEventListener("click", resetExperience);
els.savePass.addEventListener("click", () => window.print());

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

renderBackgroundBuildings();
bindPanAndZoom();
render();
