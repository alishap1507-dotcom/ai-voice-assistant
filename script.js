/* ==========================================================================
   SIGMA UNIVERSITY MASTER CLIENT JAVASCRIPT
   Unified Moveable Widget, Click-Outside-to-Close, & Robust Program Search
   ========================================================================== */

/* ============================================================
   LANGUAGE DROPDOWN - preferred language state
   ============================================================ */
let preferredLang = 'auto'; // 'auto' or a BCP-47 code like 'gu-IN'
let preferredLangName = 'Auto';

const LANG_VOICE_MAP = {
  'auto':    'en-IN',
  'en-IN':   'en-IN',
  'hi-IN':   'hi-IN',
  'hinglish':'hi-IN',
  'gu-IN':   'gu-IN',
  'mr-IN':   'mr-IN',
  'bn-IN':   'bn-IN',
  'ta-IN':   'ta-IN',
  'te-IN':   'te-IN',
  'kn-IN':   'kn-IN',
  'ml-IN':   'ml-IN',
  'pa-IN':   'pa-IN',
  'or-IN':   'or-IN',
  'as-IN':   'as-IN',
  'ur-IN':   'ur-IN',
  'ne-NP':   'ne-NP',
  'sa-IN':   'sa-IN',
  'ar-SA':   'ar-SA',
  'fr-FR':   'fr-FR',
  'de-DE':   'de-DE',
  'es-ES':   'es-ES'
};

function initLangDropdown() {
  // Language is detected automatically from user text and speech
}

// Authentic In-Memory Fallback Dataset (ensures 100% operation on both http:// and file://)
const FALLBACK_PROGRAMS = [
    {
        id: 7,
        code: "BCA",
        name: "BCA (Bachelor of Computer Applications)",
        category: "Computer",
        department: "Faculty of Computer Applications & IT",
        level: "Undergraduate",
        duration: "3 Years (6 Semesters)",
        annual_fee: 80000,
        fee_display: "₹80,000 / year",
        eligibility: "10+2 in any stream (Science/Commerce/Arts) with English as a compulsory subject.",
        admission_process: "Direct University Merit Admission",
        description: "Premier computer applications program teaching programming (C++, Java, Python), Web Development, DBMS, and Mobile Apps.",
        curriculum_highlights: "Python Programming, Java, Web Technologies (HTML/CSS/JS), Database Management, Software Engineering, Mobile App Development.",
        career_roles: "Full Stack Developer, Software Programmer, Web Designer, Database Administrator, App Developer",
        seats: 120,
        is_popular: 1
    },
    {
        id: 1,
        code: "BTECH-CSE",
        name: "B.Tech Computer Science & Engineering",
        category: "Engineering",
        department: "Faculty of Engineering & Technology",
        level: "Undergraduate",
        duration: "4 Years (8 Semesters)",
        annual_fee: 120000,
        fee_display: "₹1,20,000 / year",
        eligibility: "10+2 with Physics, Mathematics & Chemistry/CS with min 45% + GUJCET / JEE Main.",
        admission_process: "ACPC Counseling / University Merit Quota",
        description: "Comprehensive degree covering Data Structures, AI/ML, Cloud Computing, Cyber Security, Full-Stack Development and IoT.",
        curriculum_highlights: "Object Oriented Programming, Operating Systems, Database Management, Cloud Computing, AI & Neural Networks.",
        career_roles: "Software Engineer, Cloud Architect, Full Stack Developer, Data Analyst",
        seats: 180,
        is_popular: 1
    },
    {
        id: 2,
        code: "BTECH-AIML",
        name: "B.Tech Artificial Intelligence & Machine Learning",
        category: "Engineering",
        department: "Faculty of Engineering & Technology",
        level: "Undergraduate",
        duration: "4 Years (8 Semesters)",
        annual_fee: 130000,
        fee_display: "₹1,30,000 / year",
        eligibility: "10+2 PCM min 50% + GUJCET / JEE Main.",
        admission_process: "ACPC Counseling / University Merit Quota",
        description: "Specialized engineering program focused on Deep Learning, NLP, Computer Vision, Robotics, and Generative AI systems.",
        curriculum_highlights: "Python & R, Linear Algebra, Machine Learning Algorithms, Deep Learning, NLP, Big Data Analytics.",
        career_roles: "AI Engineer, ML Specialist, Data Scientist, Prompt Engineer",
        seats: 60,
        is_popular: 1
    },
    {
        id: 8,
        code: "MCA",
        name: "MCA (Master of Computer Applications)",
        category: "Computer",
        department: "Faculty of Computer Applications & IT",
        level: "Postgraduate",
        duration: "2 Years (4 Semesters)",
        annual_fee: 100000,
        fee_display: "₹1,00,000 / year",
        eligibility: "BCA / B.Sc (CS/IT) / B.Com / B.A. with Mathematics at 10+2 or Graduation with min 50%.",
        admission_process: "ACPC Counseling / University Merit",
        description: "Postgraduate mastery in enterprise software engineering, cloud microservices, and AI integrations.",
        curriculum_highlights: "Enterprise Java, MEAN/MERN Stack, Machine Learning, Cloud Architecture, DevOps & Docker.",
        career_roles: "Senior Software Developer, Team Lead, Solutions Architect, IT Consultant",
        seats: 60,
        is_popular: 1
    },
    {
        id: 10,
        code: "BBA",
        name: "BBA (Bachelor of Business Administration)",
        category: "Management",
        department: "Faculty of Commerce & Management",
        level: "Undergraduate",
        duration: "3 Years (6 Semesters)",
        annual_fee: 75000,
        fee_display: "₹75,000 / year",
        eligibility: "10+2 in any stream (Commerce, Science, or Arts) with English.",
        admission_process: "Merit Based Admission",
        description: "Prepares future executives in Marketing, Finance, HR, Entrepreneurship, and International Business.",
        curriculum_highlights: "Principles of Management, Financial Accounting, Digital Marketing, Human Resource Management, Business Law.",
        career_roles: "Business Development Executive, Marketing Executive, HR Associate, Financial Analyst",
        seats: 90,
        is_popular: 1
    },
    {
        id: 11,
        code: "MBA",
        name: "MBA (Master of Business Administration)",
        category: "Management",
        department: "Faculty of Commerce & Management",
        level: "Postgraduate",
        duration: "2 Years (4 Semesters)",
        annual_fee: 150000,
        fee_display: "₹1,50,000 / year",
        eligibility: "Graduation in any discipline with min 50% + CMAT / University Entrance.",
        admission_process: "ACPC Counseling / Direct Management Quota",
        description: "Flagship MBA program offering specializations in Marketing, Finance, HR, Supply Chain, and Business Analytics.",
        curriculum_highlights: "Strategic Management, Corporate Finance, Consumer Behavior, Business Analytics, International Trade.",
        career_roles: "Branch Manager, Product Manager, Investment Banker, Management Consultant",
        seats: 120,
        is_popular: 1
    },
    {
        id: 14,
        code: "BPHARM",
        name: "B.Pharm (Bachelor of Pharmacy)",
        category: "Health",
        department: "Faculty of Pharmacy",
        level: "Undergraduate",
        duration: "4 Years (8 Semesters)",
        annual_fee: 110000,
        fee_display: "₹1,10,000 / year",
        eligibility: "10+2 with Physics & Chemistry as compulsory + Math/Biology with min 45% + GUJCET.",
        admission_process: "ACPC Counseling / University Quota (PCI Approved)",
        description: "PCI approved comprehensive degree in Pharmacology, Pharmaceutical Chemistry, Pharmacognosy, and Clinical Trials.",
        curriculum_highlights: "Pharmaceutics, Pharmaceutical Organic Chemistry, Pharmacology, Hospital Pharmacy, Drug Regulatory Affairs.",
        career_roles: "Registered Pharmacist, Drug Safety Officer, Quality Control Specialist, Clinical Research Associate",
        seats: 100,
        is_popular: 1
    },
    {
        id: 16,
        code: "BPT",
        name: "BPT (Bachelor of Physiotherapy)",
        category: "Health",
        department: "Faculty of Physiotherapy & Healthcare",
        level: "Undergraduate",
        duration: "4.5 Years (Includes 6 Months Compulsory Internship)",
        annual_fee: 90000,
        fee_display: "₹90,000 / year",
        eligibility: "10+2 with Physics, Chemistry & Biology (PCB) min 45% + Gujarat Board/CBSE.",
        admission_process: "Gujarat Physiotherapy Admission Committee / Merit Quota",
        description: "Clinical rehabilitation program with extensive hands-on hospital bedside training, sports physiotherapy, and neuro-rehab.",
        curriculum_highlights: "Anatomy & Physiology, Biomechanics, Exercise Therapy, Electrotherapy, Orthopedic & Neurological Physiotherapy.",
        career_roles: "Physiotherapist, Sports Rehab Consultant, Hospital Clinical Specialist, Clinic Owner",
        seats: 50,
        is_popular: 1
    },
    {
        id: 5,
        code: "DIPL-ENG",
        name: "Diploma in Engineering (Polytechnic)",
        category: "Engineering",
        department: "Faculty of Engineering & Technology",
        level: "Diploma",
        duration: "3 Years (6 Semesters)",
        annual_fee: 70000,
        fee_display: "₹70,000 / year",
        eligibility: "Passed Class 10th (SSC) with Mathematics and Science min 35%.",
        admission_process: "ACPDC Centralized Admission / Direct College Merit",
        description: "Practical technical diploma with extensive workshop training in Mechanical, Computer, Electrical, and Civil disciplines.",
        curriculum_highlights: "Engineering Workshop, Basic Electrical & Electronics, Applied Mechanics, CNC Programming.",
        career_roles: "Junior Engineer, Technical Supervisor, CAD Technician, Maintenance Officer",
        seats: 120,
        is_popular: 1
    },
    {
        id: 20,
        code: "BDES",
        name: "B.Des (Bachelor of Design)",
        category: "Design",
        department: "Faculty of Design & Fine Arts",
        level: "Undergraduate",
        duration: "4 Years (8 Semesters)",
        annual_fee: 100000,
        fee_display: "₹1,00,000 / year",
        eligibility: "10+2 any stream min 45% + Portfolio / Aptitude test.",
        admission_process: "Creative Portfolio Review & Interview",
        description: "Product design, UI/UX, graphic communications, and spatial interior design with industry studio projects.",
        curriculum_highlights: "Design Thinking, Sketching & Visualization, UI/UX Prototyping, Materials & Processes.",
        career_roles: "UI/UX Designer, Product Designer, Graphic Artist, Creative Art Director",
        seats: 40,
        is_popular: 1
    },
    {
        id: 12,
        code: "BCOM",
        name: "B.Com (Honours)",
        category: "Commerce",
        department: "Faculty of Commerce & Management",
        level: "Undergraduate",
        duration: "3 Years (6 Semesters)",
        annual_fee: 60000,
        fee_display: "₹60,000 / year",
        eligibility: "10+2 Commerce / Science with min 45%.",
        admission_process: "Merit Based Direct Admission",
        description: "In-depth understanding of corporate taxation, GST, auditing, banking practices, and commercial jurisprudence.",
        curriculum_highlights: "Financial Accounting, Corporate Law, Direct & Indirect Tax, Auditing, Cost Management.",
        career_roles: "Accountant, Tax Consultant, Audit Assistant, Banking Executive",
        seats: 60,
        is_popular: 0
    },
    {
        id: 17,
        code: "BSC-CHEM",
        name: "B.Sc Chemistry",
        category: "Science",
        department: "Faculty of Science & Research",
        level: "Undergraduate",
        duration: "3 Years (6 Semesters)",
        annual_fee: 65000,
        fee_display: "₹65,000 / year",
        eligibility: "10+2 Science with Chemistry min 45%.",
        admission_process: "Direct Merit Based",
        description: "Practical laboratory chemistry covering Organic synthesis, Inorganic compounds, and Analytical instrumentation.",
        curriculum_highlights: "Organic Chemistry, Inorganic Reactions, Physical Chemistry, Analytical Methods.",
        career_roles: "Chemist, QC/QA Analyst, Lab Executive, Chemical Plant Operator",
        seats: 60,
        is_popular: 0
    }
];

const FALLBACK_FACILITIES = {
    Hostel: {
        category: "Hostel",
        title: "On-Campus Student Residences (Boys & Girls)",
        description: "Separate safe and secure hostel blocks for boys and girls with 24x7 security, CCTV monitoring, and biometric access.",
        types: ["Non-AC 3 Sharing (₹65,000/year)", "Non-AC 2 Sharing (₹75,000/year)", "AC 2 Sharing (₹95,000/year)"],
        amenities: ["Nutritious 4-Meal Pure Veg Mess (Breakfast, Lunch, High Tea, Dinner)", "High Speed Wi-Fi Internet in all rooms", "RO Water Purifiers & Solar Water Heaters", "Gymnasium, Table Tennis & Indoor Recreation", "Laundry Facilities & 24/7 First Aid Support"],
        rules: "Curfew time is 9:00 PM. Visitors allowed only during visiting hours. Anti-ragging strictly enforced with zero tolerance."
    },
    Transport: {
        category: "Transport",
        title: "University Bus Transportation Network",
        description: "A fleet of 35+ GPS-tracked college buses operating across all prominent areas of Vadodara city, Waghodia, Halol, Godhra, and Anand.",
        routes: [
            { route_no: "R-01", area: "Vadodara Central Railway Station - Sayajigunj - Fatehgunj - Campus", departure: "7:45 AM" },
            { route_no: "R-02", area: "Manjalpur - Makarpura - Tarsali - Waghodia Crossing - Campus", departure: "7:50 AM" },
            { route_no: "R-03", area: "Alkapuri - Akota - Gotri - Subhanpura - Campus", departure: "7:40 AM" },
            { route_no: "R-04", area: "Karelibaug - Amit Nagar - VIP Road - Ajwa Road - Campus", departure: "8:00 AM" },
            { route_no: "R-05", area: "Halol Bus Station - Jarod - Campus", departure: "7:30 AM" },
            { route_no: "R-06", area: "Godhra - Kalol - Campus", departure: "7:15 AM" }
        ],
        fee: "₹18,000 to ₹26,000 annually depending on route distance.",
        safety: "Speed governors, GPS tracking, and experienced drivers on all routes."
    },
    Library: {
        category: "Library",
        title: "Central Knowledge Resource Centre",
        description: "3-story digital and physical central library holding over 65,000+ volumes, international journals, DELNET e-resources, and reading halls.",
        holdings: ["65,000+ Books & Reference Volumes", "IEEE, Springer, ScienceDirect & DELNET Subscriptions", "100+ Terminal E-Library Section", "Reprographic & Printing Desk", "Open 8:00 AM to 8:00 PM on all academic days"],
        rules: "Books issued for 14 days with online renewal. Silence strictly observed."
    },
    Labs: {
        category: "Labs",
        title: "High-Tech Laboratories & AI Research Centre",
        description: "Over 100+ specialized laboratories including AI/Robotics Center, Cloud Computing Lab, Advanced Pharmacology Lab, and CAD/CAM Machining Centre.",
        features: ["NVIDIA GPU Workstation Lab for Deep Learning & Computer Vision", "Advanced CNC Milling & Turning Lathes", "Animal House & Pharmaceutical Formulation Machine Room", "Microbiology Biosafety Level-2 Testing Lab", "1 Gbps Leased Line Cisco High-Speed Campus Network"]
    },
    Sports: {
        category: "Sports",
        title: "Sports Complex & Recreation Grounds",
        description: "Extensive athletic infrastructure promoting physical health, team sports, and athletic excellence.",
        facilities: ["Full size Cricket & Football Turf Ground", "Floodlit Basketball & Volleyball Courts", "Badminton Indoor Courts", "Fully equipped modern Gymnasium with certified trainer", "Annual Inter-College Sports Carnival (Sigma Olympiad)"]
    },
    Medical: {
        category: "Medical",
        title: "Campus Healthcare & Physiotherapy OPD Clinic",
        description: "On-campus health center staffed with qualified resident doctors and an attached Physiotherapy Outpatient Clinic (OPD).",
        services: ["Free primary medical consultation for enrolled students", "Emergency first-responder team & 24/7 dedicated campus ambulance", "Routine health screening, blood donation camps & dental checkups", "Tie-ups with premier hospitals in Vadodara"]
    },
    Cafeteria: {
        category: "Cafeteria",
        title: "Campus Food Court & Cafeteria",
        description: "Spacious and hygienic food court offering healthy vegetarian meals, snacks, fresh fruit juices, and refreshments.",
        features: ["Multi-cuisine menu with North & South Indian dishes", "Strict hygiene and food safety quality standards", "Open from 8:00 AM to 7:00 PM", "Subsidized student prices and digital payments accepted"]
    },
    Events: {
        category: "Events",
        title: "Campus Cultural & Technical Festivals",
        description: "Vibrant student life featuring national symposiums, hackathons, and cultural galas.",
        features: ["InnovateX National TechFest with 36-hour Hackathon & Robo-Wars", "Spandan Annual Cultural Festival with celebrity musical night", "Annual Youth Sports Olympiad", "Technical workshops, startup pitch days, and guest speaker series"]
    }
};

// Global App State
let allPrograms = FALLBACK_PROGRAMS;
let facilitiesData = FALLBACK_FACILITIES;
let currentCategory = "all";
let visibleCoursesCount = 8;
const COURSES_INCREMENT = 8;

let currentLang = "en-IN"; // STRICTLY ENGLISH DEFAULT
let isListening = false;
let recognition = null;
let currentUtterance = null;
let isVoiceOutputEnabled = true; // Auto-voice response (Default: ON)
let speechUnlocked = false;
let speechResumeTimer = null;

/* ==========================================================================
   1. APP INITIALIZATION
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initPrograms();
    initFacilities();
    initAdmissionForm();
    initStatusLookup();
    initAIAssistantWidget();
    initVoiceAssistant();
    initDraggableWidget();
    initLangDropdown();
});

/* Navigation & Header */
function initNavigation() {
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("nav");
    if (menuBtn && nav) {
        menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => nav.classList.remove("open"));
        });
    }

    const topStatus = document.getElementById("checkStatusTopBtn");
    const heroStatus = document.getElementById("heroStatusBtn");
    const footerStatus = document.getElementById("footerStatusBtn");
    [topStatus, heroStatus, footerStatus].forEach(btn => {
        if (btn) btn.addEventListener("click", openStatusModal);
    });

    const mapBtn = document.getElementById("campusLocBtn");
    if (mapBtn) {
        mapBtn.addEventListener("click", () => {
            alert(
                "Sigma University Campus\n" +
                "Location: Ajwa-Nimeta Road, At: Bakrol, Post: Waghodia, Vadodara - 390019, Gujarat\n\n" +
                "Transport: 35+ buses connect Vadodara railway station (18 km), Alkapuri, Manjalpur, Halol & Godhra directly to campus.\n" +
                "Visiting Hours: Mon - Sat (9:00 AM to 5:00 PM)"
            );
        });
    }
}

/* ==========================================================================
   2. ROBUST PROGRAM DATA & INSTANT SEARCH (Matches "bca", "mba", etc.)
   ========================================================================== */

async function initPrograms() {
    const progSelect = document.getElementById("programSelect");
    const searchInput = document.getElementById("courseSearch");
    const filterSelect = document.getElementById("courseFilter");
    const showMoreBtn = document.getElementById("showMoreCourses");

    // Fetch from backend API, fall back to in-memory data if offline/file://
    try {
        const res = await fetch("/api/programs");
        const json = await res.json();
        if (json.success && json.data.length > 0) {
            allPrograms = json.data;
        }
    } catch (e) {
        console.log("Using in-memory seed programs data.");
    }

    populateFeeModalTable(allPrograms);
    populateProgramDropdown(allPrograms, progSelect);
    renderPrograms();

    // Instant Search Input Listener
    if (searchInput) {
        searchInput.addEventListener("input", () => {
            visibleCoursesCount = COURSES_INCREMENT;
            renderPrograms();
        });
    }

    // Category Filter Listener
    if (filterSelect) {
        filterSelect.addEventListener("change", (e) => {
            currentCategory = e.target.value;
            visibleCoursesCount = COURSES_INCREMENT;
            renderPrograms();
        });
    }

    // Show More Courses Listener
    if (showMoreBtn) {
        showMoreBtn.addEventListener("click", () => {
            visibleCoursesCount += COURSES_INCREMENT;
            renderPrograms();
        });
    }
}

function renderPrograms() {
    const grid = document.getElementById("courseGrid");
    const searchInput = document.getElementById("courseSearch");
    const showMoreBtn = document.getElementById("showMoreCourses");
    const filterSelect = document.getElementById("courseFilter");

    if (!grid) return;

    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    // Comprehensive filter matching: checks code (bca), name, category, description
    let filtered = allPrograms.filter(prog => {
        const pName = (prog.name || "").toLowerCase();
        const pCode = (prog.code || "").toLowerCase();
        const pDesc = (prog.description || "").toLowerCase();
        const pCat = (prog.category || "").toLowerCase();

        const matchesQuery = !query ||
            pName.includes(query) ||
            pCode.includes(query) ||
            pCat.includes(query) ||
            pDesc.includes(query);

        const matchesCategory = currentCategory === "all" || prog.category === currentCategory;

        return matchesCategory && matchesQuery;
    });

    // If query was typed but no results in currently selected category, search across ALL categories!
    if (filtered.length === 0 && query && currentCategory !== "all") {
        filtered = allPrograms.filter(prog => {
            const pName = (prog.name || "").toLowerCase();
            const pCode = (prog.code || "").toLowerCase();
            const pDesc = (prog.description || "").toLowerCase();
            return pName.includes(query) || pCode.includes(query) || pDesc.includes(query);
        });
        if (filtered.length > 0 && filterSelect) {
            filterSelect.value = "all";
            currentCategory = "all";
        }
    }

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="loading-state">
                <i class="fa-solid fa-folder-open"></i> No programs found matching "${query}". Try searching "BCA", "B.Tech", "MBA" or "Pharmacy".
            </div>
        `;
        if (showMoreBtn) showMoreBtn.style.display = "none";
        return;
    }

    const visible = filtered.slice(0, visibleCoursesCount);

    grid.innerHTML = visible.map(prog => `
        <article class="course-card" data-id="${prog.id}" onclick="viewProgramDetails(${prog.id})">

            <h3>${prog.name}</h3>
        </article>
    `).join("");

    if (showMoreBtn) {
        showMoreBtn.style.display = visibleCoursesCount < filtered.length ? "inline-block" : "none";
    }
}

function populateProgramDropdown(programs, selectEl) {
    if (!selectEl) return;
    selectEl.innerHTML = '<option value="">-- Choose Your Course --</option>';
    programs.forEach(prog => {
        const opt = document.createElement("option");
        opt.value = prog.name;
        opt.textContent = prog.name;
        opt.dataset.code = prog.code;
        selectEl.appendChild(opt);
    });
}

function populateFeeModalTable() {
    const feeTableBody = document.getElementById("feeTableBody");
    const feeTableWrap = document.querySelector(".fee-table-wrap");
    const feePanelBtn = document.getElementById("feeToggleBtn") || document.getElementById("viewFeeModalBtn");
    const feePanel = document.getElementById("feePanel");
    const feeModal = document.getElementById("feeModal");
    const feeClose = document.getElementById("feeClose");
    const tabsContainer = document.getElementById("feeModalTabs");

    // Unified single source of truth for all programs and degrees
    const feePrograms = [
        // UG PROGRAMS
        { category: "UG", name: "B.Tech Computer Science & Engineering", level: "Undergraduate", duration: "4 Years", fee_display: "₹1,20,000 / year", admission_process: "ACPC Counseling / University Merit", seats: 180 },
        { category: "UG", name: "B.Tech Artificial Intelligence & Machine Learning", level: "Undergraduate", duration: "4 Years", fee_display: "₹1,30,000 / year", admission_process: "ACPC Counseling / University Merit", seats: 60 },
        { category: "UG", name: "B.Tech Mechanical Engineering", level: "Undergraduate", duration: "4 Years", fee_display: "₹1,00,000 / year", admission_process: "ACPC Counseling / University Merit", seats: 60 },
        { category: "UG", name: "B.Tech Civil Engineering", level: "Undergraduate", duration: "4 Years", fee_display: "₹90,000 / year", admission_process: "ACPC Counseling / University Merit", seats: 60 },
        { category: "UG", name: "BCA (Bachelor of Computer Applications)", level: "Undergraduate", duration: "3 Years", fee_display: "₹80,000 / year", admission_process: "Direct University Merit Admission", seats: 120 },
        { category: "UG", name: "BBA (Bachelor of Business Administration)", level: "Undergraduate", duration: "3 Years", fee_display: "₹75,000 / year", admission_process: "Direct University Merit Admission", seats: 90 },
        { category: "UG", name: "B.Com (Honours)", level: "Undergraduate", duration: "3 Years", fee_display: "₹60,000 / year", admission_process: "Direct University Merit Admission", seats: 60 },
        { category: "UG", name: "B.Pharm (Bachelor of Pharmacy)", level: "Undergraduate", duration: "4 Years", fee_display: "₹1,10,000 / year", admission_process: "ACPC Counseling / PCI Approved Quota", seats: 100 },
        { category: "UG", name: "BPT (Bachelor of Physiotherapy)", level: "Undergraduate", duration: "4.5 Years", fee_display: "₹90,000 / year", admission_process: "Gujarat Physiotherapy Committee", seats: 50 },
        { category: "UG", name: "B.Sc Computer Science / IT", level: "Undergraduate", duration: "3 Years", fee_display: "₹65,000 / year", admission_process: "Direct University Merit Admission", seats: 60 },
        { category: "UG", name: "B.Sc Chemistry", level: "Undergraduate", duration: "3 Years", fee_display: "₹65,000 / year", admission_process: "Direct University Merit Admission", seats: 60 },
        { category: "UG", name: "B.Sc Biotechnology", level: "Undergraduate", duration: "3 Years", fee_display: "₹65,000 / year", admission_process: "Direct University Merit Admission", seats: 60 },
        { category: "UG", name: "B.Des (Bachelor of Design)", level: "Undergraduate", duration: "4 Years", fee_display: "₹1,00,000 / year", admission_process: "Portfolio Review & Interview", seats: 40 },

        // PG PROGRAMS
        { category: "PG", name: "MCA (Master of Computer Applications)", level: "Postgraduate", duration: "2 Years", fee_display: "₹1,00,000 / year", admission_process: "ACPC Counseling / University Merit", seats: 60 },
        { category: "PG", name: "MBA (Master of Business Administration)", level: "Postgraduate", duration: "2 Years", fee_display: "₹1,50,000 / year", admission_process: "ACPC / CMAT / University Quota", seats: 120 },
        { category: "PG", name: "M.Tech Computer Science & Engineering", level: "Postgraduate", duration: "2 Years", fee_display: "₹1,20,000 / year", admission_process: "GATE / University Entrance Exam", seats: 30 },
        { category: "PG", name: "M.Sc Computer Science", level: "Postgraduate", duration: "2 Years", fee_display: "₹80,000 / year", admission_process: "Direct University Merit Admission", seats: 40 },
        { category: "PG", name: "MPT (Master of Physiotherapy)", level: "Postgraduate", duration: "2 Years", fee_display: "₹1,00,000 / year", admission_process: "University Entrance / Merit Quota", seats: 25 },
        { category: "PG", name: "M.Pharm (Master of Pharmacy)", level: "Postgraduate", duration: "2 Years", fee_display: "₹1,10,000 / year", admission_process: "GPAT / ACPC Counseling", seats: 30 },

        // PHD PROGRAMS
        { category: "PhD", name: "Ph.D in Engineering & Technology", level: "Doctoral", duration: "Min. 3 Years", fee_display: "Contact Admission Office", admission_process: "UGC NET / GATE / SUDET Entrance", seats: 15 },
        { category: "PhD", name: "Ph.D in Computer Applications & IT", level: "Doctoral", duration: "Min. 3 Years", fee_display: "Contact Admission Office", admission_process: "UGC NET / SUDET Entrance", seats: 10 },
        { category: "PhD", name: "Ph.D in Management & Commerce", level: "Doctoral", duration: "Min. 3 Years", fee_display: "Contact Admission Office", admission_process: "UGC NET / SUDET Entrance", seats: 12 },
        { category: "PhD", name: "Ph.D in Pharmacy & Pharmaceutical Sciences", level: "Doctoral", duration: "Min. 3 Years", fee_display: "Contact Admission Office", admission_process: "GPAT / UGC NET / SUDET", seats: 8 },
        { category: "PhD", name: "Ph.D in Physiotherapy & Healthcare", level: "Doctoral", duration: "Min. 3 Years", fee_display: "Contact Admission Office", admission_process: "SUDET Entrance & Interview", seats: 6 },
        { category: "PhD", name: "Ph.D in Pure & Applied Sciences", level: "Doctoral", duration: "Min. 3 Years", fee_display: "Contact Admission Office", admission_process: "CSIR NET / GATE / SUDET", seats: 10 },
        { category: "PhD", name: "Ph.D in Design & Fine Arts", level: "Doctoral", duration: "Min. 3 Years", fee_display: "Contact Admission Office", admission_process: "Portfolio & SUDET Entrance", seats: 5 }
    ];

    let currentModalTab = "UG";

    const renderFeeCategoryTable = (category) => {
        if (!feeTableBody) return;
        const filtered = feePrograms.filter(p => p.category.toUpperCase() === category.toUpperCase());
        feeTableBody.innerHTML = filtered.map(p => `
            <tr>
                <td><strong>${p.name}</strong></td>
                <td><span class="tag-badge">${p.level}</span></td>
                <td>${p.duration}</td>
                <td><strong style="color:var(--accent); font-size:14px;">${p.fee_display}</strong></td>
                <td>${p.admission_process}</td>
                <td>${p.seats ? p.seats + ' Seats' : 'Available'}</td>
            </tr>
        `).join("");

        if (feeTableWrap) {
            feeTableWrap.scrollTop = 0;
        }
    };

    const setModalTab = (tabName) => {
        currentModalTab = tabName;
        if (tabsContainer) {
            tabsContainer.querySelectorAll(".fee-modal-tab").forEach(tab => {
                const isActive = (tab.dataset.tab || "").toUpperCase() === tabName.toUpperCase();
                tab.classList.toggle("active", isActive);
            });
        }
        renderFeeCategoryTable(tabName);
    };

    if (tabsContainer) {
        tabsContainer.addEventListener("click", (e) => {
            const btn = e.target.closest(".fee-modal-tab");
            if (!btn) return;
            const tabKey = (btn.dataset.tab || "ug").toUpperCase();
            setModalTab(tabKey);
        });
    }

    const openFee = (e) => {
        if (e) e.stopPropagation();
        if (feeModal) {
            setModalTab("UG");
            feeModal.classList.add("show");
            document.body.style.overflow = "hidden";
        }
    };

    const closeFee = () => {
        if (feeModal) {
            feeModal.classList.remove("show");
            document.body.style.overflow = "";
        }
    };

    if (feePanelBtn) feePanelBtn.addEventListener("click", openFee);
    if (feePanel) feePanel.addEventListener("click", openFee);
    if (feeClose) feeClose.addEventListener("click", closeFee);
    if (feeModal) {
        feeModal.addEventListener("click", (e) => {
            if (e.target === feeModal) closeFee();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && feeModal && feeModal.classList.contains("show")) {
            closeFee();
        }
    });

    // Initial render default
    renderFeeCategoryTable("UG");
}

/* ==========================================================================
   3. CLICKABLE PROGRAM & CAMPUS LIFE MODALS
   ========================================================================== */

/* Program Detail Modal */
window.viewProgramDetails = function(progId) {
    const prog = allPrograms.find(p => p.id === progId);
    if (!prog) return;

    const modal = document.getElementById("programModal");
    document.getElementById("pModalDept").textContent = (prog.department || "Faculty").toUpperCase();
    document.getElementById("pModalTitle").textContent = prog.name;
    document.getElementById("pModalLevel").textContent = prog.level;
    document.getElementById("pModalDuration").textContent = prog.duration;
    document.getElementById("pModalFee").textContent = `Annual Fee: ${prog.fee_display}`;
    document.getElementById("pModalSeats").textContent = `Seats: ${prog.seats || 60}`;

    document.getElementById("pModalDesc").textContent = prog.description;
    document.getElementById("pModalEligibility").textContent = prog.eligibility;
    document.getElementById("pModalCurriculum").textContent = prog.curriculum_highlights || "Standard university syllabus and practicals.";
    document.getElementById("pModalCareers").textContent = prog.career_roles || "Professional careers in industry.";

    const applyBtn = document.getElementById("pModalApplyBtn");
    applyBtn.onclick = () => {
        modal.classList.remove("show");
        const select = document.getElementById("programSelect");
        if (select) select.value = prog.name;
        const adm = document.getElementById("admissions");
        if (adm) adm.scrollIntoView({ behavior: "smooth" });
    };

    const askAIBtn = document.getElementById("pModalAskAIBtn");
    if (askAIBtn) {
        askAIBtn.onclick = () => {
            modal.classList.remove("show");
            openChat();
            const input = document.getElementById("aiInput");
            if (input) {
                input.value = `Tell me more details about ${prog.name}`;
            }
            sendAIMessage();
        };
    }

    modal.classList.add("show");
};

const progModalClose = document.getElementById("programModalClose");
const progModal = document.getElementById("programModal");
if (progModalClose && progModal) {
    progModalClose.addEventListener("click", () => progModal.classList.remove("show"));
    progModal.addEventListener("click", (e) => {
        if (e.target === progModal) progModal.classList.remove("show");
    });
}

/* Campus Life Facilities */
async function initFacilities() {
    try {
        const res = await fetch("/api/facilities");
        const json = await res.json();
        if (json.success && json.data) {
            json.data.forEach(f => {
                facilitiesData[f.category] = {
                    ...f,
                    ...(f.details || {})
                };
            });
        }
    } catch (e) {
        console.log("Using in-memory facilities cache.");
    }

    document.querySelectorAll(".clickable-feature").forEach(card => {
        card.addEventListener("click", () => {
            const cat = card.dataset.facility;
            openFacilityModal(cat);
        });
    });
}

function openFacilityModal(category) {
    const fac = facilitiesData[category] || FALLBACK_FACILITIES[category];
    if (!fac) return;

    const modal = document.getElementById("facilityModal");
    document.getElementById("facModalCategory").textContent = `CAMPUS LIFE • ${category.toUpperCase()}`;
    document.getElementById("facModalTitle").textContent = fac.title;
    document.getElementById("facModalDesc").textContent = fac.description;

    const dyn = document.getElementById("facModalDynamic");
    dyn.innerHTML = "";

    if (category === "Hostel" && fac.types) {
        dyn.innerHTML = `
            <div class="info-block">
                <h4><i class="fa-solid fa-bed"></i> Room Types & Annual Fees</h4>
                <ul style="margin:6px 0 0 18px; padding:0; font-size:13px; color:#475569;">
                    ${fac.types.map(t => `<li style="margin-bottom:4px;"><strong>${t}</strong></li>`).join("")}
                </ul>
            </div>
            <div class="info-block">
                <h4><i class="fa-solid fa-utensils"></i> 4-Meal Vegetarian Mess & Amenities</h4>
                <ul style="margin:6px 0 0 18px; padding:0; font-size:13px; color:#475569;">
                    ${(fac.amenities || []).map(a => `<li style="margin-bottom:4px;">${a}</li>`).join("")}
                </ul>
            </div>
            <div class="info-block">
                <h4><i class="fa-solid fa-shield-halved"></i> Security & Curfew Rules</h4>
                <p>${fac.rules || "9:00 PM curfew. 24/7 CCTV surveillance & resident warden."}</p>
            </div>
        `;
    } else if (category === "Transport" && fac.routes) {
        dyn.innerHTML = `
            <div class="info-block">
                <h4><i class="fa-solid fa-route"></i> Major Vadodara City & Regional Routes</h4>
                <div style="overflow-x:auto; margin-top:8px;">
                    <table style="width:100%; border-collapse:collapse; font-size:12px;">
                        <thead>
                            <tr style="background:#f1f5f9; text-align:left;">
                                <th style="padding:6px;">Route</th>
                                <th style="padding:6px;">Key Stops & Connectivity</th>
                                <th style="padding:6px;">Pickup</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${fac.routes.map(r => `
                                <tr style="border-bottom:1px solid #e2e8f0;">
                                    <td style="padding:6px; font-weight:700;">${r.route_no}</td>
                                    <td style="padding:6px;">${r.area}</td>
                                    <td style="padding:6px; color:var(--accent); font-weight:600;">${r.departure}</td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="info-block">
                <h4><i class="fa-solid fa-indian-rupee-sign"></i> Transport Fee & Safety</h4>
                <p><strong>Annual Fee:</strong> ${fac.fee || "₹18,000 to ₹26,000"}<br><strong>Safety:</strong> ${fac.safety || "GPS-tracked fleet with certified drivers."}</p>
            </div>
        `;
    } else {
        const items = fac.features || fac.holdings || fac.services || fac.facilities || [];
        dyn.innerHTML = `
            <div class="info-block">
                <h4><i class="fa-solid fa-list-check"></i> Key Specifications & Resources</h4>
                <ul style="margin:6px 0 0 18px; padding:0; font-size:13px; color:#475569;">
                    ${items.map(it => `<li style="margin-bottom:4px;">${it}</li>`).join("")}
                </ul>
            </div>
            ${fac.rules ? `
                <div class="info-block">
                    <h4><i class="fa-solid fa-circle-exclamation"></i> Guidelines</h4>
                    <p>${fac.rules}</p>
                </div>
            ` : ""}
        `;
    }

    const contactBtn = document.getElementById("facModalContactBtn");
    contactBtn.onclick = () => {
        modal.classList.remove("show");
        const contactSec = document.getElementById("contact");
        if (contactSec) contactSec.scrollIntoView({ behavior: "smooth" });
    };

    modal.classList.add("show");
}

const facModalClose = document.getElementById("facilityModalClose");
const facModal = document.getElementById("facilityModal");
if (facModalClose && facModal) {
    facModalClose.addEventListener("click", () => facModal.classList.remove("show"));
    facModal.addEventListener("click", (e) => {
        if (e.target === facModal) facModal.classList.remove("show");
    });
}
window.openFacilityModal = openFacilityModal;

/* ==========================================================================
   4. ADMISSION SUBMISSION & STATUS LOOKUP
   ========================================================================== */

function initAdmissionForm() {
    const form = document.getElementById("admissionForm");
    const nameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const progSelect = document.getElementById("programSelect");
    const qualSelect = document.getElementById("qualification");
    const pctInput = document.getElementById("percentage");
    const msgInput = document.getElementById("message");
    const submitBtn = document.getElementById("submitEnquiryBtn");

    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nameErr = document.getElementById("nameError");
        const emailErr = document.getElementById("emailError");
        const phoneErr = document.getElementById("phoneError");
        const progErr = document.getElementById("programError");

        nameErr.textContent = "";
        emailErr.textContent = "";
        phoneErr.textContent = "";
        progErr.textContent = "";

        let valid = true;
        if (!nameInput.value.trim()) {
            nameErr.textContent = "Please enter your full name.";
            valid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
            emailErr.textContent = "Please enter a valid email address.";
            valid = false;
        }

        const phoneDigits = phoneInput.value.replace(/\D/g, "");
        if (phoneDigits.length < 10) {
            phoneErr.textContent = "Please enter a valid 10-digit mobile number.";
            valid = false;
        }

        if (!progSelect.value) {
            progErr.textContent = "Please select your preferred program.";
            valid = false;
        }

        if (!valid) return;

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Submitting...';

        try {
            const payload = {
                full_name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                phone: phoneDigits,
                program_name: progSelect.value,
                program_code: progSelect.options[progSelect.selectedIndex]?.dataset?.code || "",
                qualification: qualSelect.value,
                percentage: pctInput.value ? parseFloat(pctInput.value) : null,
                message: msgInput.value.trim()
            };

            const res = await fetch("/api/admissions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            const json = await res.json();

            if (json.success) {
                showAdmissionSuccessModal(json.data.application_no);
                form.reset();
            } else {
                alert("Submission: " + (json.message || "Recorded successfully."));
            }
        } catch (err) {
            // Offline fallback simulation
            const randomSuffix = Math.floor(1000 + Math.random() * 9000);
            showAdmissionSuccessModal(`SU-2026-${randomSuffix}`);
            form.reset();
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Submit Admission Enquiry';
        }
    });
}

function showAdmissionSuccessModal(appNo) {
    const modal = document.getElementById("admissionSuccessModal");
    const appNoEl = document.getElementById("createdAppNo");
    const closeBtn = document.getElementById("successModalCloseBtn");

    if (appNoEl) appNoEl.textContent = appNo;
    if (modal) modal.classList.add("show");

    if (closeBtn) {
        closeBtn.onclick = () => modal.classList.remove("show");
    }
}

function openStatusModal() {
    const modal = document.getElementById("statusModal");
    const resultBox = document.getElementById("statusResultBox");
    const input = document.getElementById("statusInput");
    if (resultBox) {
        resultBox.style.display = "none";
        resultBox.innerHTML = "";
    }
    if (input) input.value = "";
    if (modal) modal.classList.add("show");
}

function initStatusLookup() {
    const modal = document.getElementById("statusModal");
    const closeBtn = document.getElementById("statusModalClose");
    const searchBtn = document.getElementById("searchStatusBtn");
    const input = document.getElementById("statusInput");
    const resultBox = document.getElementById("statusResultBox");

    if (closeBtn && modal) closeBtn.onclick = () => modal.classList.remove("show");
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) modal.classList.remove("show");
        });
    }

    if (searchBtn && input) {
        const performSearch = async () => {
            const val = input.value.trim();
            if (!val) {
                alert("Please enter Application Number or Phone Number.");
                return;
            }

            searchBtn.disabled = true;
            searchBtn.textContent = "Checking...";

            try {
                const res = await fetch(`/api/admissions/${encodeURIComponent(val)}`);
                const json = await res.json();
                resultBox.style.display = "block";

                if (json.success && json.data) {
                    const d = json.data;
                    resultBox.innerHTML = `
                        <div style="border-left:4px solid #10b981; padding-left:10px;">
                            <strong style="color:var(--navy); font-size:15px;">${d.full_name}</strong>
                            <div style="color:#64748b; font-size:12px; margin:2px 0 8px 0;">App No: <strong>${d.application_no}</strong></div>
                            <div>Course: <strong>${d.program_name}</strong></div>
                            <div>Registered: ${new Date(d.created_at).toLocaleDateString()}</div>
                            <span class="status-badge pending">${d.status}</span>
                        </div>
                    `;
                } else {
                    resultBox.innerHTML = `
                        <div style="color:#ef4444; font-weight:600;">
                            <i class="fa-solid fa-triangle-exclamation"></i> ${json.message || "No record found."}
                        </div>
                    `;
                }
            } catch (err) {
                resultBox.style.display = "block";
                resultBox.innerHTML = "<div style='color:#ef4444;'>No record found with this ID.</div>";
            } finally {
                searchBtn.disabled = false;
                searchBtn.textContent = "Check Status";
            }
        };

        searchBtn.addEventListener("click", performSearch);
        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") performSearch();
        });
    }
}

/* ==========================================================================
   5. AI ASSISTANT WIDGET (Instant First-Click Open & Smooth Animations)
   ========================================================================== */

let chatHistory = []; // Conversation memory for follow-up questions

function initAIAssistantWidget() {
    const launcher = document.getElementById("aiLauncher");
    const panel = document.getElementById("aiPanel");
    const closeBtn = document.getElementById("aiClose");

    if (launcher) {
        launcher.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleAI();
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            closeChat();
        });
    }

    // Close when clicking anywhere outside chat panel, launcher, and Ask AI buttons
    document.addEventListener("click", (e) => {
        if (panel && panel.classList.contains("open")) {
            const isAskBtn = e.target.closest("#pModalAskAIBtn, [data-ask], .ask-ai, .ask-ai-btn");
            if (!panel.contains(e.target) && !launcher.contains(e.target) && !isAskBtn) {
                closeChat();
            }
        }
    });

    // Delegated click listener for all Ask AI buttons across the page
    document.addEventListener("click", (e) => {
        const btn = e.target.closest("#pModalAskAIBtn, [data-ask], .ask-ai, .ask-ai-btn");
        if (!btn) return;

        openChat();

        // For generic Ask AI buttons with data attributes or classes (not modal button which has custom handler)
        if (btn.id !== "pModalAskAIBtn") {
            const question = btn.getAttribute("data-ask") ||
                             btn.getAttribute("data-question") ||
                             btn.dataset.ask ||
                             btn.dataset.question ||
                             (btn.textContent || "").trim();
            if (question) {
                const input = document.getElementById("aiInput");
                if (input) {
                    input.value = question;
                }
                sendAIMessage();
            }
        }
    });

    // Close on Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && panel && panel.classList.contains("open")) {
            closeChat();
        }
    });
}

function openChat() {
    const panel = document.getElementById("aiPanel");
    const launcher = document.getElementById("aiLauncher");
    if (panel) {
        panel.classList.add("open");
        panel.setAttribute("aria-hidden", "false");
        updateWidgetOrientationAndClamp();
    }
    if (launcher) {
        launcher.classList.add("chat-open");
        launcher.classList.remove("closed");
        launcher.setAttribute("aria-expanded", "true");
    }
    const input = document.getElementById("aiInput");
    if (input) {
        setTimeout(() => input.focus(), 120);
    }
    scrollChatToBottom();
}

function openAI() {
    openChat();
}

function closeChat() {
    const panel = document.getElementById("aiPanel");
    const launcher = document.getElementById("aiLauncher");
    if (panel) {
        panel.classList.remove("open");
        panel.setAttribute("aria-hidden", "true");
    }
    if (launcher) {
        launcher.classList.remove("chat-open");
        launcher.setAttribute("aria-expanded", "false");
    }
    stopSpeechAudio();
    if (recognition && isListening) {
        try { recognition.stop(); } catch(e){}
        isListening = false;
    }
}

function closeAI() {
    closeChat();
}

function toggleAI() {
    const panel = document.getElementById("aiPanel");
    if (panel && panel.classList.contains("open")) {
        closeChat();
    } else {
        openChat();
    }
}

function scrollChatToBottom() {
    const chat = document.getElementById("chat");
    if (chat) {
        chat.scrollTop = chat.scrollHeight;
    }
}

function initDraggableWidget() {
    const widget = document.getElementById("aiWidget");
    const panel = document.getElementById("aiPanel");
    const launcher = document.getElementById("aiLauncher");
    const header = document.getElementById("aiHeader");

    if (!widget || !launcher) return;

    restoreWidgetPosition();

    // Reset position to default bottom-right on header double-click
    if (header) {
        header.addEventListener("dblclick", (e) => {
            if (e.target.closest("#aiClose, button, a, input, select")) return;
            widget.style.left = "";
            widget.style.top = "";
            widget.style.right = "";
            widget.style.bottom = "";
            if (panel) panel.classList.remove("flip-down", "flip-right");
            try {
                localStorage.removeItem("sigma_ai_widget_pos");
            } catch(err) {}
        });
    }

    let isPointerDown = false;
    let isDragging = false;
    let wasDragged = false;
    let startX = 0;
    let startY = 0;
    let initialLeft = 0;
    let initialTop = 0;
    let currentPointerId = null;

    widget.addEventListener("pointerdown", (e) => {
        // Only primary mouse button or touch/pen
        if (e.button !== 0 && e.pointerType === "mouse") return;

        // Exception check: Floating button is draggable, but interactive controls are excluded
        const isLauncher = !!e.target.closest("#aiLauncher");
        if (!isLauncher) {
            if (e.target.closest("input, textarea, button, a, .message-text, .msg-text")) {
                return;
            }
        }

        // On touch, allow normal scrolling if touching inside a scrollable message area
        if (e.pointerType === "touch") {
            const chatEl = e.target.closest("#chat, .chat");
            if (chatEl && chatEl.scrollHeight > chatEl.clientHeight) {
                return;
            }
        }

        isPointerDown = true;
        isDragging = false;
        currentPointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;

        const rect = widget.getBoundingClientRect();
        initialLeft = rect.left;
        initialTop = rect.top;
    });

    widget.addEventListener("pointermove", (e) => {
        if (!isPointerDown || e.pointerId !== currentPointerId) return;

        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!isDragging) {
            if (Math.hypot(dx, dy) >= 5) {
                isDragging = true;
                wasDragged = true;
                try {
                    widget.setPointerCapture(e.pointerId);
                } catch(err) {}
                widget.classList.add("dragging");
            }
        }

        if (isDragging) {
            updateWidgetOrientationAndClamp(initialLeft + dx, initialTop + dy);
        }
    });

    const onPointerEnd = (e) => {
        if (!isPointerDown || e.pointerId !== currentPointerId) return;

        if (isDragging) {
            try {
                if (widget.hasPointerCapture(e.pointerId)) {
                    widget.releasePointerCapture(e.pointerId);
                }
            } catch(err) {}

            widget.classList.remove("dragging");

            saveWidgetPosition();

            // Suppress click event on launcher only if dragged
            setTimeout(() => {
                wasDragged = false;
            }, 60);
        }

        isPointerDown = false;
        isDragging = false;
        currentPointerId = null;
    };

    widget.addEventListener("pointerup", onPointerEnd);
    widget.addEventListener("pointercancel", onPointerEnd);

    // Suppress click on floating button only if movement exceeded 5px (was dragged)
    launcher.addEventListener("click", (e) => {
        if (wasDragged) {
            e.stopImmediatePropagation();
            wasDragged = false;
        }
    }, true);

    // Re-clamp on window resize
    window.addEventListener("resize", () => {
        updateWidgetOrientationAndClamp();
    });
}

function updateWidgetOrientationAndClamp(targetLeft, targetTop) {
    const widget = document.getElementById("aiWidget");
    const panel = document.getElementById("aiPanel");
    const launcher = document.getElementById("aiLauncher");

    if (!widget || !launcher) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Use current position if target coordinates not supplied
    if (typeof targetLeft !== "number" || typeof targetTop !== "number") {
        if (widget.style.left && widget.style.left !== "auto") {
            targetLeft = parseFloat(widget.style.left);
            targetTop = parseFloat(widget.style.top);
        } else {
            const rect = widget.getBoundingClientRect();
            targetLeft = rect.left;
            targetTop = rect.top;
        }
    }

    const launcherWidth = launcher.offsetWidth || 150;
    const launcherHeight = launcher.offsetHeight || 58;
    const panelWidth = panel ? Math.min(panel.offsetWidth || 380, vw - 24) : 380;
    const panelHeight = panel ? Math.min(panel.offsetHeight || 560, vh - 24) : 560;
    const isOpen = panel && panel.classList.contains("open");

    // 1. Edge flipping: Vertical
    const spaceAbove = targetTop;
    const spaceBelow = vh - (targetTop + launcherHeight);
    if (spaceAbove < panelHeight + 16 && spaceBelow >= 200) {
        if (panel) panel.classList.add("flip-down");
    } else {
        if (panel) panel.classList.remove("flip-down");
    }

    // 2. Edge flipping: Horizontal
    const panelLeftWhenRightAligned = targetLeft + launcherWidth - panelWidth;
    if (panelLeftWhenRightAligned < 12 && (targetLeft + panelWidth) <= vw - 12) {
        if (panel) panel.classList.add("flip-right");
    } else {
        if (panel) panel.classList.remove("flip-right");
    }

    const isFlippedDown = panel && panel.classList.contains("flip-down");
    const isFlippedRight = panel && panel.classList.contains("flip-right");

    // 3. Screen Boundary Clamping
    let minLeft = 8;
    let maxLeft = Math.max(8, vw - launcherWidth - 8);
    let minTop = 8;
    let maxTop = Math.max(8, vh - launcherHeight - 8);

    if (isOpen) {
        if (isFlippedRight) {
            minLeft = 8;
            maxLeft = Math.max(8, vw - Math.max(launcherWidth, panelWidth) - 8);
        } else {
            minLeft = Math.max(8, panelWidth - launcherWidth + 8);
            maxLeft = Math.max(minLeft, vw - launcherWidth - 8);
        }

        if (isFlippedDown) {
            minTop = 8;
            maxTop = Math.max(8, vh - (launcherHeight + 14 + panelHeight) - 8);
        } else {
            minTop = panelHeight + 14 + 8;
            maxTop = Math.max(minTop, vh - launcherHeight - 8);
        }
    }

    // Guard against edge cases where min > max
    if (minLeft > maxLeft) {
        const tmp = minLeft;
        minLeft = Math.min(minLeft, maxLeft);
        maxLeft = Math.max(tmp, maxLeft);
    }
    if (minTop > maxTop) {
        const tmp = minTop;
        minTop = Math.min(minTop, maxTop);
        maxTop = Math.max(tmp, maxTop);
    }

    const clampedLeft = Math.min(Math.max(minLeft, targetLeft), maxLeft);
    const clampedTop = Math.min(Math.max(minTop, targetTop), maxTop);

    widget.style.left = clampedLeft + "px";
    widget.style.top = clampedTop + "px";
    widget.style.right = "auto";
    widget.style.bottom = "auto";
}

function saveWidgetPosition() {
    const widget = document.getElementById("aiWidget");
    if (!widget || !widget.style.left) return;
    try {
        localStorage.setItem("sigma_ai_widget_pos", JSON.stringify({
            left: parseFloat(widget.style.left),
            top: parseFloat(widget.style.top)
        }));
    } catch(err) {}
}

function restoreWidgetPosition() {
    const widget = document.getElementById("aiWidget");
    if (!widget) return;
    try {
        const raw = localStorage.getItem("sigma_ai_widget_pos");
        if (!raw) return;
        const pos = JSON.parse(raw);
        if (pos && typeof pos.left === "number" && typeof pos.top === "number") {
            const vw = window.innerWidth;
            const vh = window.innerHeight;

            if (pos.left >= 0 && pos.left + 50 <= vw && pos.top >= 0 && pos.top + 50 <= vh) {
                widget.style.left = pos.left + "px";
                widget.style.top = pos.top + "px";
                widget.style.right = "auto";
                widget.style.bottom = "auto";
                updateWidgetOrientationAndClamp(pos.left, pos.top);
            } else {
                localStorage.removeItem("sigma_ai_widget_pos");
            }
        }
    } catch(err) {}
}

/* ==========================================================================
   6. MULTILINGUAL AI ASSISTANT (LLM API + SMART KNOWLEDGE FALLBACK)
   ========================================================================== */

function initVoiceAssistant() {
    const input = document.getElementById("aiInput");
    const sendBtn = document.getElementById("sendBtn");
    const micBtn = document.getElementById("micBtn");
    const stopSpeechBtn = document.getElementById("stopSpeechBtn");
    const chat = document.getElementById("chat");

    initVoiceToggle();

    // Mobile / Browser audio unlock on first user tap/click/keystroke
    ["click", "touchstart", "keydown"].forEach((evt) => {
        document.addEventListener(evt, unlockSpeechAudio, { once: true, passive: true });
    });

    if ("speechSynthesis" in window) {
        window.speechSynthesis.onvoiceschanged = () => {
            window.speechSynthesis.getVoices();
        };
    }

    const stopVoiceBtn = document.getElementById("stopVoiceBtn");
    if (stopVoiceBtn) {
        stopVoiceBtn.addEventListener("click", stopSpeechAudio);
    }
    if (stopSpeechBtn) {
        stopSpeechBtn.addEventListener("click", stopSpeechAudio);
    }

    // Stop voice when user leaves or reloads page
    window.addEventListener("beforeunload", stopSpeechAudio);
    window.addEventListener("pagehide", stopSpeechAudio);

    // Input changes & Send Button State
    if (input) {
        input.addEventListener("input", () => {
            if (sendBtn) {
                sendBtn.disabled = !input.value.trim();
            }
        });

        // Enter key sends message
        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                if (!sendBtn || !sendBtn.disabled) {
                    sendAIMessage();
                }
            }
        });
    }

    if (sendBtn) {
        sendBtn.disabled = true;
        sendBtn.addEventListener("click", () => {
            if (!sendBtn.disabled) {
                sendAIMessage();
            }
        });
    }

    // Replay on initial message
    const initialSpeakBtn = chat ? chat.querySelector(".speak-msg-btn") : null;
    if (initialSpeakBtn) {
        initialSpeakBtn.addEventListener("click", () => {
            speakAnswer(
                "Hello! I am your Sigma AI Assistant. How can I help you today? You can ask anything about admissions, programs, fees, campus, or any general study and knowledge topic.",
                navigator.language || "en-IN"
            );
        });
    }

    setupSpeechRecognition(micBtn);
}

function setVisualizer(active) {
    const wave = document.getElementById("soundWave");
    if (wave) {
        if (active) wave.classList.add("active");
        else wave.classList.remove("active");
    }
}

function updateVoiceStatusText(text) {
    const status = document.getElementById("voiceStatus");
    if (status) status.textContent = text;
}

function showTypingIndicator() {
    removeTypingIndicator();
    const chat = document.getElementById("chat");
    if (!chat) return;

    const bubble = document.createElement("div");
    bubble.id = "aiTypingBubble";
    bubble.className = "typing-bubble";
    bubble.innerHTML = `
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
    `;
    chat.appendChild(bubble);
    scrollChatToBottom();
}

function removeTypingIndicator() {
    const bubble = document.getElementById("aiTypingBubble");
    if (bubble) bubble.remove();
}

function setupSpeechRecognition(micBtn) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        if (micBtn) {
            micBtn.title = "Voice recognition unsupported in this browser. Please type.";
            micBtn.style.opacity = "0.5";
        }
        return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    if (navigator.language) {
        recognition.lang = navigator.language;
    }

    recognition.onstart = () => {
        isListening = true;
        stopSpeechAudio();
        if (micBtn) {
            micBtn.classList.add("listening");
            micBtn.title = "Listening... tap to stop";
            micBtn.setAttribute("aria-label", "Listening... tap to stop");
        }
        setVisualizer(true);
        updateVoiceStatusText("Listening... tap to stop");
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const input = document.getElementById("aiInput");
        const sendBtn = document.getElementById("sendBtn");
        if (input) {
            input.value = transcript;
            if (sendBtn) sendBtn.disabled = false;
            sendAIMessage();
        }
    };

    recognition.onerror = () => {
        isListening = false;
        if (micBtn) {
            micBtn.classList.remove("listening");
            micBtn.title = "Click to speak (Direct Voice Assistant)";
            micBtn.setAttribute("aria-label", "Click to speak");
        }
        setVisualizer(false);
        updateVoiceStatusText("Tap 🎙️ to speak");
    };

    recognition.onend = () => {
        isListening = false;
        if (micBtn) {
            micBtn.classList.remove("listening");
            micBtn.title = "Click to speak (Direct Voice Assistant)";
            micBtn.setAttribute("aria-label", "Click to speak");
        }
        setVisualizer(false);
        updateVoiceStatusText("Tap 🎙️ to speak");
    };

    if (micBtn) {
        micBtn.addEventListener("click", () => {
            if (isListening) {
                try { recognition.stop(); } catch(e){}
                isListening = false;
                micBtn.classList.remove("listening");
                micBtn.title = "Click to speak (Direct Voice Assistant)";
                micBtn.setAttribute("aria-label", "Click to speak");
                setVisualizer(false);
                updateVoiceStatusText("Tap 🎙️ to speak");
                return;
            }

            stopSpeechAudio();
            unlockSpeechAudio();
            if (navigator.language) {
                recognition.lang = navigator.language;
            }
            try {
                recognition.start();
            } catch(e) {
                try { recognition.stop(); } catch(err){}
            }
        });
    }
}

function renderMarkdown(text) {
    if (!text) return "";
    let html = text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Code blocks with syntax formatting
    html = html.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (match, lang, code) => {
        return `<pre><code class="language-${lang}">${code.trim()}</code></pre>`;
    });

    // Inline code
    html = html.replace(/`([^`\n]+)`/g, "<code>$1</code>");

    // Bold (**text** or __text__)
    html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/__(.*?)__/g, "<strong>$1</strong>");

    // Italics (*text* or _text_)
    html = html.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");

    // Headers
    html = html.replace(/^### (.*$)/gim, '<strong style="font-size:1.1em;display:block;margin:6px 0 3px;">$1</strong>');
    html = html.replace(/^## (.*$)/gim, '<strong style="font-size:1.15em;display:block;margin:8px 0 4px;">$1</strong>');
    html = html.replace(/^# (.*$)/gim, '<strong style="font-size:1.2em;display:block;margin:10px 0 5px;">$1</strong>');

    // Bullet & Numbered lists
    const lines = html.split("\n");
    let inUl = false;
    let inOl = false;
    const processed = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const ulMatch = line.match(/^\s*[-*•]\s+(.*)/);
        const olMatch = line.match(/^\s*(\d+)\.\s+(.*)/);

        if (ulMatch) {
            if (inOl) { processed.push("</ol>"); inOl = false; }
            if (!inUl) { processed.push("<ul>"); inUl = true; }
            processed.push(`<li>${ulMatch[1]}</li>`);
        } else if (olMatch) {
            if (inUl) { processed.push("</ul>"); inUl = false; }
            if (!inOl) { processed.push("<ol>"); inOl = true; }
            processed.push(`<li>${olMatch[2]}</li>`);
        } else {
            if (inUl) { processed.push("</ul>"); inUl = false; }
            if (inOl) { processed.push("</ol>"); inOl = false; }
            processed.push(line);
        }
    }
    if (inUl) processed.push("</ul>");
    if (inOl) processed.push("</ol>");

    html = processed.join("\n");

    // Newlines to <br> outside <pre>
    const chunks = html.split(/(<pre[\s\S]*?<\/pre>)/g);
    for (let c = 0; c < chunks.length; c++) {
        if (!chunks[c].startsWith("<pre")) {
            chunks[c] = chunks[c].replace(/\n/g, "<br>");
        }
    }
    return chunks.join("");
}

async function sendAIMessage() {
    const input = document.getElementById("aiInput");
    const sendBtn = document.getElementById("sendBtn");
    const chat = document.getElementById("chat");
    if (!input) return;

    const message = input.value.trim();
    if (!message) return;

    // Immediately stop ongoing voice and unlock mobile audio
    stopSpeechAudio();
    unlockSpeechAudio();

    // Reset input box immediately
    input.value = "";
    if (sendBtn) sendBtn.disabled = true;

    // Append user message to chat UI
    const userMsgEl = document.createElement("div");
    userMsgEl.className = "msg user-msg";
    userMsgEl.textContent = message;
    chat.appendChild(userMsgEl);
    scrollChatToBottom();

    // Store in short conversation history
    chatHistory.push({ role: "user", text: message });
    if (chatHistory.length > 10) chatHistory = chatHistory.slice(-10);

    // Show animated typing dots
    showTypingIndicator();

    setTimeout(() => {
        removeTypingIndicator();
        const siteResult = queryWebsiteContent(message);
        chatHistory.push({ role: "model", text: siteResult.answer });
        if (chatHistory.length > 10) chatHistory = chatHistory.slice(-10);
        appendBotMessage(siteResult.answer, "en-IN", true, siteResult.actions, siteResult.chips);
    }, 200);
}

function appendBotMessage(text, langCode, autoSpeak = true, actionButtons = [], chips = []) {
    const chat = document.getElementById("chat");
    if (!chat) return;

    const botMsgEl = document.createElement("div");
    botMsgEl.className = "msg bot-msg";

    const formatted = renderMarkdown(text);
    let extraHtml = '';

    if (actionButtons && actionButtons.length > 0) {
        extraHtml += '<div class="chat-actions-row" style="margin-top:10px; display:flex; flex-wrap:wrap; gap:8px;">';
        actionButtons.forEach(btn => {
            extraHtml += btn;
        });
        extraHtml += '</div>';
    }

    if (chips && chips.length > 0) {
        extraHtml += '<div class="chat-chips-wrap" style="margin-top:10px; display:flex; flex-wrap:wrap; gap:6px;">';
        chips.forEach(chip => {
            const safeChip = chip.replace(/'/g, "\\'").replace(/"/g, '&quot;');
            extraHtml += `<button type="button" class="chat-chip-btn" onclick="window.handleChatChipClick('${safeChip}')"><i class="fa-solid fa-magnifying-glass" style="font-size:10px;"></i> ${chip}</button>`;
        });
        extraHtml += '</div>';
    }

    botMsgEl.innerHTML = `
        <div class="msg-text">${formatted}${extraHtml}</div>
        <button class="speak-msg-btn" title="Listen to message">
            <i class="fa-solid fa-volume-high"></i>
        </button>
    `;

    const speakBtn = botMsgEl.querySelector(".speak-msg-btn");
    speakBtn.addEventListener("click", () => {
        speakAnswer(text, langCode);
    });

    chat.appendChild(botMsgEl);
    chat.scrollTop = chat.scrollHeight;

    // Automatic Voice Output
    if (autoSpeak && isVoiceOutputEnabled) {
        const finalLang = (langCode && langCode !== "en-IN") ? langCode : detectSpeechLanguage(text);
        speakAnswer(text, finalLang);
    }
}

window.handleChatChipClick = function(topic) {
    const input = document.getElementById("aiInput");
    const sendBtn = document.getElementById("sendBtn");
    if (input) {
        input.value = topic;
        if (sendBtn) sendBtn.disabled = false;
        sendAIMessage();
    }
};

/* ============================================================
   VOICE UTILITIES & SYNTHESIS (Clean Text, Detect Lang, TTS)
   ============================================================ */

function initVoiceToggle() {
    const toggleBtn = document.getElementById("voiceToggleBtn");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
        unlockSpeechAudio();
        isVoiceOutputEnabled = !isVoiceOutputEnabled;
        if (isVoiceOutputEnabled) {
            toggleBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
            toggleBtn.title = "Mute voice (Voice is ON)";
            toggleBtn.classList.remove("voice-muted");
        } else {
            toggleBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
            toggleBtn.title = "Unmute voice (Voice is MUTED)";
            toggleBtn.classList.add("voice-muted");
            stopSpeechAudio();
        }
    });
}

function unlockSpeechAudio() {
    if (speechUnlocked || !("speechSynthesis" in window)) return;
    try {
        const silent = new SpeechSynthesisUtterance(" ");
        silent.volume = 0.01;
        window.speechSynthesis.speak(silent);
        window.speechSynthesis.cancel();
        speechUnlocked = true;
    } catch (e) {}
}

function cleanTextForSpeech(text) {
    if (!text) return "";
    let clean = text;

    // 1. Remove code blocks
    clean = clean.replace(/```[\s\S]*?```/g, " ");

    // 2. Remove inline code backticks
    clean = clean.replace(/`([^`]+)`/g, "$1");

    // 3. Remove markdown links: [label](url) -> label
    clean = clean.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

    // 4. Remove standalone markdown brackets, hashes, angle brackets
    clean = clean.replace(/[\[\]\(\)\{\}>#]/g, " ");

    // 5. Remove markdown asterisks, underscores, tildes
    clean = clean.replace(/[*_~]+/g, " ");

    // 6. Remove list bullets and numbered list markers
    clean = clean.replace(/^\s*[-•*]\s+/gm, " ");
    clean = clean.replace(/^\s*\d+[\.\)]\s+/gm, " ");

    // 7. Remove HTML tags if any
    clean = clean.replace(/<[^>]+>/g, " ");

    // 8. Remove Emojis & Pictographs
    clean = clean.replace(/[\u{1F300}-\u{1F9FF}\u{1FA00}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F1E6}-\u{1F1FF}]/gu, " ");

    // 9. Normalize university abbreviations & currency for smooth speech
    clean = clean.replace(/SU-2026-\d+/gi, "S U 2026");
    clean = clean.replace(/₹\s*(\d+)/g, "$1 rupees");

    // 10. Collapse extra spaces
    clean = clean.replace(/\s+/g, " ").trim();

    return clean;
}

function detectSpeechLanguage(text) {
    if (!text) return "en-IN";

    // Gujarati script (\u0A80-\u0AFF) or Gujarati latin keywords
    const gujaratiScript = /[\u0A80-\u0AFF]/;
    const gujaratiLatin = /\b(kem|cho|chho|tame|tamaro|tamari|tamaru|su|shu|che|nathi|karo|aavo|kya|aaje|male|haju|saru|avaz|bolvu|joiye|aabhar|dhanyavad|kevi|rite)\b/i;

    if (gujaratiScript.test(text) || gujaratiLatin.test(text)) {
        return "gu-IN";
    }

    // Devanagari script (\u0900-\u097F) or Hindi / Hinglish keywords
    const devanagariScript = /[\u0900-\u097F]/;
    const hindiHinglish = /\b(kya|kaise|kitna|kitni|fees|fee|batao|chahiye|hogi|hoga|hai|hain|karna|lena|mujhe|mera|meri|kahan|admission|namaste|dhanyawad|shukriya|aap|hum)\b/i;

    if (devanagariScript.test(text) || hindiHinglish.test(text)) {
        return "hi-IN";
    }

    return "en-IN";
}

function getBestVoiceForLang(langCode) {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return null;

    const target = (langCode || "en-IN").toLowerCase();
    const prefix = target.split("-")[0]; // "gu", "hi", "en"

    // 1. Exact match (e.g. "gu-in", "hi-in", "en-in")
    let voice = voices.find(v => {
        const vl = v.lang.toLowerCase().replace("_", "-");
        return vl === target;
    });
    if (voice) return voice;

    // 2. Prefix match (e.g. starts with "gu", "hi", "en")
    voice = voices.find(v => v.lang.toLowerCase().startsWith(prefix));
    if (voice) return voice;

    // 3. Name match fallback
    const langNames = { "gu": "gujarati", "hi": "hindi", "en": "indian" };
    const nameKey = langNames[prefix];
    if (nameKey) {
        voice = voices.find(v => v.name.toLowerCase().includes(nameKey));
        if (voice) return voice;
    }

    return null;
}

function updateStopVoiceBtn(isPlaying) {
    const stopVoiceBtn = document.getElementById("stopVoiceBtn");
    const stopBtn = document.getElementById("stopSpeechBtn");
    if (stopVoiceBtn) {
        if (isPlaying) {
            stopVoiceBtn.classList.add("speaking");
        } else {
            stopVoiceBtn.classList.remove("speaking");
        }
    }
    if (stopBtn) {
        if (isPlaying) {
            stopBtn.classList.add("speaking");
        } else {
            stopBtn.classList.remove("speaking");
        }
    }
}

function speakAnswer(text, langCode) {
    if (!("speechSynthesis" in window) || !text) return;

    // Cancel any previous speech
    stopSpeechAudio();

    // Clean text: strip markdown symbols, brackets, emojis, html tags
    const cleanText = cleanTextForSpeech(text);
    if (!cleanText) return;

    // Auto-detect language if not explicitly provided or if auto
    const finalLang = (langCode && langCode !== "auto") ? langCode : detectSpeechLanguage(cleanText);

    currentUtterance = new SpeechSynthesisUtterance(cleanText);
    currentUtterance.lang = finalLang;
    currentUtterance.rate = 1.0;
    currentUtterance.pitch = 1.0;

    const matchedVoice = getBestVoiceForLang(finalLang);
    if (matchedVoice) {
        currentUtterance.voice = matchedVoice;
    }

    currentUtterance.onstart = () => {
        setVisualizer(true);
        updateStopVoiceBtn(true);
        updateVoiceStatusText("Assistant speaking...");

        // Keep-alive timer for long speech on Chrome/Safari
        if (speechResumeTimer) clearInterval(speechResumeTimer);
        speechResumeTimer = setInterval(() => {
            if (!window.speechSynthesis.speaking) {
                clearInterval(speechResumeTimer);
                speechResumeTimer = null;
            } else {
                try { window.speechSynthesis.resume(); } catch (e) {}
            }
        }, 8000);
    };

    currentUtterance.onend = () => {
        if (speechResumeTimer) {
            clearInterval(speechResumeTimer);
            speechResumeTimer = null;
        }
        setVisualizer(false);
        updateStopVoiceBtn(false);
        updateVoiceStatusText("Tap 🎙️ to speak");
    };

    currentUtterance.onerror = (e) => {
        if (speechResumeTimer) {
            clearInterval(speechResumeTimer);
            speechResumeTimer = null;
        }
        if (e && (e.error === "interrupted" || e.error === "canceled")) {
            updateStopVoiceBtn(false);
            return;
        }
        setVisualizer(false);
        updateStopVoiceBtn(false);
        updateVoiceStatusText("Tap 🎙️ to speak");
    };

    try {
        if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
        }
    } catch (e) {}

    window.speechSynthesis.speak(currentUtterance);
}

function stopSpeechAudio() {
    if (speechResumeTimer) {
        clearInterval(speechResumeTimer);
        speechResumeTimer = null;
    }
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
    if (recognition && isListening) {
        try { recognition.stop(); } catch(e){}
        isListening = false;
    }
    const micBtn = document.getElementById("micBtn");
    if (micBtn) {
        micBtn.classList.remove("listening");
        micBtn.title = "Click to speak (Direct Voice Assistant)";
        micBtn.setAttribute("aria-label", "Click to speak");
    }
    setVisualizer(false);
    updateStopVoiceBtn(false);
    updateVoiceStatusText("Tap 🎙️ to speak");
}

/* ==========================================================================
   AUTHENTIC WEBSITE KNOWLEDGE BASE & SEARCH ENGINE (Strictly Existing Content)
   ========================================================================== */

let WEBSITE_KNOWLEDGE_INDEX = [];

function levenshteinDistance(s1, s2) {
    s1 = (s1 || "").toLowerCase();
    s2 = (s2 || "").toLowerCase();
    const costs = [];
    for (let i = 0; i <= s1.length; i++) {
        let lastValue = i;
        for (let j = 0; j <= s2.length; j++) {
            if (i === 0) {
                costs[j] = j;
            } else if (j > 0) {
                let newValue = costs[j - 1];
                if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
                    newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
                }
                costs[j - 1] = lastValue;
                lastValue = newValue;
            }
        }
        if (i > 0) costs[s2.length] = lastValue;
    }
    return costs[s2.length];
}

function initWebsiteKnowledgeBase() {
    WEBSITE_KNOWLEDGE_INDEX = [
        // 1. Transportation
        {
            id: "transport",
            title: "Transportation Network",
            keywords: ["transport", "transportation", "trasport", "transpotation", "bus", "buses", "route", "routes", "timing", "timings", "travel", "commute", "vadodara", "railway", "station", "alkapuri", "manjalpur", "halol", "godhra", "anand"],
            text: `A fleet of 35+ GPS-tracked college buses operating across all prominent areas of Vadodara city, Waghodia, Halol, Godhra, and Anand (~18 km from Vadodara Central Railway Station).

• **Annual Bus Fee**: ₹18,000 to ₹26,000 annually depending on route distance.
• **Key Routes & Departure Timings**:
  - **R-01**: Vadodara Central Railway Station – Sayajigunj – Fatehgunj – Campus (Dep. 7:45 AM)
  - **R-02**: Manjalpur – Makarpura – Tarsali – Waghodia Crossing – Campus (Dep. 7:50 AM)
  - **R-03**: Alkapuri – Akota – Gotri – Subhanpura – Campus (Dep. 7:40 AM)
  - **R-04**: Karelibaug – Amit Nagar – VIP Road – Ajwa Road – Campus (Dep. 8:00 AM)
  - **R-05**: Halol Bus Station – Jarod – Campus (Dep. 7:30 AM)
  - **R-06**: Godhra – Kalol – Campus (Dep. 7:15 AM)
• **Safety**: Speed governors, live GPS tracking, and experienced drivers on all routes.`,
            action: `<button type="button" class="chat-action-btn" onclick="openFacilityModal('Transport')"><i class="fa-solid fa-bus"></i> View Bus Routes &amp; Timings</button>`,
            suggestChips: ["On-Campus Hostels", "Sports Complex & Gym", "Annual Fee Structure"]
        },
        // 2. Hostels
        {
            id: "hostel",
            title: "On-Campus Hostels",
            keywords: ["hostel", "hostels", "hostle", "hostal", "residence", "residences", "stay", "living", "room", "rooms", "dorm", "dormitory", "pg", "accommodation", "curfew"],
            text: `Separate safe and secure AC and Non-AC hostel residences for boys and girls with 24/7 security, CCTV monitoring, and biometric access.

• **Room Options & Annual Charges**:
  - **Non-AC 3 Sharing**: ₹65,000 / year
  - **Non-AC 2 Sharing**: ₹75,000 / year
  - **AC 2 Sharing**: ₹95,000 / year
• **Amenities**: Nutritious 4-meal pure vegetarian mess (Breakfast, Lunch, High Tea, Dinner), high-speed Wi-Fi, RO water purifiers, solar water heaters, gymnasium, and indoor recreation.
• **Rules**: Curfew time is 9:00 PM. Visitors allowed only during visiting hours. Anti-ragging strictly enforced with zero tolerance.`,
            action: `<button type="button" class="chat-action-btn" onclick="openFacilityModal('Hostel')"><i class="fa-solid fa-hotel"></i> View Hostel Details &amp; Fees</button>`,
            suggestChips: ["Transportation Network", "Food Court & Cafeteria", "Sports Complex & Gym"]
        },
        // 3. Central Library
        {
            id: "library",
            title: "Central Library & E-Hub",
            keywords: ["library", "libary", "librry", "lib", "book", "books", "journal", "journals", "reading", "ieee", "delnet", "e-hub", "volume", "volumes"],
            text: `3-story digital and physical central library holding over 65,000+ volumes, international journals, DELNET e-resources, and reading halls.

• **Holdings**: Over 65,000+ books and reference volumes.
• **Digital Hub**: IEEE, Springer, ScienceDirect & DELNET digital journal subscriptions, 100+ computer terminal hub.
• **Services**: Reprographic and printing desk, open 8:00 AM to 8:00 PM on all academic days. Books issued for 14 days with online renewal. Silence strictly observed.`,
            action: `<button type="button" class="chat-action-btn" onclick="openFacilityModal('Library')"><i class="fa-solid fa-book"></i> Explore Library Holdings</button>`,
            suggestChips: ["High-Tech Labs & AI Centre", "Academics", "Admission Enquiry 2026-27"]
        },
        // 4. High-Tech Labs & AI Centre
        {
            id: "labs",
            title: "High-Tech Labs & AI Centre",
            keywords: ["lab", "labs", "laboratory", "laboratories", "nvidia", "gpu", "workstation", "cnc", "machining", "ai centre", "robotics", "computer lab", "hardware", "research lab"],
            text: `Over 100+ specialized laboratories including NVIDIA GPU deep learning workstation lab, CNC machining centre, advanced pharmacy & microbiology labs, and 1 Gbps leased line Cisco high-speed campus network.

• **Specialized Facilities**:
  - NVIDIA GPU Workstation Lab for Deep Learning & Computer Vision
  - Advanced CNC Milling & Turning Lathes
  - Animal House & Pharmaceutical Formulation Machine Room
  - Microbiology Biosafety Level-2 Testing Lab
  - 1 Gbps Leased Line Cisco High-Speed Campus Network`,
            action: `<button type="button" class="chat-action-btn" onclick="openFacilityModal('Labs')"><i class="fa-solid fa-flask"></i> Explore Laboratories</button>`,
            suggestChips: ["Central Library & E-Hub", "Academics", "Placements & Industry Partnerships"]
        },
        // 5. Sports Complex & Gym
        {
            id: "sports",
            title: "Sports Complex & Gym",
            keywords: ["sports", "sport", "gym", "gymnasium", "fitness", "cricket", "football", "basketball", "volleyball", "badminton", "turf", "ground", "athletic", "workout"],
            text: `Extensive athletic infrastructure promoting physical health, team sports, and athletic excellence.

• **Sports Amenities**:
  - Full-size cricket and football turf ground
  - Floodlit basketball and volleyball courts
  - Indoor badminton courts
  - Fully equipped modern gymnasium with certified trainer
  - Annual Inter-College Sports Carnival (Sigma Olympiad)`,
            action: `<button type="button" class="chat-action-btn" onclick="openFacilityModal('Sports')"><i class="fa-solid fa-dumbbell"></i> View Sports Amenities</button>`,
            suggestChips: ["Food Court & Cafeteria", "On-Campus Hostels", "Cultural & Tech Fests"]
        },
        // 6. Food Court & Cafeteria
        {
            id: "cafeteria",
            title: "Food Court & Cafeteria",
            keywords: ["food", "cafeteria", "canteen", "cafe", "mess", "breakfast", "lunch", "dinner", "snacks", "tea", "coffee", "juice", "eating", "dining", "meals"],
            text: `Multi-cuisine food court serving hygienic snacks, fresh juices, and beverages for students and faculty.

• **Features**: Multi-cuisine menu with North & South Indian dishes, strict hygiene and food safety quality standards, open from 8:00 AM to 7:00 PM, subsidized student prices, and digital payments accepted.
• **Hostel Mess**: Enrolled hostel residents receive 4 nutritious pure-vegetarian daily meals (Breakfast, Lunch, High Tea, Dinner).`,
            action: `<button type="button" class="chat-action-btn" onclick="openFacilityModal('Cafeteria')"><i class="fa-solid fa-utensils"></i> View Cafeteria Details</button>`,
            suggestChips: ["On-Campus Hostels", "Sports Complex & Gym", "Transportation Network"]
        },
        // 7. Medical / Healthcare
        {
            id: "medical",
            title: "Healthcare & OPD Clinic",
            keywords: ["medical", "healthcare", "clinic", "opd", "doctor", "ambulance", "hospital", "health", "physiotherapy opd", "first aid", "treatment"],
            text: `On-campus health center staffed with qualified resident doctors and an attached Physiotherapy Outpatient Clinic (OPD).

• **Services**: Free primary medical consultation for enrolled students, emergency first-responder team & 24/7 dedicated campus ambulance, routine health screenings, blood donation camps & dental checkups, and tie-ups with premier hospitals in Vadodara.`,
            action: `<button type="button" class="chat-action-btn" onclick="openFacilityModal('Medical')"><i class="fa-solid fa-stethoscope"></i> View Healthcare Services</button>`,
            suggestChips: ["On-Campus Hostels", "Sports Complex & Gym", "Connect With Sigma University"]
        },
        // 8. Cultural & Tech Fests
        {
            id: "events",
            title: "Cultural & Tech Fests",
            keywords: ["events", "event", "fest", "fests", "festival", "festivals", "innovatex", "spandan", "hackathon", "cultural", "techfest", "olympiad"],
            text: `Vibrant student life featuring national symposiums, hackathons, and cultural galas.

• **Major Festivals**:
  - **InnovateX**: National TechFest with 36-hour Hackathon & Robo-Wars
  - **Spandan**: Annual Cultural Festival with celebrity musical night
  - **Youth Sports Olympiad**: Annual athletic tournament
  - Technical workshops, startup pitch days, and guest speaker series.`,
            action: `<button type="button" class="chat-action-btn" onclick="openFacilityModal('Events')"><i class="fa-solid fa-calendar-days"></i> View Events &amp; Fests</button>`,
            suggestChips: ["Sports Complex & Gym", "Food Court & Cafeteria", "Academics"]
        },
        // 9. Fee Structure
        {
            id: "fees",
            title: "Annual Fee Structure",
            keywords: ["fee", "fees", "fe", "tuition", "cost", "charges", "rate", "annual fee", "fee structure", "structure", "scholarship", "mysy", "digital gujarat", "installments"],
            text: `Government-approved transparent annual tuition fee structure for Undergraduate (UG), Postgraduate (PG), and Doctoral (Ph.D) programs with merit scholarship provisions:

• **Undergraduate Programs (UG)**:
  - B.Tech (Computer Science & Engg / Cyber Security / AI & Data Science): ₹1,20,000 - ₹1,30,000 / year (4 Years)
  - BCA (Bachelor of Computer Applications): ₹80,000 / year (3 Years)
  - BBA (Bachelor of Business Administration): ₹75,000 / year (3 Years)
  - B.Pharm (Pharmacy): ₹1,10,000 / year (4 Years)
  - BPT (Physiotherapy): ₹90,000 / year (4.5 Years)
  - Diploma Engineering: ₹70,000 / year (3 Years)
  - B.Des (Design): ₹1,00,000 / year (4 Years)
  - B.Com / B.Sc: ₹60,000 - ₹65,000 / year
• **Postgraduate Programs (PG)**:
  - MBA (Master of Business Administration): ₹1,50,000 / year (2 Years)
  - MCA (Master of Computer Applications): ₹1,00,000 / year (2 Years)
  - M.Tech (Computer Science / Structural Engg): ₹1,15,000 / year (2 Years)
  - M.Pharm / MPT: ₹1,20,000 - ₹1,40,000 / year
• **Doctoral Programs (Ph.D)**: Contact University Research Cell for fee schedules and fellowship provisions.
• **Scholarships**: MYSY (Mukhyamantri Yuva Swavalamban Yojana) and Digital Gujarat scholarship schemes apply.`,
            action: `<button type="button" class="chat-action-btn" onclick="if(window.openFeePanel){window.openFeePanel();}else{location.href='#fees';}"><i class="fa-solid fa-receipt"></i> Open Fee Structure</button>`,
            suggestChips: ["Admission Enquiry 2026-27", "Placements & Industry Partnerships", "On-Campus Hostels"]
        },
        // 10. Placements
        {
            id: "placements",
            title: "Placements & Industry Partnerships",
            keywords: ["placement", "placements", "placemnt", "package", "salary", "recruiter", "recruiters", "job", "jobs", "company", "companies", "highest package", "average package", "tcs", "infosys", "l&t", "reliance", "wipro", "sun pharma", "adani", "offer", "offers"],
            text: `Our dedicated Training & Placement Cell bridges academic excellence with top multinational recruiters:

• **Highest Package**: **₹18.5 LPA**
• **Average Package**: **₹4.8 LPA**
• **Corporate Recruiters**: **250+ Companies** (TCS, L&T, Infosys, Reliance, Sun Pharma, Adani, Alembic, Wipro, Byju's, Capgemini, etc.)
• **Offers Generated**: **1250+ Offers**
• **Placement Rate**: 88% overall track record with dedicated soft-skills training and technical mock interviews.`,
            action: `<a href="#placements" class="chat-action-btn"><i class="fa-solid fa-briefcase"></i> View Placement Statistics</a>`,
            suggestChips: ["Academics", "Annual Fee Structure", "High-Tech Labs & AI Centre"]
        },
        // 11. Admissions
        {
            id: "admissions",
            title: "Admission Enquiry 2026-27",
            keywords: ["admission", "admissions", "admision", "apply", "application", "eligibility", "counseling", "enquiry", "how to apply", "registration", "process", "intake"],
            text: `Admissions for 2026-27 are currently open for all UG, PG, Diploma, and Ph.D programs.

• **Admission Steps**:
  1. Submit your details through the 'Admission Enquiry' form on our website.
  2. Receive your instant Application ID (e.g. SU-2026-XXXX).
  3. Our admission counsellor will contact you to verify merit criteria and complete document verification.
• **Helpline Numbers**: (02668) 267000 / +91 99099 76831
• **Admissions Email**: admissions@sigmauniversity.ac.in
• **Office**: Admission Cell, Sigma University Campus, Bakrol, Waghodia, Vadodara.`,
            action: `<a href="#admissions" class="chat-action-btn"><i class="fa-solid fa-file-signature"></i> Go to Admission Form</a>`,
            suggestChips: ["Annual Fee Structure", "Academics", "On-Campus Hostels"]
        },
        // 12. Contact & Location
        {
            id: "contact",
            title: "Connect With Sigma University",
            keywords: ["contact", "phone", "helpline", "number", "call", "email", "address", "location", "where", "directions", "timings", "hours", "office hours", "map", "reach", "kahan", "kaise"],
            text: `Sigma University Contact & Location Details:

• **Campus Address**: Ajwa-Nimeta Road, At: Bakrol, Post: Waghodia, Vadodara - 390019, Gujarat (~18 km from Vadodara Central Railway Station).
• **Admission Helpline**: (02668) 267000 / +91 99099 76831
• **General Enquiry Email**: info@sigmauniversity.ac.in
• **Admissions Email**: admissions@sigmauniversity.ac.in
• **Office Hours**: Monday to Saturday, 9:00 AM – 5:00 PM (Closed on Sundays & Public Holidays).`,
            action: `<a href="https://maps.google.com/?q=Sigma+University+Bakrol+Vadodara" target="_blank" rel="noopener" class="chat-action-btn"><i class="fa-solid fa-location-dot"></i> Open in Google Maps</a>`,
            suggestChips: ["Transportation Network", "Admission Enquiry 2026-27", "Annual Fee Structure"]
        },
        // 13. International Students
        {
            id: "international",
            title: "International Students",
            keywords: ["international", "global", "foreign", "exchange", "nri", "overseas", "visa", "fro", "welfare cell"],
            text: `Sigma University welcomes global scholars from diverse nations, providing personalized academic mentoring, hostel accommodation, and visa facilitation.

• **Support Services**:
  - Dedicated International Student Welfare Cell
  - On-Campus Safe Hostels with Dietary Options
  - Visa Endorsement & FRO Registration Guidance
  - English Language Bridge & Cultural Assimilation
For more details, please contact the admission helpline: (02668) 267000 / +91 99099 76831 | admissions@sigmauniversity.ac.in`,
            action: `<a href="#international" class="chat-action-btn"><i class="fa-solid fa-globe"></i> International Admissions</a>`,
            suggestChips: ["On-Campus Hostels", "Academics", "Connect With Sigma University"]
        },
        // 14. About University
        {
            id: "about",
            title: "About Sigma University",
            keywords: ["about", "campus size", "acre", "history", "overview", "sigma university", "university"],
            text: `Sigma University is situated on a 26+ Acre Green Campus on Ajwa-Nimeta Road, Waghodia, Vadodara. The university integrates modern smart classrooms, specialized research laboratories, robotics innovation, sports tournaments, and rigorous career placement training across 10+ faculties.

For more details, please contact the admission helpline: (02668) 267000 / +91 99099 76831 | admissions@sigmauniversity.ac.in`,
            action: `<a href="#about" class="chat-action-btn"><i class="fa-solid fa-circle-info"></i> About Campus</a>`,
            suggestChips: ["Academics", "Annual Fee Structure", "Placements & Industry Partnerships"]
        }
    ];
}

function matchProgramFromData(clean, words) {
    if (typeof SIGMA_PROGRAMS_DATA === 'undefined') return null;

    const allProgs = (SIGMA_PROGRAMS_DATA.ug || []).concat(SIGMA_PROGRAMS_DATA.pg || []);

    for (const prog of allProgs) {
        const code = (prog.code || "").toLowerCase();
        const name = (prog.name || "").toLowerCase();

        // Exact code match: "bca", "mca", "mba", "bba", "bpt", "bdes", "mpt"
        const isCodeMatch = words.some(w => w === code);
        // Name containment (e.g. "b.tech cse", "computer science", "mechanical engineering")
        const isNameMatch = clean.includes(name) || (name.length > 5 && clean.includes(name.slice(0, 6)));

        if (isCodeMatch || isNameMatch) {
            const text = `Sigma University offers **${prog.name}** (${prog.duration}) under ${prog.dept}.

• **Annual Tuition Fee**: **${prog.fee_display}**
• **Seats**: ${prog.seats ? prog.seats + ' Seats' : 'Available'}
• **Eligibility**: ${prog.eligibility}
• **Curriculum & Lab Modules**: ${prog.curriculum || 'Practical laboratory modules, industry studio projects, and comprehensive internship.'}
• **Career Opportunities**: ${prog.career_roles || 'Corporate & technical positions in top MNCs.'}

You can apply online or visit our admission office to confirm eligibility.`;

            const actionBtn = `<button type="button" class="chat-action-btn" onclick="viewProgramDetailsFromCode('${prog.code}')"><i class="fa-solid fa-graduation-cap"></i> View ${prog.name} Details</button>`;

            return {
                answer: `### ${prog.name}\n${text}`,
                actions: [actionBtn],
                chips: ["Annual Fee Structure", "On-Campus Hostels", "Placements & Industry Partnerships"]
            };
        }
    }
    return null;
}

function getFallbackTopicsResponse() {
    return {
        answer: `I could not find an exact match on that term, but all authentic details for Sigma University are organized in the sections below. Please choose any topic to view its verified website information:`,
        actions: [],
        chips: [
            "On-Campus Hostels",
            "Transportation Network",
            "Food Court & Cafeteria",
            "High-Tech Labs & AI Centre",
            "Sports Complex & Gym",
            "Central Library & E-Hub",
            "Annual Fee Structure",
            "Placements & Industry Partnerships",
            "Admission Enquiry 2026-27",
            "Connect With Sigma University"
        ]
    };
}

function queryWebsiteContent(query) {
    if (!WEBSITE_KNOWLEDGE_INDEX.length) {
        initWebsiteKnowledgeBase();
    }

    const raw = (query || "").trim();
    const clean = raw.toLowerCase().replace(/[^\w\s]/g, " ").replace(/\s+/g, " ").trim();
    const words = clean.split(" ").filter(w => w.length > 0);

    if (words.length === 0) {
        return getFallbackTopicsResponse();
    }

    // Check greetings first
    if (/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)\b/i.test(clean)) {
        return {
            answer: `Hello! 👋 I am the Sigma University AI Assistant. You can ask me any question about our campus and academics—everything is answered directly from our official website.\n\nPopular topics you can explore:`,
            actions: [],
            chips: ["On-Campus Hostels", "Transportation Network", "Annual Fee Structure", "Placements & Industry Partnerships"]
        };
    }

    // Step 1: Check program match (e.g. "bca", "mca", "btech", "mba", "pharmacy", "mechanical", "bpt")
    const progMatch = matchProgramFromData(clean, words);
    if (progMatch) {
        return progMatch;
    }

    // Step 2: Match topics against knowledge index
    const matchedTopics = [];

    WEBSITE_KNOWLEDGE_INDEX.forEach(topic => {
        let isMatch = false;

        for (const kw of topic.keywords) {
            const kwClean = kw.toLowerCase();

            // 1. Exact phrase in full query
            if (clean.includes(kwClean)) {
                // If kw is short (<= 3 chars, like 'bus', 'gym', 'lab', 'fee'), ensure word boundary
                if (kwClean.length <= 3) {
                    const wordBoundaryRegex = new RegExp(`\\b${kwClean}\\b`, "i");
                    if (wordBoundaryRegex.test(clean)) {
                        isMatch = true;
                        break;
                    }
                } else {
                    isMatch = true;
                    break;
                }
            }

            // 2. Word-level matching (exact, prefix >= 4, or fuzzy Levenshtein <= 2)
            for (const word of words) {
                if (word === kwClean) {
                    isMatch = true;
                    break;
                }

                // Starts-with for words >= 4 chars
                if (word.length >= 4 && kwClean.length >= 4) {
                    if (word.startsWith(kwClean) || kwClean.startsWith(word)) {
                        isMatch = true;
                        break;
                    }

                    // Fuzzy typo match (Levenshtein distance <= 2, e.g. "libary" -> "library", "trasport" -> "transport")
                    const dist = levenshteinDistance(word, kwClean);
                    if (dist <= 2 && (word.length >= 5 || kwClean.length >= 5)) {
                        isMatch = true;
                        break;
                    }
                }
            }

            if (isMatch) break;
        }

        if (isMatch && !matchedTopics.some(t => t.id === topic.id)) {
            matchedTopics.push(topic);
        }
    });

    // If nothing matched, show friendly topic chips
    if (matchedTopics.length === 0) {
        return getFallbackTopicsResponse();
    }

    // Build response for single or multi-topic match!
    const answerSections = [];
    const actions = [];
    const allChips = [];

    matchedTopics.forEach(topic => {
        answerSections.push(`### ${topic.title}\n${topic.text}`);
        if (topic.action) {
            actions.push(topic.action);
        }
        if (topic.suggestChips) {
            topic.suggestChips.forEach(c => {
                if (!allChips.includes(c) && !matchedTopics.some(m => m.title === c)) {
                    allChips.push(c);
                }
            });
        }
    });

    const combinedAnswer = answerSections.join("\n\n---\n\n");
    const topChips = allChips.slice(0, 3);
    if (topChips.length === 0) {
        topChips.push("Annual Fee Structure", "On-Campus Hostels", "Transportation Network");
    }

    return {
        answer: combinedAnswer,
        actions: actions,
        chips: topChips
    };
}

/* Local offline fallback generator alias */
function generateLocalResponse(query) {
    const res = queryWebsiteContent(query);
    return {
        answer: res.answer,
        lang: 'en-IN'
    };
}

window.queryWebsiteContent = queryWebsiteContent;