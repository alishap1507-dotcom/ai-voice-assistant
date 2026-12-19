// Database Module for Sigma University Server
// Safely supports better-sqlite3 if installed, with a seamless in-memory fallback
const path = require('path');
const fs = require('fs');

let dbInstance = null;
let useSQLite = false;

// Check if better-sqlite3 is available
try {
    const Database = require('better-sqlite3');
    const dbPath = path.join(__dirname, '..', 'sigma_university.db');
    if (fs.existsSync(dbPath)) {
        dbInstance = new Database(dbPath);
        dbInstance.pragma('journal_mode = WAL');
        useSQLite = true;
        console.log('📦 Connected to SQLite Database (sigma_university.db)');
    }
} catch (e) {
    // better-sqlite3 not installed or native build unavailable
    useSQLite = false;
}

if (!useSQLite) {
    console.log('ℹ️ Running with built-in high-performance In-Memory Knowledge Store.');
    const knowledge = require('../knowledge.json');

    // In-memory data store matching database tables
    const inMemoryDb = {
        programs: knowledge.programs || [],
        departments: [
            { id: 1, name: "Faculty of Engineering & Technology" },
            { id: 2, name: "Faculty of Computer Applications & IT" },
            { id: 3, name: "Faculty of Commerce & Management" },
            { id: 4, name: "Faculty of Pharmacy" },
            { id: 5, name: "Faculty of Physiotherapy & Healthcare" },
            { id: 6, name: "Faculty of Science & Research" },
            { id: 7, name: "Faculty of Design & Fine Arts" }
        ],
        facilities: [
            { id: 1, category: "Hostel", title: knowledge.hostel.title, description: knowledge.hostel.description, details_json: JSON.stringify(knowledge.hostel) },
            { id: 2, category: "Transport", title: knowledge.transport.title, description: "35+ GPS-tracked college buses across Vadodara & regions.", details_json: JSON.stringify(knowledge.transport) },
            { id: 3, category: "Library", title: "Central Knowledge Resource Centre", description: knowledge.facilities.library.holdings, details_json: JSON.stringify(knowledge.facilities.library) },
            { id: 4, category: "Labs", title: "High-Tech Laboratories & AI Research Centre", description: "100+ specialized laboratories.", details_json: JSON.stringify(knowledge.facilities.laboratories) },
            { id: 5, category: "Sports", title: "Sports Complex & Athletic Grounds", description: "Turf grounds, courts and gym.", details_json: JSON.stringify(knowledge.facilities.sports) },
            { id: 6, category: "Medical", title: "Campus Healthcare & Physiotherapy OPD Clinic", description: "Doctor, 24/7 ambulance and OPD.", details_json: JSON.stringify(knowledge.facilities.healthcare) },
            { id: 7, category: "Cafeteria", title: "Campus Food Court & Cafeteria", description: "Multi-cuisine meals and fresh refreshments.", details_json: JSON.stringify(knowledge.facilities.cafeteria) },
            { id: 8, category: "Events", title: "Campus Cultural & Technical Festivals", description: "InnovateX TechFest and Spandan Youth Gala.", details_json: JSON.stringify(knowledge.facilities.events) }
        ],
        placements: [
            {
                id: 1,
                stats_json: JSON.stringify({
                    highest_package: knowledge.placements.highest_package,
                    average_package: knowledge.placements.average_package,
                    rate: knowledge.placements.track_record,
                    offers: knowledge.placements.offers_generated
                }),
                recruiters_json: JSON.stringify(knowledge.placements.top_recruiters)
            }
        ],
        events_notices: [
            { id: 1, title: "Admissions 2026-27 Open", details: "Admissions open for B.Tech, BCA, MBA, B.Pharm, BPT. Merit scholarships available.", is_active: 1 }
        ],
        admissions: []
    };

    dbInstance = {
        prepare: function (sql) {
            const normalized = sql.replace(/\s+/g, ' ').trim();

            return {
                all: function (...params) {
                    if (normalized.includes('FROM programs')) {
                        let result = [...inMemoryDb.programs];
                        return result;
                    }
                    if (normalized.includes('FROM departments')) {
                        return [...inMemoryDb.departments];
                    }
                    if (normalized.includes('FROM facilities')) {
                        return [...inMemoryDb.facilities];
                    }
                    if (normalized.includes('FROM events_notices')) {
                        return [...inMemoryDb.events_notices];
                    }
                    return [];
                },
                get: function (...params) {
                    if (normalized.includes('FROM programs WHERE id = ?')) {
                        const id = Number(params[0]);
                        return inMemoryDb.programs.find(p => p.id === id) || null;
                    }
                    if (normalized.includes('FROM programs WHERE code = ?')) {
                        const code = String(params[0]).toUpperCase();
                        return inMemoryDb.programs.find(p => p.code.toUpperCase() === code) || null;
                    }
                    if (normalized.includes('FROM placements')) {
                        return inMemoryDb.placements[0] || null;
                    }
                    if (normalized.includes('FROM admissions')) {
                        const queryVal = String(params[0]).trim();
                        return inMemoryDb.admissions.find(a => a.application_no === queryVal || a.phone === queryVal) || null;
                    }
                    return null;
                },
                run: function (...params) {
                    if (normalized.includes('INSERT INTO admissions')) {
                        const record = {
                            id: inMemoryDb.admissions.length + 1,
                            application_no: params[0],
                            full_name: params[1],
                            email: params[2],
                            phone: params[3],
                            program_code: params[4],
                            program_name: params[5],
                            qualification: params[6],
                            percentage: params[7],
                            message: params[8],
                            status: 'Pending Review',
                            created_at: new Date().toISOString()
                        };
                        inMemoryDb.admissions.push(record);
                        return { changes: 1, lastInsertRowid: record.id };
                    }
                    return { changes: 0 };
                }
            };
        }
    };
}

module.exports = dbInstance;
