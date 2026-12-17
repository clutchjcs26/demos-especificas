const CURRENCIES = {
    AOA: { rate: 1, fmt: (v) => `${Math.round(v).toLocaleString("pt-PT")} Kz` },
    USD: { rate: 1 / 920, fmt: (v) => `US$ ${Math.max(5, Math.round(v)).toLocaleString("en-US")}` },
    EUR: { rate: 1 / 1000, fmt: (v) => `€ ${Math.max(5, Math.round(v)).toLocaleString("pt-PT")}` },
    BRL: { rate: 1 / 160, fmt: (v) => `R$ ${Math.max(25, Math.round(v)).toLocaleString("pt-BR")}` },
};

const TRANSLATIONS = {
    pt: {
        pageTitle: "Centro de Diagnóstico Scopia — Diagnóstico & Gastroenterologia · Luanda",
        "brand.sub": "Diagnóstico & Gastroenterologia · Luanda",
        "nav.stats": "Indicadores",
        "nav.spec": "Especialidades",
        "nav.team": "Corpo Clínico",
        "nav.book": "Agendar",
        "header.cta": "Marcar Consulta ↗",
        "header.ctaMobile": "Agendar no WhatsApp",
        "hero.status": "Vagas disponíveis hoje · Cruzeiro · Av. Cmdt. Valódia",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Diagnóstico avançado</span></span><span class="mask-line"><span class="mask-inner"><em>com precisão clínica</em></span></span><span class="mask-line"><span class="mask-inner">em Luanda.</span></span>',
        "hero.lead": "Consultas com honorários transparentes, ECG e análises clínicas no local, e laudos enviados em PDF em 24 horas — agendamento direto no WhatsApp.",
        "hero.ctaPrimary": "Agendar Consulta →",
        "hero.ctaSecondary": "Explorar Especialidades",
        "tele.kicker": "PROTOCOLO SCOPIA",
        "tele.title": "Resultados digitais em 24h",
        "tele.desc": "Seg–Sáb · 07h30–20h00 · Atendimento bilingue PT/EN",
        "stat.s1": "Consultas realizadas",
        "stat.s2": "Entrega de laudos PDF",
        "stat.s3": "Triagem média",
        "stat.s4": "Pacientes recomendam",
        "spec.eyebrow": "Especialidades & Honorários Transparentes",
        "spec.title": "Seleciona a especialidade,<br><em>vê o que está incluído.</em>",
        "spec.lead": "Alterna entre as áreas clínicas para consultar valores nas 4 moedas e pré-selecionar a tua consulta.",
        "spec.feeLabel": "Honorário de consulta",
        "spec.bookThis": "Agendar esta especialidade →",
        "team.eyebrow": "Corpo Clínico",
        "team.title": "Médicos dedicados <em>ao teu acompanhamento.</em>",
        "team.lead": "Clica num médico para incluir a sua preferência diretamente no pedido de consulta.",
        "book.eyebrow": "Receção Digital · WhatsApp",
        "book.title": "Marca a tua consulta <em>em 40 segundos.</em>",
        "book.lead": "Sem chamadas em espera. Preenche os dados abaixo para enviar o pedido estruturado diretamente à receção da Centro de Diagnóstico Scopia.",
        "hours.locLabel": "UNIDADES",
        "hours.timeLabel": "HORÁRIO",
        "hours.timeVal": "Segunda a Sábado · 07h30 – 20h00",
        "hours.feeLabel": "CONSULTA SELECIONADA",
        "form.kicker": "AGENDAMENTO RÁPIDO",
        "form.heading": "Dados do paciente",
        "form.nameLabel": "Nome do paciente",
        "form.namePlaceholder": "Ex.: Ana Paula Silva",
        "form.specLabel": "Especialidade",
        "opt.general": "Clínica Geral",
        "opt.pediatrics": "Pediatria",
        "opt.cardiology": "Cardiologia + ECG",
        "opt.lab": "Análises Clínicas",
        "form.docLabel": "Médico (opcional)",
        "form.anyDoc": "Primeiro disponível",
        "form.dayLabel": "Dia",
        "form.today": "Hoje",
        "form.tomorrow": "Amanhã",
        "form.week": "Esta semana",
        "form.periodLabel": "Período",
        "form.morning": "Manhã (08h–12h)",
        "form.afternoon": "Tarde (14h–18h)",
        "form.submit": "Confirmar Consulta no WhatsApp",
        "footer.credit": 'Prévia personalizada por <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        fromPrefix: "Desde ",
        toastPicked: "selecionada para agendamento",
        errName: "Indica o nome do paciente para enviar o pedido.",
        okWa: "A abrir o WhatsApp com o agendamento pronto...",
        waHead: "Olá Clínica Centro de Diagnóstico Scopia! Gostaria de agendar uma consulta:",
        waPatient: "Paciente",
        waSpec: "Especialidade",
        waDoc: "Médico",
        waWhen: "Preferência",
        waFee: "Valor estimado",
    },
    en: {
        pageTitle: "Centro de Diagnóstico Scopia — Diagnostics & Gastroenterology · Luanda",
        "brand.sub": "Diagnostics & Gastroenterology · Luanda",
        "nav.stats": "Metrics",
        "nav.spec": "Specialties",
        "nav.team": "Doctors",
        "nav.book": "Book Visit",
        "header.cta": "Book Visit ↗",
        "header.ctaMobile": "Book on WhatsApp",
        "hero.status": "Same-day slots open · Cruzeiro · Av. Cmdt. Valódia",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Calm healthcare,</span></span><span class="mask-line"><span class="mask-inner"><em>clear precision</em></span></span><span class="mask-line"><span class="mask-inner">and zero queues.</span></span>',
        "hero.lead": "Transparent fees, on-site ECG & clinical lab, and digital PDF reports delivered in 24 hours — direct scheduling on WhatsApp.",
        "hero.ctaPrimary": "Book Consultation →",
        "hero.ctaSecondary": "Explore Specialties",
        "tele.kicker": "SCOPIA STANDARD",
        "tele.title": "Digital lab reports in 24h",
        "tele.desc": "Mon–Sat · 07:30–20:00 · Bilingual PT/EN care",
        "stat.s1": "Consultations delivered",
        "stat.s2": "PDF report turnaround",
        "stat.s3": "Average check-in",
        "stat.s4": "Patients recommend us",
        "spec.eyebrow": "Specialties & Transparent Fees",
        "spec.title": "Select a specialty,<br><em>see exactly what's included.</em>",
        "spec.lead": "Switch departments below to view fees in 4 currencies and pre-select your consultation.",
        "spec.feeLabel": "Consultation fee",
        "spec.bookThis": "Book this specialty →",
        "team.eyebrow": "Clinical Team",
        "team.title": "Dedicated doctors <em>focused on you.</em>",
        "team.lead": "Tap a physician to attach your preference automatically to your appointment request.",
        "book.eyebrow": "Digital Front Desk · WhatsApp",
        "book.title": "Schedule your visit <em>in 40 seconds.</em>",
        "book.lead": "No hold music. Complete the brief below to send a structured request directly to Centro de Diagnóstico Scopia reception.",
        "hours.locLabel": "LOCATIONS",
        "hours.timeLabel": "HOURS",
        "hours.timeVal": "Monday to Saturday · 07:30 – 20:00",
        "hours.feeLabel": "SELECTED CONSULTATION",
        "form.kicker": "FAST SCHEDULING",
        "form.heading": "Patient details",
        "form.nameLabel": "Patient full name",
        "form.namePlaceholder": "e.g., Claire Thompson",
        "form.specLabel": "Specialty",
        "opt.general": "General Medicine",
        "opt.pediatrics": "Pediatrics",
        "opt.cardiology": "Cardiology + ECG",
        "opt.lab": "Clinical Lab Tests",
        "form.docLabel": "Doctor (optional)",
        "form.anyDoc": "First available",
        "form.dayLabel": "Preferred day",
        "form.today": "Today",
        "form.tomorrow": "Tomorrow",
        "form.week": "This week",
        "form.periodLabel": "Time window",
        "form.morning": "Morning (08:00–12:00)",
        "form.afternoon": "Afternoon (14:00–18:00)",
        "form.submit": "Confirm Visit on WhatsApp",
        "footer.credit": 'Custom preview by <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        fromPrefix: "From ",
        toastPicked: "selected for your visit",
        errName: "Please enter the patient's name to send the request.",
        okWa: "Opening WhatsApp with your appointment request...",
        waHead: "Hi Centro de Diagnóstico Scopia Clinic! I would like to schedule an appointment:",
        waPatient: "Patient",
        waSpec: "Specialty",
        waDoc: "Doctor",
        waWhen: "Preference",
        waFee: "Estimated fee",
    },
};

const SPECIALTIES = [
    {
        "value": "general",
        "num": "01",
        "priceAoa": 35000,
        "isFrom": false,
        "img": "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1000&q=84",
        "pt": {
            "short": "Endoscopia",
            "status": "Alta precisão",
            "note": "Exame endoscópico",
            "title": "Endoscopia Digestiva Alta",
            "desc": "Exame diagnóstico de precisão com conforto, protocolo seguro e relatório médico detalhado no próprio dia.",
            "items": [
                "Equipamento de alta definição",
                "Acompanhamento especializado",
                "Relatório claro e entrega rápida"
            ]
        },
        "en": {
            "short": "Endoscopy",
            "status": "High precision",
            "note": "Diagnostic exam",
            "title": "Upper GI Endoscopy",
            "desc": "High-definition endoscopic examination with patient comfort and clear same-day reporting.",
            "items": [
                "High-definition imaging",
                "Specialist clinical team",
                "Clear rapid medical report"
            ]
        }
    },
    {
        "value": "pediatrics",
        "num": "02",
        "priceAoa": 25000,
        "isFrom": false,
        "img": "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=84",
        "pt": {
            "short": "Gastroenterologia",
            "status": "Vagas abertas",
            "note": "Consulta especialista",
            "title": "Consulta de Gastroenterologia",
            "desc": "Avaliação clínica especializada para saúde digestiva, prevenção e acompanhamento terapêutico contínuo.",
            "items": [
                "Diagnóstico atento e individualizado",
                "Plano terapêutico claro",
                "Agendamento direto sem espera"
            ]
        },
        "en": {
            "short": "Gastroenterology",
            "status": "Slots open",
            "note": "Specialist visit",
            "title": "Gastroenterology Consultation",
            "desc": "Specialist medical consultation for digestive health, prevention, and ongoing care.",
            "items": [
                "Attentive clinical evaluation",
                "Clear treatment plan",
                "Direct scheduling with zero wait"
            ]
        }
    },
    {
        "value": "cardiology",
        "num": "03",
        "priceAoa": 45000,
        "isFrom": true,
        "img": "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1000&q=84",
        "pt": {
            "short": "Colonoscopia",
            "status": "Protocolo seguro",
            "note": "Rastreio & Exame",
            "title": "Colonoscopia & Rastreio",
            "desc": "Exame preventivo e diagnóstico com preparação acompanhada passo a passo pela nossa equipa clínica.",
            "items": [
                "Orientação pré-exame via WhatsApp",
                "Ambiente clínico sereno e seguro",
                "Acompanhamento pós-exame"
            ]
        },
        "en": {
            "short": "Colonoscopy",
            "status": "Safe protocol",
            "note": "Screening exam",
            "title": "Colonoscopy & Screening",
            "desc": "Preventive diagnostic screening with step-by-step preparation guided by our clinical team.",
            "items": [
                "Pre-exam guidance via WhatsApp",
                "Calm, safe clinical suite",
                "Post-exam follow-up"
            ]
        }
    },
    {
        "value": "lab",
        "num": "04",
        "priceAoa": 12000,
        "isFrom": true,
        "img": "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=84",
        "pt": {
            "short": "Check-up & Lab",
            "status": "Laudo em 24h",
            "note": "Exames complementares",
            "title": "Exames Complementares & Check-up",
            "desc": "Análises clínicas complementares e check-up preventivo integrado com os nossos especialistas.",
            "items": [
                "Colheita rápida no centro",
                "Resultados digitais em 24h",
                "Integração direta com o médico"
            ]
        },
        "en": {
            "short": "Checkup & Lab",
            "status": "24h reports",
            "note": "Lab panels",
            "title": "Lab & Preventive Checkup",
            "desc": "Complementary clinical lab work and preventive panels integrated with our specialists.",
            "items": [
                "Fast on-site collection",
                "24h digital results",
                "Direct specialist review"
            ]
        }
    }
];

const DOCTORS = [
    { name: "Dra. Helena Costa", spec: "general", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80", pt: { role: "Medicina Familiar", bio: "12 anos em medicina preventiva e check-ups executivos em Luanda e Lisboa." }, en: { role: "Family Medicine", bio: "12 years in preventive medicine and executive health checkups." } },
    { name: "Dr. Marcos Mendes", spec: "cardiology", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80", pt: { role: "Cardiologia Clínica", bio: "Diagnóstico cardiovascular, hipertensão e ecocardiografia de alta precisão." }, en: { role: "Clinical Cardiology", bio: "Cardiovascular diagnostics, hypertension care, and on-site ECG." } },
    { name: "Dra. Sofia Ferreira", spec: "pediatrics", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80", pt: { role: "Pediatria & Neonatologia", bio: "Acompanhamento de desenvolvimento infantil e vacinação sem stress." }, en: { role: "Pediatrics & Child Care", bio: "Gentle child development care, wellness visits, and immunizations." } },
];

const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let activeSpecVal = "general";
let pickedDoctor = "";
let hasInitializedLang = false;

function formatPrice(aoa, isFrom = false) { const c = CURRENCIES[currentCur]; return `${isFrom ? TRANSLATIONS[currentLang].fromPrefix : ""}${c.fmt(aoa * c.rate)}`; }
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) { toastEl.textContent = msg; toastEl.classList.add("is-visible"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400); }

const specTabsEl = document.getElementById("spec-tabs");
const specSelectEl = document.getElementById("c-spec");
const feeDisplayEl = document.getElementById("selected-fee-display");

function renderSpecTabs() {
    specTabsEl.innerHTML = SPECIALTIES.map((s) => `
        <button type="button" class="spec-tab-btn${s.value === activeSpecVal ? " is-active" : ""}" role="tab" aria-selected="${s.value === activeSpecVal}" data-val="${s.value}">
            <span>${s.num}</span>
            <strong>${s[currentLang].short}</strong>
            <em>${formatPrice(s.priceAoa, s.isFrom)}</em>
        </button>
    `).join("");
    specTabsEl.querySelectorAll(".spec-tab-btn").forEach((b) => b.addEventListener("click", () => syncSelectedSpec(b.dataset.val, false, true)));
}

function syncSelectedSpec(val, scrollToForm = false, animateStage = false) {
    activeSpecVal = val;
    specSelectEl.value = val;
    const s = SPECIALTIES.find((x) => x.value === val) || SPECIALTIES[0];
    const copy = s[currentLang];
    document.getElementById("spec-stage-img").src = s.img;
    document.getElementById("spec-stage-img").alt = copy.title;
    document.getElementById("spec-stage-status").textContent = copy.status;
    document.getElementById("spec-stage-note").textContent = copy.note;
    document.getElementById("spec-stage-title").textContent = copy.title;
    document.getElementById("spec-stage-desc").textContent = copy.desc;
    document.getElementById("spec-stage-price").textContent = formatPrice(s.priceAoa, s.isFrom);
    document.getElementById("spec-stage-list").innerHTML = copy.items.map((it) => `<li>${it}</li>`).join("");
    feeDisplayEl.textContent = `${copy.title} · ${formatPrice(s.priceAoa, s.isFrom)}`;
    renderSpecTabs();

    if (animateStage && window.gsap && !reducedMotion) {
        gsap.fromTo("#spec-stage-card .spec-stage-body > *", { y: 10, opacity: 0.3 }, { y: 0, opacity: 1, duration: 0.36, stagger: 0.04, ease: "power2.out", overwrite: "auto" });
    }
    if (scrollToForm) {
        revealTargetSection("#agendar");
        document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
    }
}
document.getElementById("spec-stage-cta").addEventListener("click", () => syncSelectedSpec(activeSpecVal, true, false));
specSelectEl.addEventListener("change", () => syncSelectedSpec(specSelectEl.value, false, false));

const doctorsGrid = document.getElementById("doctors-grid");
function renderDoctors() {
    doctorsGrid.innerHTML = DOCTORS.map((d) => `
        <button type="button" class="doctor-card${pickedDoctor === d.name ? " is-picked" : ""}" data-doc="${d.name}" data-spec="${d.spec}">
            <div class="doctor-photo"><img src="${d.img}" alt="${d.name}" loading="lazy"></div>
            <div class="doctor-info"><span class="doctor-role">${d[currentLang].role}</span><h3>${d.name}</h3><p>${d[currentLang].bio}</p></div>
        </button>
    `).join("");
    doctorsGrid.querySelectorAll(".doctor-card").forEach((c) => {
        c.addEventListener("click", () => {
            pickedDoctor = c.dataset.doc;
            document.getElementById("c-doctor").value = pickedDoctor;
            syncSelectedSpec(c.dataset.spec, false, false);
            renderDoctors();
            showToast(`${pickedDoctor} — ${TRANSLATIONS[currentLang].toastPicked}`);
        });
    });
}

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; syncSelectedSpec(activeSpecVal, false, false); }
curDesktop.addEventListener("change", () => setCurrency(curDesktop.value));
curMobile.addEventListener("change", () => setCurrency(curMobile.value));

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    if (hasInitializedLang) document.body.classList.add("lang-switched");
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang === "pt" ? "pt-AO" : "en";
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml]; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { if (dict[el.dataset.i18nPlaceholder]) el.setAttribute("placeholder", dict[el.dataset.i18nPlaceholder]); });
    document.querySelectorAll(".lang-btn").forEach((b) => { b.classList.toggle("is-active", b.dataset.lang === lang); b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    syncSelectedSpec(activeSpecVal, false, false);
    renderDoctors();
    revealInView();
    hasInitializedLang = true;
}
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

const bookingForm = document.getElementById("booking-form");
const formStatus = document.getElementById("form-status");
bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const name = bookingForm.elements.name.value.trim();
    formStatus.classList.remove("is-error");
    if (!name) { formStatus.textContent = dict.errName; formStatus.classList.add("is-error"); return; }
    const s = SPECIALTIES.find((x) => x.value === bookingForm.elements.specialty.value) || SPECIALTIES[0];
    const msg = `${dict.waHead}\n\n${dict.waPatient}: ${name}\n${dict.waSpec}: ${s[currentLang].title}\n${dict.waDoc}: ${bookingForm.elements.doctor.value}\n${dict.waWhen}: ${bookingForm.elements.day.value} · ${bookingForm.elements.period.value}\n${dict.waFee}: ${formatPrice(s.priceAoa, s.isFrom)}`;
    formStatus.textContent = dict.okWa;
    window.open(`https://wa.me/244922655603?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

const progressBar = document.getElementById("scroll-progress");
const siteHeader = document.getElementById("top");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
const revealEls = Array.from(document.querySelectorAll(".reveal"));
function revealInView() {
    const threshold = window.innerHeight * 1.02;
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) el.classList.add("is-visible"); });
}
function revealTargetSection(hash) {
    if (!hash || hash === "#") return;
    const t = document.querySelector(hash);
    if (t) {
        const limitY = t.getBoundingClientRect().top + window.scrollY + window.innerHeight;
        revealEls.forEach((el) => { if (el.getBoundingClientRect().top + window.scrollY <= limitY || t.contains(el)) el.classList.add("is-visible"); });
    }
    setTimeout(revealInView, 150);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    revealInView();
}, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
window.addEventListener("hashchange", () => revealTargetSection(window.location.hash));

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); drawerClose.focus(); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 240); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => {
    el.addEventListener("click", (e) => {
        const href = el.getAttribute("href");
        closeDrawer();
        if (href && href.startsWith("#")) {
            e.preventDefault();
            revealTargetSection(href);
            const target = document.querySelector(href);
            if (target) { history.replaceState(null, "", href); requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" })); }
        }
    });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });
window.addEventListener("resize", () => { if (window.innerWidth > 1040 && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);

/* Calm GSAP + ScrollTrigger + Lenis Medical Motion */
(function initClinicMotion() {
    if (reducedMotion || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    let lenis = null;
    if (window.Lenis && finePointer) {
        lenis = new Lenis({ duration: 1.0, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
    }

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        if (a.hasAttribute("data-drawer-close")) return;
        a.addEventListener("click", (e) => {
            const hash = a.getAttribute("href");
            if (hash === "#top" || hash === "#hero") {
                e.preventDefault();
                if (lenis) {
                    lenis.scrollTo(0, { duration: 0.75, force: true });
                    setTimeout(() => { if (window.scrollY > 60) window.scrollTo(0, 0); }, 850);
                } else {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }
                history.replaceState(null, "", "#hero");
                return;
            }
            const target = hash && hash !== "#" ? document.querySelector(hash) : null;
            if (target) {
                revealTargetSection(hash);
                if (lenis) { e.preventDefault(); lenis.scrollTo(target, { offset: -64, duration: 0.85 }); history.replaceState(null, "", hash); }
            }
        });
    });

    document.querySelectorAll("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count) || 0;
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const useSep = el.dataset.format === "sep";
        const obj = { n: 0 };
        ScrollTrigger.create({
            trigger: el,
            start: "top 92%",
            once: true,
            onEnter: () => gsap.to(obj, {
                n: end,
                duration: 1.15,
                ease: "power2.out",
                onUpdate: () => {
                    const rounded = Math.round(obj.n);
                    const str = useSep ? rounded.toLocaleString("pt-PT") : String(rounded);
                    el.textContent = `${prefix}${str}${suffix}`;
                },
            }),
        });
    });
})();
