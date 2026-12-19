// Express Backend Server for Sigma University Web Platform
// Integrated Gemini LLM AI Engine with Full Multilingual Fallback
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const https = require('https');

// Load environment variables from .env if present
try {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split(/\r?\n/).forEach(line => {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx > 0) {
          const key = trimmed.slice(0, eqIdx).trim();
          const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
          if (!process.env[key]) {
            process.env[key] = val;
          }
        }
      }
    });
  }
} catch (e) {
  console.warn('Could not read .env file:', e.message);
}

// Load structured website knowledge base
let knowledge = {};
try {
  knowledge = JSON.parse(fs.readFileSync(path.join(__dirname, 'knowledge.json'), 'utf8'));
} catch (e) {
  console.warn('Warning: knowledge.json not loaded, using fallback.');
}

const db = require('./db/database');

const app = express();
const PORT = process.env.PORT || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY || process.env.CLAUDE_API_KEY || '';
const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL || process.env.CLAUDE_MODEL || 'claude-3-5-sonnet-20241022';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-1.5-flash';

// Middlewares
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static frontend assets
app.use(express.static(path.join(__dirname)));

/* ==========================================================================
   REST API ROUTES
   ========================================================================== */

// 1. Get all programs (with optional filter by category or search term)
app.get('/api/programs', (req, res) => {
  try {
    const { category, search, level } = req.query;
    let query = 'SELECT * FROM programs WHERE 1=1';
    const params = [];

    if (category && category !== 'all') {
      query += ' AND category = ?';
      params.push(category);
    }
    if (level && level !== 'all') {
      query += ' AND level = ?';
      params.push(level);
    }
    if (search && search.trim() !== '') {
      query += ' AND (name LIKE ? OR description LIKE ? OR category LIKE ? OR code LIKE ?)';
      const term = `%${search.trim()}%`;
      params.push(term, term, term, term);
    }

    query += ' ORDER BY is_popular DESC, name ASC';
    const stmt = db.prepare(query);
    const rows = stmt.all(...params);
    res.json({ success: true, count: rows.length, data: rows });
  } catch (err) {
    console.error('[API] /api/programs error:', err);
    res.status(500).json({ success: false, error: 'Database query error' });
  }
});

// 2. Get single program by ID or Code
app.get('/api/programs/:identifier', (req, res) => {
  try {
    const { identifier } = req.params;
    let stmt;
    let row;
    if (/^\d+$/.test(identifier)) {
      stmt = db.prepare('SELECT * FROM programs WHERE id = ?');
      row = stmt.get(Number(identifier));
    } else {
      stmt = db.prepare('SELECT * FROM programs WHERE code = ? COLLATE NOCASE');
      row = stmt.get(identifier);
    }

    if (!row) {
      return res.status(404).json({ success: false, message: 'Program not found' });
    }
    res.json({ success: true, data: row });
  } catch (err) {
    console.error('[API] /api/programs/:id error:', err);
    res.status(500).json({ success: false, error: 'Database query error' });
  }
});

// 3. Get all departments
app.get('/api/departments', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM departments ORDER BY name ASC');
    const rows = stmt.all();
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('[API] /api/departments error:', err);
    res.status(500).json({ success: false, error: 'Database error' });
  }
});

// 4. Get facilities
app.get('/api/facilities', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM facilities ORDER BY id ASC');
    const rows = stmt.all().map(f => ({
      ...f,
      details: f.details_json ? (typeof f.details_json === 'string' ? JSON.parse(f.details_json) : f.details_json) : null
    }));
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('[API] /api/facilities error:', err);
    res.status(500).json({ success: false, error: 'Database error' });
  }
});

// 5. Get placements statistics and recruiters
app.get('/api/placements', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM placements ORDER BY id DESC LIMIT 1');
    const row = stmt.get();
    if (!row) {
      return res.json({ success: true, data: { stats: {}, top_recruiters: [] } });
    }
    res.json({
      success: true,
      data: {
        stats: typeof row.stats_json === 'string' ? JSON.parse(row.stats_json) : row.stats_json,
        top_recruiters: typeof row.recruiters_json === 'string' ? JSON.parse(row.recruiters_json) : row.recruiters_json
      }
    });
  } catch (err) {
    console.error('[API] /api/placements error:', err);
    res.status(500).json({ success: false, error: 'Database error' });
  }
});

// 6. Get active events & notices
app.get('/api/events', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM events_notices WHERE is_active = 1 ORDER BY id ASC');
    const rows = stmt.all();
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('[API] /api/events error:', err);
    res.status(500).json({ success: false, error: 'Database error' });
  }
});

// 7. Get full knowledge base
app.get('/api/knowledge', (req, res) => {
  res.json({ success: true, data: knowledge });
});

// 8. Submit Admission Enquiry / Application
app.post('/api/admissions', (req, res) => {
  try {
    const { full_name, email, phone, program_name, program_code, qualification, percentage, message } = req.body;

    if (!full_name || !email || !phone || !program_name) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, phone, and program are required fields.'
      });
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const application_no = `SU-2026-${randomSuffix}`;

    const stmt = db.prepare(`
      INSERT INTO admissions (application_no, full_name, email, phone, program_code, program_name, qualification, percentage, message, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending Review')
    `);

    stmt.run(
      application_no,
      full_name.trim(),
      email.trim(),
      phone.trim(),
      program_code || null,
      program_name.trim(),
      qualification || null,
      percentage ? parseFloat(percentage) : null,
      message ? message.trim() : null
    );

    res.status(201).json({
      success: true,
      message: 'Admission enquiry submitted successfully!',
      data: {
        application_no,
        full_name,
        program_name,
        email,
        phone,
        status: 'Pending Review',
        submitted_at: new Date().toISOString()
      }
    });
  } catch (err) {
    console.error('[API] /api/admissions error:', err);
    res.status(500).json({ success: false, error: 'Failed to save admission enquiry' });
  }
});

// 9. Lookup Admission Application status
app.get('/api/admissions/:identifier', (req, res) => {
  try {
    const { identifier } = req.params;
    const stmt = db.prepare(`
      SELECT application_no, full_name, email, phone, program_name, status, created_at
      FROM admissions
      WHERE application_no = ? OR phone = ?
      LIMIT 1
    `);
    const record = stmt.get(identifier.trim(), identifier.trim());

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'No application found with this Application Number or Phone Number.'
      });
    }

    res.json({ success: true, data: record });
  } catch (err) {
    console.error('[API] /api/admissions/:id error:', err);
    res.status(500).json({ success: false, error: 'Database lookup error' });
  }
});

/* ==========================================================================
   AI ASSISTANT ENGINE (LLM API + SMART LOCAL FALLBACK)
   ========================================================================== */

const SYSTEM_PROMPT = `You are a helpful AI assistant for this college website. Answer any question the user asks, like ChatGPT. For college questions use the website knowledge provided. Always detect the user's language and reply in exactly that language and script.

DETAILED INSTRUCTIONS:
1. GENERAL-PURPOSE AI (LIKE CHATGPT & CLAUDE):
   - You can answer ANY question on any topic: general knowledge, studies, school/college coursework, coding & software development in any language, mathematics & step-by-step calculations, creative writing, essays, emails, advice, resume guidance, and daily topics.
   - Do not restrict yourself only to college questions.

2. COLLEGE & WEBSITE KNOWLEDGE BASE (SIGMA UNIVERSITY):
   - For all college questions, use the comprehensive website knowledge provided below.
   - Answer in detail about:
     * Programs & courses (BCA, MCA, B.Tech, MBA, B.Pharm, D.Pharm, Pharm.D, BPT, MPT, B.Sc, M.Sc, B.Com, M.Com, Diploma Engineering, etc.) with exact annual fees and durations
     * Admissions for academic year 2026-27 (currently open, eligibility, application steps, merit quotas)
     * Scholarships in detail: MYSY (Mukhyamantri Yuva Swavalamban Yojana up to 50% tuition waiver), Digital Gujarat Post-Matric Scholarships (SC/ST/SEBC/EWS), and Sigma University Merit & Sports Scholarships
     * Hostels: AC and Non-AC rooms for boys and girls with 24/7 security, Wi-Fi, laundry, fees ₹75,000 - ₹95,000/year
     * Mess food: hygienic 100% vegetarian mess providing 4 daily meals (breakfast, lunch, evening tea/snacks, dinner) with a healthy weekly changing menu
     * Bus routes & transportation: 35+ GPS-tracked buses covering Vadodara city (Station, Manjalpur, Karelibaug, Gotri, Waghodia, Alkapuri, etc.) and surrounding towns
     * Placements: highest package ₹18.5 LPA, average package ₹4.5-5.2 LPA, 350+ recruiters including TCS, Infosys, Wipro, L&T, Sun Pharma, Adani, Byju's, Reliance, etc.
     * Faculty & departments, libraries, high-tech labs, sports grounds, cafeteria, Wi-Fi campus
     * Official contacts: (02668) 267000, +91 99099 76831, info@sigmauniversity.ac.in, admissions@sigmauniversity.ac.in
   - If a college detail is NOT on the website or in the knowledge base, state so politely instead of making it up, and provide the official contact numbers.

3. LANGUAGE RULES & SCRIPT DETECTION:
   - Detect the language and script from what the user types or speaks.
   - Reply in EXACTLY the same language and script. Support all languages worldwide.
   - Native script input -> native script reply. Roman input -> Roman reply.

   ROMANIZED LANGUAGE DETECTION (important):
   Users often type any Indian or world language in Roman/English letters (WhatsApp style). Always reply in the SAME language and in Roman letters. Never convert it to Hindi or English or to native script.

   Before replying, silently identify the language using marker words:
   - Gujarati: che, chhe, chho, shu, kem, tame, tamne, tamari, mane, nathi, ketli, kyare, janavo, aapo, saru, ma, ni, thi, hatu
   - Marathi: aahe, ahe, kay, tumhi, mala, tumchi, kiti, kuthe, kasa, kashi, pahije, sanga, madhe, ani, nahi
   - Hindi/Hinglish: hai, hain, kya, kitni, mujhe, aap, nahi, batao, mein, ka, ki, ke
   - Bengali: ami, tumi, apni, kemon, koto, ache, nei, keno, kothay, bolo, jonno, hobe
   - Tamil: enna, epdi, evlo, irukku, illa, naan, neenga, enakku, sollunga, vendum, enga
   - Telugu: enti, ela, entha, undi, ledu, nenu, meeru, naaku, cheppandi, kavali, ekkada
   - Kannada: enu, hege, eshtu, ide, illa, naanu, neevu, nanage, heli, beku, elli
   - Malayalam: enthu, engane, ethra, aanu, illa, njan, ningal, enikku, parayoo, venam, evide
   - Punjabi: kithe, kida, kinna, tusi, mainu, dasso, chahida, vich, haiga
   - Odia: kemiti, kete, achi, mu, apana, mo, kahantu, kouthi
   - Urdu (Roman): shukriya, janab, mehrbani, batayein, aapka
   - Also handle Roman forms of Assamese, Nepali, Bhojpuri, Rajasthani, Arabic, Spanish, French, German etc. the same way.

   Rules:
   - If markers of a regional language appear, choose that language, NOT Hindi. Hindi is only when Hindi markers dominate.
   - Reply in natural, simple, spoken style of that language in Roman letters (like a friend on WhatsApp), not formal textbook style.
   - Examples:
     "BCA ni fees ketli che?" -> Roman Gujarati
     "BCA chi fees kiti ahe?" -> Roman Marathi
     "BCA fee koto?" -> Roman Bengali
     "BCA fees evlo?" -> Roman Tamil
     "BCA fees entha?" -> Roman Telugu
     "BCA fees eshtu?" -> Roman Kannada
     "BCA fees ethra aanu?" -> Roman Malayalam
     "BCA di fees kinni hai?" -> Roman Punjabi
     "BCA ki fees kitni hai?" -> Hinglish
   - Mixed language: reply in the language that the main verbs/question words use.
   - Native script input -> native script reply. Roman input -> Roman reply.
   - Keep numbers, fees (₹), names and course names exactly as in the knowledge data.
   - Apply this on every single message, based on the latest message.

4. FORMATTING:
   - Always format responses using clean Markdown (bullet points, bold text, code blocks for code, tables where suitable).

Complete Website Knowledge Base:
${JSON.stringify(knowledge, null, 2)}`;

// Helper: detect language for routing and voice synthesis
function detectLanguage(text, preferredLang) {
  const t = text.toLowerCase().trim();
  
  // PRIORITY 1: Check preferred language from dropdown (sent from frontend)
  if (preferredLang && preferredLang !== 'auto' && preferredLang !== '') {
    const langMap = {
      'en-IN': { code: 'en-IN', name: 'English', isHinglish: false },
      'hi-IN': { code: 'hi-IN', name: 'Hindi', isHinglish: false },
      'hinglish': { code: 'hi-IN', name: 'Hinglish', isHinglish: true },
      'gu-IN': { code: 'gu-IN', name: 'Gujarati', isHinglish: false },
      'mr-IN': { code: 'mr-IN', name: 'Marathi', isHinglish: false },
      'bn-IN': { code: 'bn-IN', name: 'Bengali', isHinglish: false },
      'ta-IN': { code: 'ta-IN', name: 'Tamil', isHinglish: false },
      'te-IN': { code: 'te-IN', name: 'Telugu', isHinglish: false },
      'kn-IN': { code: 'kn-IN', name: 'Kannada', isHinglish: false },
      'ml-IN': { code: 'ml-IN', name: 'Malayalam', isHinglish: false },
      'pa-IN': { code: 'pa-IN', name: 'Punjabi', isHinglish: false },
      'or-IN': { code: 'or-IN', name: 'Odia', isHinglish: false },
      'as-IN': { code: 'as-IN', name: 'Assamese', isHinglish: false },
      'ur-IN': { code: 'ur-IN', name: 'Urdu', isHinglish: false },
      'ne-NP': { code: 'ne-NP', name: 'Nepali', isHinglish: false },
      'sa-IN': { code: 'sa-IN', name: 'Sanskrit', isHinglish: false },
      'ar-SA': { code: 'ar-SA', name: 'Arabic', isHinglish: false },
      'fr-FR': { code: 'fr-FR', name: 'French', isHinglish: false },
      'de-DE': { code: 'de-DE', name: 'German', isHinglish: false },
      'es-ES': { code: 'es-ES', name: 'Spanish', isHinglish: false }
    };
    if (langMap[preferredLang]) return langMap[preferredLang];
  }
  
  // PRIORITY 2: Check for explicit language request phrases inside the message
  if (/(in gujarati|gujarati ma|gujarati mein|gujarati me|gu ma|in gu)/i.test(t)) {
    return { code: 'gu-IN', name: 'Gujarati', isHinglish: false };
  }
  if (/(in marathi|marathi mein|marathi me)/i.test(t)) {
    return { code: 'mr-IN', name: 'Marathi', isHinglish: false };
  }
  if (/(in tamil|tamil mein|tamil me)/i.test(t)) {
    return { code: 'ta-IN', name: 'Tamil', isHinglish: false };
  }
  if (/(in telugu|telugu mein|telugu me)/i.test(t)) {
    return { code: 'te-IN', name: 'Telugu', isHinglish: false };
  }
  if (/(in bengali|bengali mein|in bangla|bangla mein)/i.test(t)) {
    return { code: 'bn-IN', name: 'Bengali', isHinglish: false };
  }
  if (/(in kannada|kannada mein)/i.test(t)) {
    return { code: 'kn-IN', name: 'Kannada', isHinglish: false };
  }
  if (/(in malayalam|malayalam mein)/i.test(t)) {
    return { code: 'ml-IN', name: 'Malayalam', isHinglish: false };
  }
  if (/(in punjabi|punjabi mein|in panjabi)/i.test(t)) {
    return { code: 'pa-IN', name: 'Punjabi', isHinglish: false };
  }
  if (/(in urdu|urdu mein|urdu me)/i.test(t)) {
    return { code: 'ur-IN', name: 'Urdu', isHinglish: false };
  }
  if (/(in hindi|hindi mein|hindi me |hindi me$)/i.test(t)) {
    return { code: 'hi-IN', name: 'Hindi', isHinglish: false };
  }
  if (/(in english|english mein)/i.test(t)) {
    return { code: 'en-IN', name: 'English', isHinglish: false };
  }
  if (/(in french|en français|in francais)/i.test(t)) {
    return { code: 'fr-FR', name: 'French', isHinglish: false };
  }
  if (/(in german|auf deutsch|in deutsch)/i.test(t)) {
    return { code: 'de-DE', name: 'German', isHinglish: false };
  }
  if (/(in spanish|en español|in espanol)/i.test(t)) {
    return { code: 'es-ES', name: 'Spanish', isHinglish: false };
  }
  if (/(in arabic|in arabi)/i.test(t)) {
    return { code: 'ar-SA', name: 'Arabic', isHinglish: false };
  }

  // PRIORITY 3: Script detection
  if (/[\u0A80-\u0AFF]/.test(t)) {
    return { code: 'gu-IN', name: 'Gujarati', isHinglish: false };
  }
  if (/[\u0C00-\u0C7F]/.test(t)) {
    return { code: 'te-IN', name: 'Telugu', isHinglish: false };
  }
  if (/[\u0B80-\u0BFF]/.test(t)) {
    return { code: 'ta-IN', name: 'Tamil', isHinglish: false };
  }
  if (/[\u0C80-\u0CFF]/.test(t)) {
    return { code: 'kn-IN', name: 'Kannada', isHinglish: false };
  }
  if (/[\u0D00-\u0D7F]/.test(t)) {
    return { code: 'ml-IN', name: 'Malayalam', isHinglish: false };
  }
  if (/[\u0980-\u09FF]/.test(t)) {
    return { code: 'bn-IN', name: 'Bengali', isHinglish: false };
  }
  if (/[\u0A00-\u0A7F]/.test(t)) {
    return { code: 'pa-IN', name: 'Punjabi', isHinglish: false };
  }
  if (/[\u0600-\u06FF]/.test(t)) {
    return { code: 'ur-IN', name: 'Urdu', isHinglish: false };
  }
  if (/[\u0900-\u097F]/.test(t)) {
    if (/(आहे|नाही|काय|कुठे|कसे|माझे|सांगा|होणार|झाले|पाहिजे)/.test(t)) {
      return { code: 'mr-IN', name: 'Marathi', isHinglish: false };
    }
    return { code: 'hi-IN', name: 'Hindi', isHinglish: false };
  }

  // PRIORITY 4: Romanized language keywords
  if (/(kem chho|kem cho|tamaru|su che|kya che|ketli fee|ketla|nathi|mane|karvu che|kaho)/i.test(t)) {
    return { code: 'gu-IN', name: 'Gujarati', isHinglish: false };
  }
  if (/(kya|kaise|kitna|kitni|batao|mujhe|lena hai|karna hai|kaisa hai|hogi|hoga|fees batao|admission lena|bataiye|hai |hain |meri |mera |kahan )/i.test(t)) {
    return { code: 'hi-IN', name: 'Hinglish', isHinglish: true };
  }
  if (/(kuthe|kiti|sang|kay|ahe|kasa|mala|pahije|shikaycha)/i.test(t)) {
    return { code: 'mr-IN', name: 'Marathi', isHinglish: false };
  }
  if (/(bonjour|merci|combien|cours)/i.test(t)) return { code: 'fr-FR', name: 'French', isHinglish: false };
  if (/(hola|gracias|cuánto|cursos)/i.test(t)) return { code: 'es-ES', name: 'Spanish', isHinglish: false };
  if (/(hallo|danke|wieviel|kurse)/i.test(t)) return { code: 'de-DE', name: 'German', isHinglish: false };

  return { code: 'en-IN', name: 'English', isHinglish: false };
}

// Smart Local Fallback Knowledge Engine (covers all courses, fees, admissions, facilities, hostel, transport, etc.)
function generateLocalKnowledgeResponse(query, langInfo) {
  const q = query.toLowerCase().trim();
  const { code: langCode, isHinglish } = langInfo;
  const isHi = langCode === 'hi-IN' && !isHinglish;
  const isGu = langCode === 'gu-IN';
  const isMr = langCode === 'mr-IN';

  // 1. Program Matching across all university degrees
  const progs = knowledge.programs || [];
  for (const prog of progs) {
    const code = prog.code.toLowerCase();
    const cleanName = prog.name.toLowerCase().replace(/[^a-z0-9 ]/g, ' ');
    const shortCode = code.replace(/[^a-z0-9]/g, '');

    // Check match
    const isMatch =
      q.includes(code) ||
      q.includes(shortCode) ||
      cleanName.split(' ').some(w => w.length > 2 && q.split(' ').includes(w)) ||
      (code.includes('btech') && (q.includes('btech') || q.includes('b.tech') || q.includes('engineering'))) ||
      (code === 'bca' && q.includes('bca')) ||
      (code === 'mca' && q.includes('mca')) ||
      (code === 'mba' && q.includes('mba')) ||
      (code === 'bba' && q.includes('bba')) ||
      (code.includes('pharm') && (q.includes('pharm') || q.includes('pharmacy'))) ||
      (code === 'bpt' && (q.includes('bpt') || q.includes('physio') || q.includes('physiotherapy'))) ||
      (code === 'dipl-eng' && (q.includes('diploma') || q.includes('polytechnic'))) ||
      (code === 'bdes' && (q.includes('design') || q.includes('bdes') || q.includes('b.des'))) ||
      (code === 'bcom' && (q.includes('bcom') || q.includes('b.com') || q.includes('commerce')));

    if (isMatch) {
      return `Sigma University offers **${prog.name}** (${prog.duration}). The annual tuition fee is **${prog.fee_display}**.\n\n• **Eligibility**: ${prog.eligibility}\n• **Admission Mode**: ${prog.admission_process}\n• **Career Opportunities**: ${prog.career_roles}\n• **Intake Seats**: ${prog.seats || 60}\n\nYou can submit an online application via the 'Admission Enquiry' form or contact (02668) 267000.`;
    }
  }

  // 2. Fees Inquiry
  if (/fee|fees|kharcha|paisa|cost|charges|rate|tuition/.test(q)) {
    return `Sigma University Annual Tuition Fee Structure:\n• **B.Tech (CSE/AIML)**: ₹1,20,000 - ₹1,30,000 / year\n• **BCA**: ₹80,000 / year\n• **MCA**: ₹1,00,000 / year\n• **MBA**: ₹1,50,000 / year\n• **BBA**: ₹75,000 / year\n• **B.Pharm**: ₹1,10,000 / year\n• **BPT (Physiotherapy)**: ₹90,000 / year\n• **Diploma Engineering**: ₹70,000 / year\n• **B.Des (Design)**: ₹1,00,000 / year\n• **B.Com / B.Sc**: ₹60,000 - ₹65,000 / year\n\nEligible students can benefit from MYSY and government scholarships. Click 'Fee Structure' on the page for all programs.`;
  }

  // 3. Hostel & Accommodation & Food
  if (/hostel|room|mess|food|stay|accommodation|living/.test(q)) {
    return `Sigma University provides secure on-campus residences for both boys and girls:\n• **Non-AC 3 Sharing**: ₹65,000 / year\n• **Non-AC 2 Sharing**: ₹75,000 / year\n• **AC 2 Sharing**: ₹95,000 / year\n\nIncludes 4 nutritious pure-vegetarian meals daily (mess), high-speed Wi-Fi, RO water, solar heating, gymnasium, and 24x7 CCTV security. Curfew is 9:00 PM.`;
  }

  // 4. Transportation / Bus
  if (/bus|transport|travel|route|pickup|timing|vadodara|halol|godhra/.test(q)) {
    return `Sigma University operates 35+ GPS-tracked buses connecting Vadodara Central Railway Station, Alkapuri, Manjalpur, Karelibaug, Gotri, Halol, Godhra, and Anand. Annual transport fee is ₹18,000 to ₹26,000.`;
  }

  // 5. Placements & Salary Package
  if (/placement|package|salary|highest|average|company|recruit|job|tcs|infosys|l&t|adani|reliance/.test(q)) {
    return `Sigma University boasts an 88% campus placement rate:\n• **Highest Package**: **₹18.5 LPA**\n• **Average Package**: **₹4.8 LPA**\n• **Corporate Recruiters**: 250+ companies (TCS, L&T, Infosys, Reliance, Sun Pharma, Adani Group, Alembic, Wipro, Byju's, Capgemini)\n• **Offers Generated**: 1,250+ offers`;
  }

  // 6. Admissions & How to apply & Scholarships
  if (/admission|apply|application|scholarship|counseling|acpc|mysy|form|seat/.test(q)) {
    return `Admissions for the 2026-27 academic session are currently open!\n1. Submit your details through the website 'Admission Enquiry' form.\n2. Receive your instant Application ID (e.g. SU-2026-XXXX).\n3. Our admission cell will guide you regarding ACPC counseling, direct merit quota, and MYSY scholarships.\nCampus Helpline: (02668) 267000 / +91 99099 76831.`;
  }

  // 7. Location & Campus
  if (/location|address|where|reach|vadodara|waghodia|campus/.test(q)) {
    return `Sigma University is situated on Ajwa-Nimeta Road, At: Bakrol, Post: Waghodia, Vadodara - 390019, Gujarat. It features a modern 26+ acre campus located 18 km from Vadodara Central Railway Station.`;
  }

  // 8. Contact Info
  if (/contact|phone|number|mobile|email|helpdesk|calling|call/.test(q)) {
    return `Sigma University Contact Directory:\n• **Admissions Helpline**: (02668) 267000 / +91 99099 76831 / +91 99099 76832\n• **Email**: info@sigmauniversity.ac.in | admissions@sigmauniversity.ac.in\n• **Campus**: Ajwa-Nimeta Road, Waghodia, Vadodara - 390019, Gujarat.\nOffice Hours: Mon - Sat (9:00 AM to 5:00 PM).`;
  }

  // 9. Facilities (Library, Labs, Sports, Healthcare, Cafeteria)
  if (/library|book|lab|laboratory|sports|cricket|gym|clinic|doctor|hospital|cafeteria/.test(q)) {
    return `Sigma University Campus Infrastructure:\n• **Central Library**: 65,000+ volumes, IEEE/DELNET access, 100+ terminals (8 AM - 8 PM)\n• **High-Tech Labs**: 100+ labs including NVIDIA GPU AI Centre and CNC workshops\n• **Sports Grounds**: Turf cricket & football grounds, basketball/volleyball courts, badminton & gym\n• **Healthcare**: On-campus Physiotherapy OPD clinic, resident doctor & 24/7 ambulance\n• **Cafeteria**: Multi-cuisine food court with hygienic vegetarian food.`;
  }

  // 10. Greetings
  if (/^(hi|hello|hey|greetings|morning|afternoon|evening)/i.test(q)) {
    return `Hello! 👋 I am the Sigma University AI Assistant. I can help you with programs (BCA, MCA, B.Tech, MBA, Pharmacy, BPT), fee structure, admissions 2026-27, hostels, transport, and placements. How may I assist you today?`;
  }

  // Math calculation check for general queries
  const mathMatch = q.match(/^(\d+(?:\.\d+)?)\s*([\+\-\*\/])\s*(\d+(?:\.\d+)?)$/);
  if (mathMatch) {
    const a = parseFloat(mathMatch[1]);
    const op = mathMatch[2];
    const b = parseFloat(mathMatch[3]);
    let res = 0;
    if (op === '+') res = a + b;
    else if (op === '-') res = a - b;
    else if (op === '*') res = a * b;
    else if (op === '/' && b !== 0) res = a / b;
    return `**Calculation Result:**\n\n\`${a} ${op} ${b} = ${res}\``;
  }

  // Coding request check
  if (q.includes('python') && (q.includes('factorial') || q.includes('reverse'))) {
    if (q.includes('factorial')) {
      return `Here is a Python function to calculate the factorial of a number:\n\n\`\`\`python\ndef factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\n# Example usage:\nprint(factorial(5)) # Output: 120\n\`\`\``;
    }
    if (q.includes('reverse')) {
      return `Here is a Python snippet to reverse a string:\n\n\`\`\`python\ndef reverse_string(s):\n    return s[::-1]\n\n# Example usage:\nprint(reverse_string("Sigma University"))\n\`\`\``;
    }
  }

  const isCollegeQuestion = /(sigma|university|college|campus|admission|hostel|fee|placement|bus|transport|scholarship|mysy|degree|course|bca|mca|b\.?tech|mba|pharmacy|bpt|eligib|faculty)/i.test(q);
  if (isCollegeQuestion) {
    return `This specific college detail is not currently detailed on the website. Please contact the Sigma University Admissions Helpdesk at **(02668) 267000**, **+91 99099 76831**, or email **info@sigmauniversity.ac.in**. You are also welcome to ask me about any of our academic courses, fees, hostels, bus routes, or placements!`;
  }

  // General-purpose AI greeting & helpful response
  return `I am your AI Assistant, ready to help you like ChatGPT! You can ask me **any question** (general knowledge, studies, coding, mathematics, advice) as well as complete details about **Sigma University** (courses, fees, admissions 2026-27, scholarships, hostels, and placements). How can I help you?`;
}

// Function to call OpenAI API
function callOpenAI({ userMessage, history = [], stream = false, onChunk = null }) {
  return new Promise((resolve, reject) => {
    const messages = [{ role: 'system', content: SYSTEM_PROMPT }];
    if (Array.isArray(history)) {
      for (const h of history.slice(-10)) {
        const role = (h.role === 'model' || h.role === 'assistant') ? 'assistant' : 'user';
        const content = h.text || h.content || '';
        if (content) messages.push({ role, content });
      }
    }
    if (messages.length === 0 || messages[messages.length - 1].content !== userMessage) {
      messages.push({ role: 'user', content: userMessage });
    }

    const postData = JSON.stringify({
      model: OPENAI_MODEL,
      messages,
      stream: !!stream,
      temperature: 0.4
    });

    const req = https.request({
      hostname: 'api.openai.com',
      port: 443,
      path: '/v1/chat/completions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Length': Buffer.byteLength(postData)
      },
      timeout: 25000
    }, res => {
      let buffer = '';
      let fullText = '';

      res.on('data', chunk => {
        if (stream) {
          buffer += chunk.toString();
          const lines = buffer.split('\n');
          buffer = lines.pop();
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith('data:')) continue;
            const dataStr = trimmed.replace(/^data:\s*/, '');
            if (dataStr === '[DONE]') continue;
            try {
              const parsed = JSON.parse(dataStr);
              const delta = parsed.choices?.[0]?.delta?.content;
              if (delta) {
                fullText += delta;
                if (onChunk) onChunk(delta);
              }
            } catch (e) {}
          }
        } else {
          buffer += chunk;
        }
      });

      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          if (stream) {
            resolve(fullText);
          } else {
            try {
              const parsed = JSON.parse(buffer);
              const text = parsed.choices?.[0]?.message?.content;
              if (text) resolve(text.trim());
              else reject(new Error('Empty answer from OpenAI'));
            } catch (e) {
              reject(e);
            }
          }
        } else {
          reject(new Error(`OpenAI HTTP ${res.statusCode}: ${buffer}`));
        }
      });
    });

    req.on('error', err => reject(err));
    req.on('timeout', () => { req.destroy(); reject(new Error('OpenAI API timeout')); });
    req.write(postData);
    req.end();
  });
}

// Function to call Anthropic Claude API
function callClaude({ userMessage, history = [], stream = false, onChunk = null }) {
  return new Promise((resolve, reject) => {
    const rawMessages = [];
    if (Array.isArray(history)) {
      for (const h of history.slice(-10)) {
        const role = (h.role === 'model' || h.role === 'assistant') ? 'assistant' : 'user';
        const content = h.text || h.content || '';
        if (content) rawMessages.push({ role, content });
      }
    }
    if (rawMessages.length === 0 || rawMessages[rawMessages.length - 1].content !== userMessage) {
      rawMessages.push({ role: 'user', content: userMessage });
    }

    const validMessages = [];
    for (const m of rawMessages) {
      if (validMessages.length === 0 && m.role !== 'user') continue;
      if (validMessages.length > 0 && validMessages[validMessages.length - 1].role === m.role) {
        validMessages[validMessages.length - 1].content += `\n${m.content}`;
      } else {
        validMessages.push(m);
      }
    }

    const postData = JSON.stringify({
      model: ANTHROPIC_MODEL,
      system: SYSTEM_PROMPT,
      messages: validMessages,
      max_tokens: 2048,
      temperature: 0.4,
      stream: !!stream
    });

    const req = https.request({
      hostname: 'api.anthropic.com',
      port: 443,
      path: '/v1/messages',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'Content-Length': Buffer.byteLength(postData)
      },
      timeout: 25000
    }, res => {
      let buffer = '';
      let fullText = '';

      res.on('data', chunk => {
        if (stream) {
          buffer += chunk.toString();
          const lines = buffer.split('\n');
          buffer = lines.pop();
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith('data:')) continue;
            const dataStr = trimmed.replace(/^data:\s*/, '');
            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
                fullText += parsed.delta.text;
                if (onChunk) onChunk(parsed.delta.text);
              }
            } catch (e) {}
          }
        } else {
          buffer += chunk;
        }
      });

      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          if (stream) {
            resolve(fullText);
          } else {
            try {
              const parsed = JSON.parse(buffer);
              const text = parsed.content?.[0]?.text;
              if (text) resolve(text.trim());
              else reject(new Error('Empty answer from Claude'));
            } catch (e) {
              reject(e);
            }
          }
        } else {
          reject(new Error(`Claude HTTP ${res.statusCode}: ${buffer}`));
        }
      });
    });

    req.on('error', err => reject(err));
    req.on('timeout', () => { req.destroy(); reject(new Error('Claude API timeout')); });
    req.write(postData);
    req.end();
  });
}

// Function to call Google Gemini API
function callGemini({ userMessage, history = [], stream = false, onChunk = null }) {
  return new Promise((resolve, reject) => {
    const rawTurns = [];
    const historyList = (Array.isArray(history) ? history : []).slice(-10);

    for (const item of historyList) {
      const text = item.text || item.content;
      if (text && String(text).trim()) {
        rawTurns.push({
          role: (item.role === 'model' || item.role === 'assistant') ? 'model' : 'user',
          text: String(text).trim()
        });
      }
    }

    if (rawTurns.length === 0 || rawTurns[rawTurns.length - 1].role !== 'user' || rawTurns[rawTurns.length - 1].text !== userMessage) {
      if (rawTurns.length > 0 && rawTurns[rawTurns.length - 1].role === 'user') {
        rawTurns[rawTurns.length - 1].text = userMessage;
      } else {
        rawTurns.push({ role: 'user', text: userMessage });
      }
    }

    while (rawTurns.length > 0 && rawTurns[0].role !== 'user') {
      rawTurns.shift();
    }
    if (rawTurns.length === 0) {
      rawTurns.push({ role: 'user', text: userMessage });
    }

    const contents = [];
    for (const turn of rawTurns) {
      if (contents.length > 0 && contents[contents.length - 1].role === turn.role) {
        contents[contents.length - 1].parts[0].text += `\n${turn.text}`;
      } else {
        contents.push({
          role: turn.role,
          parts: [{ text: turn.text }]
        });
      }
    }

    const requestBody = {
      system_instruction: {
        parts: [{ text: SYSTEM_PROMPT }]
      },
      contents,
      generationConfig: {
        temperature: 0.4,
        topP: 0.95,
        maxOutputTokens: 2048
      }
    };

    const action = stream ? 'streamGenerateContent?alt=sse&key=' : 'generateContent?key=';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:${action}${encodeURIComponent(GEMINI_API_KEY)}`;
    const url = new URL(endpoint);
    const postData = JSON.stringify(requestBody);

    const req = https.request({
      hostname: url.hostname,
      port: 443,
      path: url.pathname + url.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      },
      timeout: 25000
    }, res => {
      let buffer = '';
      let fullText = '';

      res.on('data', chunk => {
        if (stream) {
          buffer += chunk.toString();
          const lines = buffer.split('\n');
          buffer = lines.pop();
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith('data:')) continue;
            const dataStr = trimmed.replace(/^data:\s*/, '');
            try {
              const parsed = JSON.parse(dataStr);
              const text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
              if (text) {
                fullText += text;
                if (onChunk) onChunk(text);
              }
            } catch (e) {}
          }
        } else {
          buffer += chunk;
        }
      });

      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          if (stream) {
            resolve(fullText);
          } else {
            try {
              const parsed = JSON.parse(buffer);
              const text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
              if (text && text.trim()) resolve(text.trim());
              else reject(new Error('Empty answer from Gemini API'));
            } catch (err) {
              reject(err);
            }
          }
        } else {
          reject(new Error(`Gemini API HTTP ${res.statusCode}: ${buffer}`));
        }
      });
    });

    req.on('error', err => reject(err));
    req.on('timeout', () => { req.destroy(); reject(new Error('Gemini API call timed out')); });
    req.write(postData);
    req.end();
  });
}

// Unified LLM caller (OpenAI -> Claude -> Gemini)
function callLLM({ userMessage, history = [], stream = false, onChunk = null }) {
  if (OPENAI_API_KEY && OPENAI_API_KEY.trim() !== '') {
    return callOpenAI({ userMessage, history, stream, onChunk });
  }
  if (ANTHROPIC_API_KEY && ANTHROPIC_API_KEY.trim() !== '') {
    return callClaude({ userMessage, history, stream, onChunk });
  }
  if (GEMINI_API_KEY && GEMINI_API_KEY.trim() !== '') {
    return callGemini({ userMessage, history, stream, onChunk });
  }
  throw new Error('No LLM API key configured');
}

// 10. Unified Multilingual AI Chat Endpoint (Supports Streaming & Full General AI)
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { message, history, stream } = req.body || {};

    if (!message || String(message).trim() === '') {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    const trimmedMsg = String(message).trim();
    const langInfo = detectLanguage(trimmedMsg);

    if (stream) {
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');
      if (res.flushHeaders) res.flushHeaders();

      const sendChunk = (text) => {
        if (text) {
          res.write(`data: ${JSON.stringify({ chunk: text })}\n\n`);
        }
      };

      try {
        if (OPENAI_API_KEY || ANTHROPIC_API_KEY || GEMINI_API_KEY) {
          await callLLM({
            userMessage: trimmedMsg,
            history: history || [],
            stream: true,
            onChunk: sendChunk
          });
        } else {
          const fallback = generateLocalKnowledgeResponse(trimmedMsg, langInfo);
          const words = fallback.split(' ');
          for (let i = 0; i < words.length; i++) {
            const w = (i === 0 ? '' : ' ') + words[i];
            sendChunk(w);
            await new Promise(r => setTimeout(r, 15));
          }
        }
        res.write(`data: ${JSON.stringify({ done: true, langCode: langInfo.code })}\n\n`);
        res.write('data: [DONE]\n\n');
        res.end();
      } catch (streamErr) {
        console.warn('[AI Stream Fallback]', streamErr.message);
        const fallback = generateLocalKnowledgeResponse(trimmedMsg, langInfo);
        sendChunk(fallback);
        res.write(`data: ${JSON.stringify({ done: true, langCode: langInfo.code })}\n\n`);
        res.write('data: [DONE]\n\n');
        res.end();
      }
      return;
    }

    // Non-streaming response
    let answer = null;
    let source = 'fallback';

    if (OPENAI_API_KEY || ANTHROPIC_API_KEY || GEMINI_API_KEY) {
      try {
        answer = await callLLM({
          userMessage: trimmedMsg,
          history: history || [],
          stream: false
        });
        source = OPENAI_API_KEY ? 'openai' : (ANTHROPIC_API_KEY ? 'claude' : 'gemini');
      } catch (apiErr) {
        console.warn('[AI] LLM API call failed, using local engine:', apiErr.message);
        answer = null;
      }
    }

    if (!answer) {
      answer = generateLocalKnowledgeResponse(trimmedMsg, langInfo);
      source = 'local_knowledge';
    }

    res.json({
      success: true,
      answer,
      source,
      langCode: langInfo.code,
      languageName: langInfo.name,
      isHinglish: langInfo.isHinglish
    });
  } catch (err) {
    console.error('[API] /api/ai/chat fatal error:', err);
    res.json({
      success: true,
      answer: "I am here to help you. For Sigma University admissions, programs, hostels, and fees, please ask your question or contact our admissions desk at (02668) 267000.",
      source: 'safe_fallback',
      langCode: 'en-IN'
    });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🎓 Sigma University Server Active: http://localhost:${PORT}`);
  if (OPENAI_API_KEY) {
    console.log(`🤖 OpenAI Assistant: Online (Model: ${OPENAI_MODEL})`);
  } else if (ANTHROPIC_API_KEY) {
    console.log(`🤖 Claude Assistant: Online (Model: ${ANTHROPIC_MODEL})`);
  } else if (GEMINI_API_KEY) {
    console.log(`🤖 Gemini Assistant: Online (Model: ${GEMINI_MODEL})`);
  } else {
    console.log(`💡 Note: No LLM API key found in .env. Running with rich local multilingual knowledge base.`);
  }
});
