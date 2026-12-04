/* ============================================================
   1. FIREBASE-KONFIGURATION (Compat SDK)
   ============================================================ */
const firebaseConfig = {
  apiKey: "AIzaSyAm8SfU8t8vT7Jzu8YAhENjiudEpDhswo8",
  authDomain: "no4-schema.firebaseapp.com",
  projectId: "no4-schema",
  storageBucket: "no4-schema.firebasestorage.app",
  messagingSenderId: "480458374454",
  appId: "1:480458374454:web:192740991daba67d984797",
  measurementId: "G-TVPDYHDTKF"
};

// Initiera Firebase & Firestore
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

/* Lösenord för admin-fliken */
const ADMIN_PASSWORD = "Pubdata7101";

/* Standardlistor som fallback om databasen saknar data */
const SERVERINGSANSVARIGA = [
  "Emma Hugod", "Wilmer Stenberg", "Andrea Aulin", "Oscar Regner",
  "Assar Holst", "Hannes Svanström", "Jensine Svensson", "Måns Svahn", "Leonard Hillerback"
];

const ALLA_BARLAGARE = [
  "Adrian Arnqvist", "Agnes Thelberg", "Andrea Aulin", "Arve Lignell",
  "Assar Holst", "Astrid Kellerman", "Carl Henriksson", "Colin Mohlen",
  "Ella Fjäderstål", "Emanuel Kronstrand", "Emma Hugod", "Fayes Sarraj",
  "Filip Wettre", "Hannes Svanström", "Jensine Svensson", "Joel Bjurström",
  "Leonard Hillerback", "Maja Nådell", "Marcus Eisner", "Måns Svahn", "Noel Anundi",
  "Olle Stjernström", "Oscar Regner", "Sebastian Axelsson", "Willy Zedell",
  "Wilma Forslin", "Wilmer Stenberg"
];

/* Globala variabler för barlaget */
let currentSA = [...SERVERINGSANSVARIGA];
let currentAlla = [...ALLA_BARLAGARE];

/* ============================================================
   1B. SPRÅKHANTERING (SVENSKA / ENGELSKA)
   ============================================================ */
let currentLang = "sv";

const TRANSLATIONS = {
  sv: {
    headerTitle: "🍻 No4 – Schemaläggning",
    tabForm: "Fyll i formulär",
    tabSchedule: "Schema",
    tabTeam: "Barlaget",
    formTitlePrefix: "Formulär – ",
    formSubtitle: "Svara eller ändra ditt svar innan den 20:e denna månad. Om du inte svarar antas du vilja jobba 1 pass och vara tillgänglig alla datum.",
    labelName: "Ditt namn *",
    selectNamePlaceholder: "Välj ditt namn...",
    labelShifts: "Hur många pass vill du jobba denna månad? *",
    frikortDesc: "Frikort får nyttjas 1 gång per termin – motivera nedan om du väljer frikort.",
    shift1: "1 pass (Standard)",
    shift2: "2 pass",
    shift3: "3+ pass",
    shiftFrikort: "Frikort",
    labelFrikortReason: "Motivering för frikort",
    labelComment: "Något du vill säga?",
    labelUnavailable: "Vilka kvällar kan du INTE jobba? *",
    unavailableDesc: "Bocka i de datum du inte kan jobba.",
    availableAllLabel: "Jag kan jobba ALLA datum :D",
    btnSubmit: "Skicka in min tillgänglighet",
    statusFetching: "Hämtar ditt tidigare svar...",
    statusLoaded: "ℹ️ Ditt tidigare inskickade svar har laddats in. Du kan ändra och skicka in igen.",
    statusSaving: "Sparar...",
    statusSaved: "✅ Ditt svar har sparats/uppdaterats!",
    statusError: "❌ Något gick fel, försök igen.",
    formClosedTitle: "Formuläret är stängt",
    formClosedText: "Formuläret är endast öppet mellan den 1:a och 20:e varje månad. Schemat för nästa månad slumpas den 21:a.",
    labelSelectMonth: "Välj månad:",
    loadingSchedule: "Laddar schema...",
    nextMonthPublished: "Nästa månads schema publiceras den 21:a.",
    noScheduleAvailable: "Inget schema tillgängligt för denna månad.",
    roleSA: "Serveringsansvarig",
    roleBar: "Barlagare",
    unassigned: "Ej tillsatt",
    totalVouchers: "Totalt antal kuponger",
    titleSA: "Serveringsansvariga",
    titleAllBar: "Hela Barlaget",
    promptAddSA: "Ange namn på ny Serveringsansvarig:",
    promptAddBar: "Ange namn på ny Barlagare:",
    confirmRemoveSA: (name) => `Vill du ta bort ${name} från Serveringsansvariga?`,
    confirmRemoveBar: (name) => `Vill du ta bort ${name} från Hela Barlaget?`,
    months: ["januari","februari","mars","april","maj","juni","juli","augusti","september","oktober","november","december"],
    weekdays: ["söndag","måndag","tisdag","onsdag","torsdag","fredag","lördag"]
  },
  en: {
    headerTitle: "🍻 No4 – Scheduling",
    tabForm: "Fill in form",
    tabSchedule: "Schedule",
    tabTeam: "Bar Team",
    formTitlePrefix: "Form – ",
    formSubtitle: "Submit or edit your response before the 20th of this month. If you don't respond, it is assumed you want 1 shift and are available on all dates.",
    labelName: "Your name *",
    selectNamePlaceholder: "Select your name...",
    labelShifts: "How many shifts do you want to work this month? *",
    frikortDesc: "A 'Frikort' (pass) can be used once per semester – provide a reason below if selected.",
    shift1: "1 shift (Default)",
    shift2: "2 shifts",
    shift3: "3+ shifts",
    shiftFrikort: "Frikort (Skip month)",
    labelFrikortReason: "Reason for frikort",
    labelComment: "Anything you want to say?",
    labelUnavailable: "Which evenings can you NOT work? *",
    unavailableDesc: "Check the dates you are unavailable to work.",
    availableAllLabel: "I can work ALL dates :D",
    btnSubmit: "Submit my availability",
    statusFetching: "Fetching your previous response...",
    statusLoaded: "ℹ️ Your previous response has been loaded. You can edit and submit again.",
    statusSaving: "Saving...",
    statusSaved: "✅ Your response has been saved/updated!",
    statusError: "❌ Something went wrong, please try again.",
    formClosedTitle: "The form is closed",
    formClosedText: "The form is only open between the 1st and 20th of each month. Next month's schedule is generated on the 21st.",
    labelSelectMonth: "Select month:",
    loadingSchedule: "Loading schedule...",
    nextMonthPublished: "Next month's schedule will be published on the 21st.",
    noScheduleAvailable: "No schedule available for this month.",
    roleSA: "Serving Manager",
    roleBar: "Bartender",
    unassigned: "Unassigned",
    totalVouchers: "Total number of vouchers",
    titleSA: "Serving Managers",
    titleAllBar: "Full Bar Team",
    promptAddSA: "Enter name of new Serving Manager:",
    promptAddBar: "Enter name of new Bar Team member:",
    confirmRemoveSA: (name) => `Do you want to remove ${name} from Serving Managers?`,
    confirmRemoveBar: (name) => `Do you want to remove ${name} from the Bar Team?`,
    months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    weekdays: ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
  }
};

function t(key) {
  return TRANSLATIONS[currentLang][key];
}

function initLanguageSwitcher() {
  const currentBtn = document.getElementById("currentLangBtn");
  const dropdown = document.getElementById("langDropdown");
  const otherBtn = document.getElementById("otherLangBtn");

  currentBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("show");
  });

  document.addEventListener("click", () => {
    dropdown.classList.remove("show");
  });

  otherBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const newLang = otherBtn.dataset.lang;
    setLanguage(newLang);
    dropdown.classList.remove("show");
  });
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  const currentBtn = document.getElementById("currentLangBtn");
  const otherBtn = document.getElementById("otherLangBtn");

  if (lang === "sv") {
    currentBtn.textContent = "🇸🇪";
    otherBtn.textContent = "🇬🇧";
    otherBtn.dataset.lang = "en";
  } else {
    currentBtn.textContent = "🇬🇧";
    otherBtn.textContent = "🇸🇪";
    otherBtn.dataset.lang = "sv";
  }

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });

  updateFormLanguage();
  updateScheduleLanguage();
  renderBarlagetLists();
}

/* ============================================================
   2. HJÄLPFUNKTIONER FÖR DATUM/MÅNADER
   ============================================================ */
function todayDate() { return new Date(); }

function monthKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function monthKeyToName(key) {
  const [y, m] = key.split("-").map(Number);
  return `${t("months")[m - 1]} ${y}`;
}

function addMonthsToKey(key, delta) {
  const [y, m] = key.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return monthKey(d);
}

// Hämta alla onsdagar (3) och fredagar (5) – samt specialregler för dec & jan
function getShiftDatesInMonth(key) {
  const [y, m] = key.split("-").map(Number);
  const dates = [];
  const d = new Date(y, m - 1, 1);
  const weekdays = t("weekdays");

  while (d.getMonth() === m - 1) {
    // December: stänger efter den 12:e
    if (m === 12 && d.getDate() > 12) {
      break;
    }

    // Januari: hoppa över alla datum innan den 17:e
    if (m === 1 && d.getDate() < 17) {
      d.setDate(d.getDate() + 1);
      continue;
    }

    const day = d.getDay();
    const isJan17 = (m === 1 && d.getDate() === 17);

    // Ta med onsdagar (3), fredagar (5) samt den 17:e januari
    if (day === 3 || day === 5 || isJan17) {
      const wdName = weekdays[day];
      let weekdayType = "fredag";
      if (day === 3) weekdayType = "onsdag";
      else if (day === 0) weekdayType = "söndag";

      dates.push({
        iso: `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`,
        label: `${wdName[0].toUpperCase()}${wdName.slice(1)} ${d.getDate()}/${d.getMonth()+1}${isJan17 ? " (Välkomstdag)" : ""}`,
        weekday: weekdayType,
        defaultEvent: isJan17 ? "Välkomstdag" : ""
      });
    }
    d.setDate(d.getDate() + 1);
  }
  return dates;
}

function formatDateNice(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const wd = t("weekdays")[date.getDay()];
  return `${wd.charAt(0).toUpperCase() + wd.slice(1)} ${d}/${m}`;
}

/* ============================================================
   3. NAVIGATION / FLIKAR
   ============================================================ */
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  });
});

/* ============================================================
   4. FLIK 1: FORMULÄR 
   ============================================================ */
const today = todayDate();
const currentKey = monthKey(today);
const formTargetMonth = addMonthsToKey(currentKey, 1);

function updateFormLanguage() {
  const dayOfMonth = today.getDate();
  if (dayOfMonth > 20) return;

  document.getElementById("form-title").textContent = `${t("formTitlePrefix")}${monthKeyToName(formTargetMonth)}`;
  document.getElementById("form-subtitle").textContent = t("formSubtitle");

  const allChecked = document.getElementById("availableAll")?.checked || false;
  const checkedDates = Array.from(document.querySelectorAll(".dateCheck:checked")).map(cb => cb.value);

  const dates = getShiftDatesInMonth(formTargetMonth);
  const container = document.getElementById("dateCheckboxes");
  container.innerHTML = "";

  const allLabel = document.createElement("label");
  allLabel.innerHTML = `<input type="checkbox" id="availableAll" ${allChecked ? "checked" : ""} /> ${t("availableAllLabel")}`;
  container.appendChild(allLabel);

  dates.forEach(dt => {
    const isChecked = checkedDates.includes(dt.iso);
    const lbl = document.createElement("label");
    lbl.innerHTML = `<input type="checkbox" class="dateCheck" value="${dt.iso}" ${isChecked ? "checked" : ""} ${allChecked ? "disabled" : ""} /> ${dt.label}`;
    container.appendChild(lbl);
  });

  document.getElementById("availableAll").addEventListener("change", (e) => {
    document.querySelectorAll(".dateCheck").forEach(cb => {
      cb.checked = false;
      cb.disabled = e.target.checked;
    });
  });

  const placeholderOpt = document.querySelector("#nameSelect option[value='']");
  if (placeholderOpt) {
    placeholderOpt.textContent = t("selectNamePlaceholder");
  }
}

function initForm() {
  const dayOfMonth = today.getDate();
  const formCard = document.getElementById("formCard");
  const formClosedMsg = document.getElementById("formClosedMsg");

  if (dayOfMonth > 20) {
    formCard.style.display = "none";
    formClosedMsg.style.display = "block";
    return;
  }

  formCard.style.display = "block";
  formClosedMsg.style.display = "none";

  updateFormLanguage();

  // När användaren väljer sitt namn i dropdown: hämta eventuellt tidigare svar
  document.getElementById("nameSelect").addEventListener("change", async (e) => {
    const selectedName = e.target.value;
    if (!selectedName) return;

    const docId = `${formTargetMonth}_${selectedName.replace(/\s+/g, '_')}`;
    const statusEl = document.getElementById("formStatus");
    statusEl.textContent = t("statusFetching");

    try {
      const doc = await db.collection("submissions").doc(docId).get();
      if (doc.exists) {
        const data = doc.data();
        
        const shiftRadio = document.querySelector(`input[name="shifts"][value="${data.shifts}"]`);
        if (shiftRadio) shiftRadio.checked = true;

        // Visa/dölj frikortstext & kommentar
        document.getElementById("frikortMotivering").style.display =
          data.shifts === "frikort" ? "block" : "none";
        document.getElementById("frikortText").value = data.frikortText || "";
        document.getElementById("commentText").value = data.commentText || "";

        const unavailable = data.unavailable || [];
        if (unavailable.length === 0) {
          document.getElementById("availableAll").checked = true;
          document.querySelectorAll(".dateCheck").forEach(cb => {
            cb.checked = false;
            cb.disabled = true;
          });
        } else {
          document.getElementById("availableAll").checked = false;
          document.querySelectorAll(".dateCheck").forEach(cb => {
            cb.disabled = false;
            cb.checked = unavailable.includes(cb.value);
          });
        }

        statusEl.textContent = t("statusLoaded");
      } else {
        document.querySelector('input[name="shifts"][value="1"]').checked = true;
        document.getElementById("frikortMotivering").style.display = "none";
        document.getElementById("frikortText").value = "";
        document.getElementById("commentText").value = "";
        document.getElementById("availableAll").checked = false;
        document.querySelectorAll(".dateCheck").forEach(cb => {
          cb.checked = false;
          cb.disabled = false;
        });
        statusEl.textContent = "";
      }
    } catch (err) {
      console.error(err);
      statusEl.textContent = "";
    }
  });
}

document.querySelectorAll('input[name="shifts"]').forEach(r => {
  r.addEventListener("change", (e) => {
    document.getElementById("frikortMotivering").style.display =
      e.target.value === "frikort" ? "block" : "none";
  });
});

document.getElementById("availabilityForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("nameSelect").value;
  if (!name) return;

  const shiftsEl = document.querySelector('input[name="shifts"]:checked');
  const shifts = shiftsEl ? shiftsEl.value : "1";
  const availableAll = document.getElementById("availableAll").checked;
  const unavailable = availableAll ? [] :
    Array.from(document.querySelectorAll(".dateCheck:checked")).map(cb => cb.value);
  const frikortText = document.getElementById("frikortText").value.trim();
  const commentText = document.getElementById("commentText").value.trim();

  const statusEl = document.getElementById("formStatus");
  statusEl.textContent = t("statusSaving");

  const docId = `${formTargetMonth}_${name.replace(/\s+/g, '_')}`;

  try {
    await db.collection("submissions").doc(docId).set({
      name,
      month: formTargetMonth,
      shifts,
      unavailable,
      frikortText: shifts === "frikort" ? frikortText : "",
      commentText,
      timestamp: firebase.firestore.FieldValue.serverTimestamp()
    });
    statusEl.textContent = t("statusSaved");
  } catch (err) {
    console.error(err);
    statusEl.textContent = t("statusError");
  }
});

/* ============================================================
   5. FLIK 2: SCHEMA
   ============================================================ */
async function loadSchedule(key) {
  const doc = await db.collection("schedules").doc(key).get();
  return doc.exists ? doc.data() : null;
}


function renderMonthBlock(elId, key, data) {
  const el = document.getElementById(elId);
  if (!el) return;

  if (!data) {
    const nextKey = addMonthsToKey(currentKey, 1);
    if (key >= nextKey && today.getDate() < 21) {
      el.innerHTML = `<div class="card muted">${t("nextMonthPublished")}</div>`;
    } else {
      el.innerHTML = `<div class="card muted">${t("noScheduleAvailable")}</div>`;
    }
    return;
  }
  let totalShiftsWorked = 0;

  let html = `<div class="month-header current">${monthKeyToName(key)}</div>`;
  data.days.forEach(day => {
    const isSAUnassigned = (day.servering === "Ej tillsatt" || !day.servering);
    const saName = isSAUnassigned ? t("unassigned") : day.servering;
    if (!isSAUnassigned) {
      totalShiftsWorked++;
    }

    html += `<div class="shift-card">
      <div class="shift-date">${formatDateNice(day.date)}${day.event ? " – " + day.event : ""} ${day.time ? `<span class="muted small">(${day.time})</span>` : ""}</div>`;
    html += `<div class="shift-role"><span>${t("roleSA")}</span><span><strong>${saName}</strong></span></div>`;
    
    (day.barlagare || []).forEach((b, i) => {
      const isBarUnassigned = (b === "Ej tillsatt" || !b);
      const barName = isBarUnassigned ? t("unassigned") : b;
      if (!isBarUnassigned) {
        totalShiftsWorked++;
      }
      html += `<div class="shift-role"><span>${t("roleBar")} ${i+1}</span><span>${barName}</span></div>`;
    });
    html += `</div>`;
  });

  const totalVouchers = totalShiftsWorked * 2;
  html += `<div class="card" style="margin-top: 16px; display: flex; justify-content: space-between; align-items: center; font-weight: 600;">
    <span>🍔 ${t("totalVouchers")}</span>
    <span>${totalVouchers} st</span>
  </div>`;

  el.innerHTML = html;
}

async function displaySelectedMonth(key) {
  const container = document.getElementById("selectedMonthBlock");
  if (container) {
    container.innerHTML = `<div class="card muted">${t("loadingSchedule")}</div>`;
  }

  const nextKey = addMonthsToKey(currentKey, 1);
  if (today.getDate() >= 21 && key === nextKey) {
    const existingNext = await loadSchedule(nextKey);
    if (!existingNext) {
      await generateAutoSchedule(nextKey);
    }
  }

  const data = await loadSchedule(key);
  renderMonthBlock("selectedMonthBlock", key, data);
}

function updateScheduleLanguage() {
  const select = document.getElementById("scheduleMonthSelect");
  if (!select) return;

  const selectedVal = select.value || currentKey;
  select.innerHTML = "";

  for (let d = -6; d <= 3; d++) {
    const key = addMonthsToKey(currentKey, d);
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = monthKeyToName(key);
    if (key === selectedVal) {
      opt.selected = true;
    }
    select.appendChild(opt);
  }

  displaySelectedMonth(selectedVal);
}

function initScheduleSelect() {
  const select = document.getElementById("scheduleMonthSelect");
  if (!select) return;

  updateScheduleLanguage();

  select.addEventListener("change", (e) => {
    displaySelectedMonth(e.target.value);
  });
}

/* ============================================================
   6. SLUMPNING AV SCHEMA MED ÖNSKADE PASS & KAN EJ-RESPEKT
   ============================================================ */
async function generateAutoSchedule(key) {
  await loadTeamData();

  const dates = getShiftDatesInMonth(key);
  const snap = await db.collection("submissions").where("month", "==", key).get();
  
  const submissionsMap = {};
  snap.forEach(doc => {
    const data = doc.data();
    submissionsMap[data.name] = data;
  });

  const people = currentAlla.map(name => {
    const sub = submissionsMap[name];
    let targetShifts = 1;
    let unavailable = [];

    if (sub) {
      if (sub.shifts === "frikort") targetShifts = 0;
      else if (sub.shifts === "2") targetShifts = 2;
      else if (sub.shifts === "3+") targetShifts = 3;
      else targetShifts = 1;

      unavailable = sub.unavailable || [];
    }

    return {
      name,
      isSA: currentSA.includes(name),
      targetShifts,
      assignedShifts: 0,
      unavailable
    };
  });

  function compareCandidates(a, b) {
    const aNeedsMore = a.assignedShifts < a.targetShifts;
    const bNeedsMore = b.assignedShifts < b.targetShifts;

    if (aNeedsMore && !bNeedsMore) return -1;
    if (!aNeedsMore && bNeedsMore) return 1;

    const aRatio = a.targetShifts > 0 ? (a.assignedShifts / a.targetShifts) : 1;
    const bRatio = b.targetShifts > 0 ? (b.assignedShifts / b.targetShifts) : 1;

    if (aRatio !== bRatio) {
      return aRatio - bRatio;
    }

    if (a.assignedShifts !== b.assignedShifts) {
      return a.assignedShifts - b.assignedShifts;
    }

    return Math.random() - 0.5;
  }

  const days = [];

  for (const dt of dates) {
    const isOnsdag = dt.weekday === "onsdag";
    const barCount = isOnsdag ? 2 : 3;
    const time = isOnsdag ? "17:30-22:00" : "20:30-02:00";

    let availableSA = people.filter(p => p.isSA && !p.unavailable.includes(dt.iso) && p.targetShifts > 0);
    availableSA.sort(compareCandidates);

    let chosenSA = availableSA[0];
    let saName = "Ej tillsatt";

    if (chosenSA) {
      saName = chosenSA.name;
      chosenSA.assignedShifts++;
    }

    let availableBar = people.filter(p => p.name !== saName && !p.unavailable.includes(dt.iso) && p.targetShifts > 0);
    availableBar.sort(compareCandidates);

    const barlagareNames = [];
    for (let i = 0; i < barCount; i++) {
      if (availableBar[i]) {
        barlagareNames.push(availableBar[i].name);
        availableBar[i].assignedShifts++;
        availableBar = availableBar.filter(p => !barlagareNames.includes(p.name));
        availableBar.sort(compareCandidates);
      } else {
        barlagareNames.push("Ej tillsatt");
      }
    }

    days.push({
      date: dt.iso,
      event: "",
      time: time,
      servering: saName,
      barlagare: barlagareNames
    });
  }

  await db.collection("schedules").doc(key).set({
    month: key,
    days: days,
    publishedAt: firebase.firestore.FieldValue.serverTimestamp(),
    autoGenerated: true
  });
}

/* ============================================================
   7. FLIK 3: BARLAGET LISTA MED HANDLER FÖR + OCH -
   ============================================================ */
async function loadTeamData() {
  try {
    const docSA = await db.collection("settings").doc("serveringsansvariga").get();
    if (docSA.exists && docSA.data().list) {
      currentSA = docSA.data().list;
    }

    const docAlla = await db.collection("settings").doc("alla_barlagare").get();
    if (docAlla.exists && docAlla.data().list) {
      currentAlla = docAlla.data().list;
    }
  } catch (err) {
    console.error("Kunde inte hämta teamdata från Firestore, använder standardlistor:", err);
  }
}

async function saveTeamData() {
  try {
    await db.collection("settings").doc("serveringsansvariga").set({ list: currentSA });
    await db.collection("settings").doc("alla_barlagare").set({ list: currentAlla });
  } catch (err) {
    console.error("Kunde inte spara teamdata:", err);
  }
}

function updateFormNameSelect() {
  const nameSelect = document.getElementById("nameSelect");
  if (!nameSelect) return;

  const currentSelection = nameSelect.value;
  nameSelect.innerHTML = `<option value="" disabled selected>${t("selectNamePlaceholder")}</option>`;

  [...currentAlla].sort((a, b) => a.localeCompare(b, 'sv')).forEach(name => {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    if (name === currentSelection) opt.selected = true;
    nameSelect.appendChild(opt);
  });
}

async function renderBarlagetLists() {
  const saUl = document.getElementById("saList");
  const barUl = document.getElementById("barList");

  if (!saUl || !barUl) return;

  saUl.innerHTML = "";
  barUl.innerHTML = "";

  currentSA.sort((a, b) => a.localeCompare(b, 'sv'));
  currentAlla.sort((a, b) => a.localeCompare(b, 'sv'));

  currentSA.forEach(name => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${name}</span>
      <button class="btn-remove" title="Ta bort">–</button>
    `;
    li.querySelector(".btn-remove").addEventListener("click", async () => {
      if (confirm(t("confirmRemoveSA")(name))) {
        currentSA = currentSA.filter(n => n !== name);
        await saveTeamData();
        renderBarlagetLists();
      }
    });
    saUl.appendChild(li);
  });

  currentAlla.forEach(name => {
    const isSA = currentSA.includes(name);
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${name}</span>
      <div class="member-actions">
        ${isSA ? '<span class="badge">SA</span>' : ''}
        <button class="btn-remove" title="Ta bort">–</button>
      </div>
    `;
    li.querySelector(".btn-remove").addEventListener("click", async () => {
      if (confirm(t("confirmRemoveBar")(name))) {
        currentAlla = currentAlla.filter(n => n !== name);
        currentSA = currentSA.filter(n => n !== name);
        await saveTeamData();
        renderBarlagetLists();
      }
    });
    barUl.appendChild(li);
  });

  updateFormNameSelect();
}

async function initBarlagetTab() {
  await loadTeamData();
  await renderBarlagetLists();

  const addSaBtn = document.getElementById("addSaBtn");
  if (addSaBtn) {
    addSaBtn.onclick = async () => {
      const name = prompt(t("promptAddSA"));
      if (name && name.trim()) {
        const cleanName = name.trim();
        if (!currentSA.includes(cleanName)) {
          currentSA.push(cleanName);
        }
        if (!currentAlla.includes(cleanName)) {
          currentAlla.push(cleanName);
        }
        await saveTeamData();
        renderBarlagetLists();
      }
    };
  }

  const addBarBtn = document.getElementById("addBarBtn");
  if (addBarBtn) {
    addBarBtn.onclick = async () => {
      const name = prompt(t("promptAddBar"));
      if (name && name.trim()) {
        const cleanName = name.trim();
        if (!currentAlla.includes(cleanName)) {
          currentAlla.push(cleanName);
          await saveTeamData();
          renderBarlagetLists();
        }
      }
    };
  }
}

/* ============================================================
   8. FLIK 4: ADMIN
   ============================================================ */
document.getElementById("adminLoginBtn").addEventListener("click", () => {
  const pw = document.getElementById("adminPassword").value;
  if (pw === ADMIN_PASSWORD) {
    document.getElementById("adminLoginCard").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    initAdminMonthSelect();
  } else {
    alert("Fel lösenord");
  }
});

function initAdminMonthSelect() {
  const select = document.getElementById("adminMonthSelect");
  select.innerHTML = "";
  for (let d = -1; d <= 2; d++) {
    const key = addMonthsToKey(currentKey, d);
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = monthKeyToName(key);
    if (key === formTargetMonth) opt.selected = true;
    select.appendChild(opt);
  }
}

let currentBuilderMonth = null;

document.getElementById("loadSubmissionsBtn").addEventListener("click", async () => {
  const key = document.getElementById("adminMonthSelect").value;
  currentBuilderMonth = key;

  const snap = await db.collection("submissions").where("month", "==", key).get();
  const tbody = document.querySelector("#submissionsTable tbody");
  tbody.innerHTML = "";
  snap.forEach(doc => {
    const s = doc.data();
    const tr = document.createElement("tr");
    const unavailableStr = (s.unavailable && s.unavailable.length)
      ? s.unavailable.map(formatDateNice).join(", ")
      : "Alla datum";
    
    const notes = [];
    if (s.frikortText) notes.push(`Frikort: ${s.frikortText}`);
    if (s.commentText) notes.push(s.commentText);
    const notesStr = notes.length ? notes.join(" | ") : "–";

    tr.innerHTML = `<td>${s.name}</td><td>${s.shifts}</td><td>${unavailableStr}</td><td>${notesStr}</td>`;
    tbody.appendChild(tr);
  });
  document.getElementById("submissionsCard").style.display = "block";

  await buildScheduleEditor(key);
  document.getElementById("builderCard").style.display = "block";
});

document.getElementById("autoGenerateBtn").addEventListener("click", async () => {
  if (confirm("Vill du slumpa schemat för vald månad automatiskt? Eventuella ändringar du skrivit in skrivs över.")) {
    await generateAutoSchedule(currentBuilderMonth);
    await buildScheduleEditor(currentBuilderMonth);
    alert("Nytt schema har slumpats med hänsyn till 'Kan EJ'!");
  }
});

async function buildScheduleEditor(key) {
  const container = document.getElementById("builderDays");
  container.innerHTML = "";

  const existing = await loadSchedule(key);
  const existingByDate = {};
  if (existing) existing.days.forEach(d => existingByDate[d.date] = d);

  const dates = getShiftDatesInMonth(key);

  dates.forEach(dt => {
    const isOnsdag = dt.weekday === "onsdag";
    const defaultTime = isOnsdag ? "17:30-22:00" : "20:30-02:00";
    const barCount = isOnsdag ? 2 : 3;
    const ex = existingByDate[dt.iso];

    const div = document.createElement("div");
    div.className = "builder-day";
    div.dataset.date = dt.iso;

    let barHtml = "";
    const barValues = ex ? ex.barlagare : new Array(barCount).fill("");
    const totalBarRows = Math.max(barCount, barValues.length);
    for (let i = 0; i < totalBarRows; i++) {
      barHtml += `<div class="builder-row">
        <input type="text" class="bar-input" placeholder="Barlagare ${i+1}" value="${barValues[i] || ""}" />
      </div>`;
    }

    div.innerHTML = `
      <strong>${dt.label}</strong>
      <div class="builder-row">
        <input type="text" class="event-input" placeholder="Ev. event (t.ex. Quiz)" value="${ex ? ex.event || "" : ""}" />
        <input type="text" class="time-input" placeholder="Tid" value="${ex ? ex.time || defaultTime : defaultTime}" />
      </div>
      <div class="builder-row">
        <input type="text" class="servering-input" placeholder="Serveringsansvarig" value="${ex ? ex.servering || "" : ""}" />
      </div>
      <div class="bar-wrapper">${barHtml}</div>
      <button type="button" class="btn-secondary add-bar-btn">+ Lägg till barlagare</button>
    `;

    div.querySelector(".add-bar-btn").addEventListener("click", () => {
      const wrapper = div.querySelector(".bar-wrapper");
      const row = document.createElement("div");
      row.className = "builder-row";
      row.innerHTML = `<input type="text" class="bar-input" placeholder="Barlagare" />`;
      wrapper.appendChild(row);
    });

    container.appendChild(div);
  });
}

document.getElementById("saveScheduleBtn").addEventListener("click", async () => {
  const key = currentBuilderMonth;
  const dayEls = document.querySelectorAll("#builderDays .builder-day");
  const days = [];

  dayEls.forEach(div => {
    days.push({
      date: div.dataset.date,
      event: div.querySelector(".event-input").value.trim(),
      time: div.querySelector(".time-input").value.trim(),
      servering: div.querySelector(".servering-input").value.trim(),
      barlagare: Array.from(div.querySelectorAll(".bar-input")).map(i => i.value.trim())
    });
  });

  const statusEl = document.getElementById("adminStatus");
  statusEl.textContent = "Sparar...";
  try {
    await db.collection("schedules").doc(key).set({
      month: key,
      days,
      publishedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    statusEl.textContent = "✅ Schema sparat och publicerat!";
  } catch (err) {
    console.error(err);
    statusEl.textContent = "❌ Något gick fel.";
  }
});

/* ============================================================
   9. INIT
   ============================================================ */
async function initApp() {
  initLanguageSwitcher();
  await initBarlagetTab();
  initForm();
  initScheduleSelect();
}

initApp();