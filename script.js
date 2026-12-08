
/* =========================================
   WESH KAYEN? JAVASCRIPT
   Events + countdown + community plans
   + favourites + map + language selector
========================================= */

/* 1. EVENT LISTINGS
   Dates use Algiers local time (UTC+1).
   Source details are from the supplied listings.
*/

const events = [
  {
    id: "raina-rai",
    title: "Raïna Raï et Caméléon en concert",
    category: "music",
    icon: "♫",
    date: "2026-12-09T19:30:00+01:00",
    dateLabel: "9 December 2026 · 19:30",
    place: "Algiers Opera House, Ouled Fayet",
    description: "A live concert pairing Raïna Raï and Caméléon, mixing raï and rock.",
    price: "Ticketed · Check organiser",
    source: "https://dzdia.com/event/raina-rai-et-cameleon-en-concert-a-alger/",
    lat: 36.7085,
    lng: 2.9475
  },
  {
    id: "film-festival",
    title: "13e Festival international du film d’Alger",
    category: "culture",
    icon: "🎬",
    date: "2026-12-05T10:00:00+01:00",
    endDate: "2026-12-12T17:00:00+01:00",
    dateLabel: "5–12 December 2026",
    place: "Multiple venues across Algiers",
    description: "The 13th Algiers International Film Festival, with screenings across the city.",
    price: "Check screening and ticket details",
    source: "https://www.dzevent.com/events/13e-festival-international-du-film-d-alger-aiff-2026-mwqo2zt7",
    lat: 36.7538,
    lng: 3.0588
  },
  {
    id: "theatre-festival",
    title: "Festival national du théâtre professionnel",
    category: "culture",
    icon: "🎭",
    date: "2026-12-22T10:00:00+01:00",
    endDate: "2026-12-31T20:00:00+01:00",
    dateLabel: "22–31 December 2026",
    place: "Théâtre National Algérien, Place Port Saïd",
    description: "A showcase of Algerian professional theatre productions.",
    price: "Check organiser",
    source: "https://joinmeeps.com/fr/event/festival-national-du-theatre-professionnel-fntp-g4c5wp1t",
    lat: 36.7844,
    lng: 3.0617
  },
  {
    id: "fpa",
    title: "FPA 2026 & EXPOFINANCES",
    category: "business",
    icon: "✧",
    date: "2026-12-17T10:00:00+01:00",
    endDate: "2026-12-26T18:00:00+01:00",
    dateLabel: "17–26 December 2026",
    place: "Palais des Expositions SAFEX, Pins Maritimes",
    description: "The 34th Algerian Production Fair alongside an exhibition for banking, insurance and financial products.",
    price: "Check admission",
    source: "https://www.algeriaexhibitions.dz/en/calendar",
    lat: 36.7395,
    lng: 3.1815
  },
  {
    id: "cosmetica",
    title: "COSMETICA AFRICA 2027",
    category: "business",
    icon: "✿",
    date: "2027-01-13T10:00:00+01:00",
    endDate: "2027-01-16T18:00:00+01:00",
    dateLabel: "13–16 January 2027",
    place: "Palais des Expositions SAFEX",
    description: "International exhibition for cosmetics, perfumery and hygiene.",
    price: "Check admission",
    source: "https://www.algeriaexhibitions.dz/en/events",
    lat: 36.7395,
    lng: 3.1815
  },
  {
    id: "devfest",
    title: "DevFest Algiers 2026",
    category: "tech",
    icon: "⌘",
    date: "2026-12-02T09:00:00+01:00",
    endDate: "2026-12-12T17:00:00+01:00",
    dateLabel: "2–12 December 2026",
    place: "Higher National School of Computer Science, Bab Ezzouar",
    description: "A developer event featuring talks on Google technologies and AI, followed by a hackathon. The supplied listing describes free registration.",
    price: "Free registration listed",
    source: "https://tickdz.com/events/devfest-algiers-2026-bb972fc2",
    lat: 36.7135,
    lng: 3.1823
  },
  {
    id: "diaspora-conference",
    title: "International Conference on African Diaspora and Transatlantic Studies",
    category: "tech",
    icon: "✎",
    date: "2026-12-16T09:00:00+01:00",
    endDate: "2026-12-17T18:00:00+01:00",
    dateLabel: "16–17 December 2026",
    place: "Sofitel Algiers Hamma Garden",
    description: "Academic research conference on African diaspora and transatlantic studies.",
    price: "Check registration",
    source: "https://conferencenext.com/event-icadts-algiers-dz-202612-101186319",
    lat: 36.7457,
    lng: 3.0737
  },
  {
    id: "gerontology",
    title: "International Forum on Gerontology and Elder Wellness",
    category: "tech",
    icon: "✚",
    date: "2026-12-22T09:00:00+01:00",
    endDate: "2026-12-23T18:00:00+01:00",
    dateLabel: "22–23 December 2026",
    place: "Sofitel Algiers Hamma Garden",
    description: "A forum for researchers and healthcare professionals focused on healthy ageing.",
    price: "Check registration",
    source: "https://v0-academic-world-research.vercel.app/conference/102219298",
    lat: 36.7457,
    lng: 3.0737
  },
  {
    id: "ewaste",
    title: "International Conference on E-Waste Management",
    category: "tech",
    icon: "♻",
    date: "2026-12-24T09:00:00+01:00",
    endDate: "2026-12-25T18:00:00+01:00",
    dateLabel: "24–25 December 2026",
    place: "Sofitel Algiers Hamma Garden",
    description: "Conference covering e-waste management and circular economy strategies.",
    price: "Check registration",
    source: "https://academicworldresearch.org/event-icewmce-algiers-dz-202612-101232930",
    lat: 36.7457,
    lng: 3.0737
  }
];


/* 2. SMALL HELPERS */

const $ = (selector) => document.querySelector(selector);

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Browser storage is unavailable.", error);
  }
}

function getCountdown(dateString, endDateString) {
  const now = Date.now();
  const start = new Date(dateString).getTime();
  const end = endDateString ? new Date(endDateString).getTime() : start;

  if (now > end) return "This event has ended";
  if (now >= start) return "Happening now!";

  const remaining = start - now;
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  return `Starts in ${days}d ${hours}h ${minutes}m ${seconds}s`;
}


/* 3. FAVOURITES */

let savedEvents = readStorage("wk_saved_events", []);

function saveEvent(id) {
  if (savedEvents.includes(id)) {
    savedEvents = savedEvents.filter(item => item !== id);
  } else {
    savedEvents.push(id);
  }

  writeStorage("wk_saved_events", savedEvents);
  renderEvents();
  renderSaved();
}


/* 4. EVENT CARDS */

function eventCard(event) {
  const saved = savedEvents.includes(event.id);

  return `
    <article class="event-card">
      <div class="event-art ${event.category}">
        ${event.icon}
        <small>ALGIERS · DZ</small>
      </div>
      <div class="event-body">
        <span class="event-date">${escapeHTML(event.dateLabel)}</span>
        <h3>${escapeHTML(event.title)}</h3>
        <div class="event-meta">
          <div>⌖ ${escapeHTML(event.place)}</div>
          <div>✳ ${escapeHTML(event.description)}</div>
        </div>
        <span class="event-price">${escapeHTML(event.price)}</span>
        <div class="countdown" data-countdown="${event.id}">
          ${getCountdown(event.date, event.endDate)}
        </div>
        <div class="event-actions">
          <button class="small-button" data-details="${event.id}">Details</button>
          <button class="heart-button ${saved ? "saved" : ""}"
            data-save="${event.id}" aria-label="Save event">
            ${saved ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderEvents() {
  const search = ($("#eventSearch").value || "").toLowerCase().trim();
  const category = $("#eventCategory").value;

  const filtered = events.filter(event => {
    const matchesSearch =
      `${event.title} ${event.place} ${event.description}`.toLowerCase().includes(search);
    const matchesCategory = category === "all" || event.category === category;
    return matchesSearch && matchesCategory;
  });

  $("#eventsGrid").innerHTML = filtered.map(eventCard).join("");
  $("#eventCount").textContent = `${filtered.length} event(s) listed`;
  updateCountdowns();
}

function renderSaved() {
  const chosen = events.filter(event => savedEvents.includes(event.id));
  $("#savedGrid").innerHTML = chosen.map(eventCard).join("");
  $("#emptySaved").hidden = chosen.length > 0;
}

function updateCountdowns() {
  document.querySelectorAll("[data-countdown]").forEach(element => {
    const event = events.find(item => item.id === element.dataset.countdown);
    if (event) element.textContent = getCountdown(event.date, event.endDate);
  });
}


/* 5. EVENT DETAILS */

function showEventDetails(id) {
  const event = events.find(item => item.id === id);
  if (!event) return;

  $("#modalContent").innerHTML = `
    <span class="eyebrow">EVENT IN ALGIERS</span>
    <h2>${escapeHTML(event.title)}</h2>
    <p><strong>Date:</strong> ${escapeHTML(event.dateLabel)}</p>
    <p><strong>Place:</strong> ${escapeHTML(event.place)}</p>
    <p>${escapeHTML(event.description)}</p>
    <p><strong>Admission:</strong> ${escapeHTML(event.price)}</p>
    <div class="countdown">${getCountdown(event.date, event.endDate)}</div>
    <a class="modal-source" href="${escapeHTML(event.source)}" target="_blank" rel="noopener noreferrer">
      Check the supplied event source ↗
    </a>
    <p class="form-footnote">Please confirm the event details with its organiser before attending.</p>
  `;

  $("#eventModal").classList.add("open");
}

function closeModal() {
  $("#eventModal").classList.remove("open");
}


/* 6. COMMUNITY PLANS
   Saved locally on this browser only.
*/

let communityPlans = readStorage("wk_community_plans", []);

function renderCommunityPlans() {
  const grid = $("#communityGrid");

  if (!communityPlans.length) {
    grid.innerHTML = "";
    $("#emptyPlans").hidden = false;
    return;
  }

  $("#emptyPlans").hidden = true;

  grid.innerHTML = communityPlans.map(plan => {
    const joined = plan.joined || 0;
    const spots = Number(plan.spots) || 1;
    const full = joined >= spots;
    const percentage = Math.min(100, (joined / spots) * 100);

    return `
      <article class="community-card">
        <span class="plan-tag">COMMUNITY PLAN · ${escapeHTML(plan.cost)}</span>
        <h4>${escapeHTML(plan.title)}</h4>
        <p>${escapeHTML(plan.description)}</p>
        <div class="plan-details">
          <div>▦ ${escapeHTML(plan.date)} · ${escapeHTML(plan.time)}</div>
          <div>⌖ ${escapeHTML(plan.place)}</div>
          <div>✳ Bring: ${escapeHTML(plan.requirements || "Just bring yourself!")}</div>
          <div>Organised by ${escapeHTML(plan.organizer)}</div>
        </div>
        <div class="plan-progress"><span style="width:${percentage}%"></span></div>
        <p>${joined} / ${spots} interested</p>
        <button class="small-button ${full ? "secondary" : ""}"
          data-join="${escapeHTML(plan.id)}" ${full ? "disabled" : ""}>
          ${full ? "Plan is full" : "I'd like to join"}
        </button>
        <p class="form-footnote">Demo interest counter, stored on this device.</p>
      </article>
    `;
  }).join("");
}

function createPlan(event) {
  event.preventDefault();

  const date = $("#planDate").value;
  const time = $("#planTime").value;
  const selectedDate = new Date(`${date}T${time}:00`);

  if (!date || !time || Number.isNaN(selectedDate.getTime())) {
    alert("Please enter a valid date and time.");
    return;
  }

  if (selectedDate.getTime() <= Date.now()) {
    alert("Please choose a date and time in the future.");
    return;
  }

  const plan = {
    id: "plan-" + Date.now(),
    title: $("#planTitle").value.trim(),
    description: $("#planDescription").value.trim(),
    date,
    time,
    place: $("#planPlace").value.trim(),
    requirements: $("#planRequirements").value.trim(),
    cost: $("#planCost").value,
    spots: Math.max(2, Math.min(100, Number($("#planSpots").value))),
    organizer: $("#planOrganizer").value.trim(),
    joined: 0
  };

  if (!plan.title || !plan.description || !plan.place || !plan.organizer) {
    alert("Please fill in all the required fields.");
    return;
  }

  communityPlans.unshift(plan);
  writeStorage("wk_community_plans", communityPlans);

  $("#planForm").reset();
  $("#planForm").hidden = true;
  renderCommunityPlans();

  $("#communityGrid").scrollIntoView({ behavior: "smooth", block: "start" });
  alert("Your community plan has been published on this device!");
}

function joinPlan(id) {
  const plan = communityPlans.find(item => item.id === id);
  if (!plan) return;

  if ((plan.joined || 0) >= plan.spots) {
    alert("Sorry, this plan is full.");
    return;
  }

  plan.joined = (plan.joined || 0) + 1;
  writeStorage("wk_community_plans", communityPlans);
  renderCommunityPlans();
}


/* 7. MENU */

$("#menuButton").addEventListener("click", () => {
  $("#menuButton").classList.toggle("active");
  $("#menuPanel").classList.toggle("open");
});

$("#menuPanel").querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    $("#menuButton").classList.remove("active");
    $("#menuPanel").classList.remove("open");
  });
});


/* 8. FORM BUTTONS */

$("#showPlanForm").addEventListener("click", () => {
  $("#planForm").hidden = false;
  $("#planForm").scrollIntoView({ behavior: "smooth", block: "start" });
});

$("#closePlanForm").addEventListener("click", () => {
  $("#planForm").hidden = true;
});

$("#planForm").addEventListener("submit", createPlan);


/* 9. EVENT BUTTONS */

$("#eventSearch").addEventListener("input", renderEvents);
$("#eventCategory").addEventListener("change", renderEvents);

document.addEventListener("click", event => {
  const saveButton = event.target.closest("[data-save]");
  const detailButton = event.target.closest("[data-details]");
  const joinButton = event.target.closest("[data-join]");

  if (saveButton) saveEvent(saveButton.dataset.save);
  if (detailButton) showEventDetails(detailButton.dataset.details);
  if (joinButton) joinPlan(joinButton.dataset.join);
});

$("#modalClose").addEventListener("click", closeModal);
$("#modalBackdrop").addEventListener("click", closeModal);


/* 10. LANGUAGE SWITCHER
   Translates the main navigation and introduction.
   Event listings remain in their supplied original wording.
*/

const translations = {
  fr: {
    navDiscover: "Découvrir",
    navCommunity: "Plans communautaires",
    navHow: "Comment participer ?",
    navMap: "Carte",
    navFaq: "FAQ",
    navContact: "Contact",
    heroText: "Des événements, des rencontres et des plans improvisés. Découvre ce qui se passe à Alger.",
    exploreButton: "Découvrir les événements",
    makePlanButton: "Créer un plan",
    introTitle: "Alger bouge.<br>Tu viens ?",
    introText: "Concerts, expos, festivals ou sorties entre amis. Trouve ton prochain plan, ou crée-en un toi-même.",
    eventsTitle: "À découvrir"
  },
  en: {
    navDiscover: "Discover",
    navCommunity: "Community plans",
    navHow: "How to join",
    navMap: "Map",
    navFaq: "FAQ",
    navContact: "Contact",
    heroText: "Events, new encounters and spontaneous plans. Discover what's happening in Algiers.",
    exploreButton: "Discover events",
    makePlanButton: "Create a plan",
    introTitle: "Algiers is moving.<br>Coming along?",
    introText: "Concerts, exhibitions, festivals or outings with friends. Find your next plan or create one yourself.",
    eventsTitle: "Discover"
  },
  ar: {
    navDiscover: "اكتشف",
    navCommunity: "خطط مجتمعية",
    navHow: "كيف تشارك؟",
    navMap: "الخريطة",
    navFaq: "أسئلة شائعة",
    navContact: "اتصل بنا",
    heroText: "فعاليات ولقاءات وخطط عفوية. اكتشف ما يحدث في الجزائر العاصمة.",
    exploreButton: "اكتشف الفعاليات",
    makePlanButton: "أنشئ خطة",
    introTitle: "الجزائر تتحرك.<br>هل أنت معنا؟",
    introText: "حفلات ومعارض ومهرجانات ونزهات مع الأصدقاء. اكتشف خطتك القادمة أو أنشئ واحدة بنفسك.",
    eventsTitle: "اكتشف"
  }
};

function setLanguage(language) {
  const dictionary = translations[language] || translations.fr;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.innerHTML = dictionary[key];
  });
}

$("#languageSelect").addEventListener("change", event => {
  setLanguage(event.target.value);
});


/* 11. MAP */

let map;

function setupMap() {
  if (!window.L || !$("#map")) {
    $("#map").innerHTML = "The map needs an internet connection to load.";
    return;
  }

  map = L.map("map").setView([36.7538, 3.0588], 11);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  events.forEach(event => {
    if (typeof event.lat !== "number" || typeof event.lng !== "number") return;

    L.marker([event.lat, event.lng])
      .addTo(map)
      .bindPopup(`<strong>${escapeHTML(event.title)}</strong><br>${escapeHTML(event.place)}`);
  });

  setTimeout(() => map.invalidateSize(), 300);
}


/* 12. START EVERYTHING */

renderEvents();
renderSaved();
renderCommunityPlans();
setLanguage("fr");
setupMap();

/* Refresh countdowns every second */
setInterval(updateCountdowns, 1000);

/* Default minimum date for the community plan form */
const today = new Date();
const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

$("#planDate").min = localToday;
