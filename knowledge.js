// Sigma University Comprehensive Knowledge Base
// Universal export for browser and Node.js environments

(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.SIGMA_KNOWLEDGE = factory();
    }
}(typeof self !== 'undefined' ? self : this, function () {
    return {
        university: {
            name: "Sigma University",
            status: "Recognized State Private University under Gujarat Private Universities Act, 2009",
            accreditations: [
                "UGC Recognized (University Grants Commission)",
                "AICTE Approved (All India Council for Technical Education)",
                "PCI Approved (Pharmacy Council of India)",
                "Gujarat State Approval"
            ],
            campus: {
                size: "26+ Acre Lush Green Hi-Tech Campus",
                address: "Ajwa-Nimeta Road, At: Bakrol, Post: Waghodia, Vadodara - 390019, Gujarat, India",
                distance_from_station: "Approx 18 km from Vadodara Central Railway Station",
                visiting_hours: "Monday to Saturday, 9:00 AM to 5:00 PM"
            },
            key_stats: {
                programs_count: "50+ Career-Focused Degree & Diploma Programs",
                labs_count: "100+ High-Tech Labs, AI Center & Workshops",
                highest_package: "₹18.5 LPA",
                average_package: "₹4.8 LPA",
                placement_rate: "88%",
                recruiting_partners: "250+ Corporates & MNCs",
                offers_generated: "1,250+ Job Offers",
                bus_fleet: "35+ GPS-Tracked University Buses",
                library_volumes: "65,000+ Physical Books & Digital E-Resource Hub"
            }
        },
        contacts: {
            campus_address: "Ajwa-Nimeta Road, At: Bakrol, Waghodia, Vadodara - 390019, Gujarat",
            general_email: "info@sigmauniversity.ac.in",
            admission_email: "admission@sigmauniversity.ac.in",
            helpline_numbers: ["(02668) 267000", "+91 99099 76831", "+91 99099 76832"],
            inquiry_hours: "Mon - Sat: 9:00 AM to 5:00 PM"
        },
        admissions: {
            academic_year: "2026-27 (Admissions Currently Open)",
            application_process: [
                "1. Fill out the online Admission Enquiry Form on the website or visit campus admission desk.",
                "2. Receive an instant unique Application Number (e.g. SU-2026-XXXX).",
                "3. Academic counselors review eligibility, marks, and entrance exam scores (GUJCET / JEE / CMAT if applicable).",
                "4. Seat confirmation and tuition fee installment payment.",
                "5. Enrollment confirmation and ID generation."
            ],
            counseling_bodies: {
                ACPC: "ACPC Counseling for B.Tech, B.Pharm, MBA, MCA",
                ACPDC: "ACPDC for Polytechnic Diploma Engineering",
                Physiotherapy_Committee: "Gujarat State Physiotherapy Committee for BPT",
                University_Merit: "Direct Merit Quota for BCA, BBA, B.Com, B.Sc, B.Des, etc."
            },
            scholarships: [
                {
                    name: "MYSY (Mukhyamantri Yuva Swavalamban Yojana)",
                    details: "Government tuition assistance up to 50% for eligible Gujarat students with 80+ percentile in 10+2 and family income below ₹6 LPA."
                },
                {
                    name: "Digital Gujarat Post-Matric Scholarships",
                    details: "Full or partial reimbursement for SC, ST, SEBC, OBC, and EWS students as per Gujarat norms."
                },
                {
                    name: "Sigma University Merit & Sports Scholarships",
                    details: "Tuition fee waivers for board toppers, top JEE/GUJCET rankers, and sports achievers."
                }
            ]
        },
        programs: [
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
                eligibility: "10+2 with Physics, Mathematics & Chemistry/CS min 45% (40% for reserved) + GUJCET or JEE Main.",
                admission_process: "ACPC Centralized Counseling / University Merit Quota",
                description: "Comprehensive engineering degree covering Data Structures, AI, Machine Learning, Cloud Computing, Cyber Security, and Full-Stack Development.",
                curriculum_highlights: "OOP (Java/C++), Operating Systems, Cloud Architecture, AI & Neural Networks, Full Stack Development.",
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
                eligibility: "10+2 PCM min 50% + GUJCET / JEE Main score.",
                admission_process: "ACPC Counseling / University Merit Quota",
                description: "Specialized engineering program in Deep Learning, NLP, Computer Vision, Robotics, and Generative AI.",
                curriculum_highlights: "Python & R, Linear Algebra, Machine Learning Algorithms, Deep Learning, Big Data Analytics.",
                career_roles: "AI Engineer, ML Specialist, Data Scientist, Prompt Engineer",
                seats: 60,
                is_popular: 1
            },
            {
                id: 3,
                code: "BTECH-MECH",
                name: "B.Tech Mechanical Engineering",
                category: "Engineering",
                department: "Faculty of Engineering & Technology",
                level: "Undergraduate",
                duration: "4 Years (8 Semesters)",
                annual_fee: 110000,
                fee_display: "₹1,10,000 / year",
                eligibility: "10+2 PCM min 45% + GUJCET / JEE Main.",
                admission_process: "ACPC Counseling / University Merit Quota",
                description: "Focusing on CAD/CAM design, thermodynamics, robotics, and automotive systems.",
                curriculum_highlights: "Thermodynamics, Fluid Mechanics, CAD/CAM Machining, Automobile Engineering.",
                career_roles: "Design Engineer, Production Engineer, Maintenance Engineer",
                seats: 60,
                is_popular: 0
            },
            {
                id: 4,
                code: "BTECH-CIVIL",
                name: "B.Tech Civil Engineering",
                category: "Engineering",
                department: "Faculty of Engineering & Technology",
                level: "Undergraduate",
                duration: "4 Years (8 Semesters)",
                annual_fee: 100000,
                fee_display: "₹1,00,000 / year",
                eligibility: "10+2 PCM min 45% + GUJCET / JEE Main.",
                admission_process: "ACPC Counseling / University Merit Quota",
                description: "Infrastructure engineering covering structural design, surveying, and smart construction.",
                curriculum_highlights: "Structural Analysis, Concrete Technology, Geotechnical Engineering, Transportation.",
                career_roles: "Structural Engineer, Site Engineer, Project Manager",
                seats: 60,
                is_popular: 0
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
                description: "Hands-on engineering workshop training in Computer, Mechanical, Electrical, and Civil engineering.",
                curriculum_highlights: "Engineering Workshop, Applied Mechanics, Basic Electrical & Electronics, CNC Machining.",
                career_roles: "Junior Engineer, Technical Supervisor, CAD Technician",
                seats: 120,
                is_popular: 1
            },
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
                eligibility: "10+2 in any stream (Science, Commerce, or Arts) with English.",
                admission_process: "Direct University Merit Admission",
                description: "Premier computer applications program teaching programming (Python, Java, C++), Web Technologies, Database Management, and Mobile Apps.",
                curriculum_highlights: "Python Programming, Java, Web Technologies (HTML/CSS/JS/Node), Database Management, Software Engineering.",
                career_roles: "Full Stack Developer, Software Programmer, Web Designer, Database Administrator, App Developer",
                seats: 120,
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
                eligibility: "BCA / B.Sc (CS/IT) / B.Com / B.A. with Mathematics at 10+2 or Graduation min 50% (45% reserved).",
                admission_process: "ACPC Counseling / University Merit",
                description: "Postgraduate mastery in enterprise software engineering, cloud microservices, and AI integrations.",
                curriculum_highlights: "Enterprise Java, MERN Stack, Machine Learning, Cloud Architecture, DevOps & Docker.",
                career_roles: "Senior Software Engineer, Solutions Architect, IT Consultant, Full Stack Lead",
                seats: 60,
                is_popular: 1
            },
            {
                id: 9,
                code: "BSC-CS",
                name: "B.Sc Computer Science / IT",
                category: "Computer",
                department: "Faculty of Computer Applications & IT",
                level: "Undergraduate",
                duration: "3 Years (6 Semesters)",
                annual_fee: 75000,
                fee_display: "₹75,000 / year",
                eligibility: "10+2 Science or Commerce with Mathematics / Statistics / Computer.",
                admission_process: "Direct University Merit Admission",
                description: "Foundational computer science degree focusing on algorithms, networks, and data analytics.",
                curriculum_highlights: "Data Structures, Algorithms, Linux Administration, Python for Data Science.",
                career_roles: "Programmer, Network Associate, Systems Administrator",
                seats: 60,
                is_popular: 0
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
                description: "Prepares future executives and leaders in Marketing, Finance, HR, and Entrepreneurship.",
                curriculum_highlights: "Principles of Management, Financial Accounting, Digital Marketing, Human Resource Management.",
                career_roles: "Business Development Executive, Marketing Specialist, HR Associate, Financial Analyst",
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
                eligibility: "Graduation in any discipline min 50% (45% for reserved) + CMAT / University Entrance.",
                admission_process: "ACPC Counseling / Direct Management Quota",
                description: "Flagship MBA program with dual specializations in Marketing, Finance, HR, Supply Chain, and Business Analytics.",
                curriculum_highlights: "Strategic Management, Corporate Finance, Consumer Behavior, Business Analytics, International Business.",
                career_roles: "Branch Manager, Product Manager, Investment Banker, Management Consultant, HR Manager",
                seats: 120,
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
                eligibility: "10+2 Commerce or Science with min 45%.",
                admission_process: "Merit Based Direct Admission",
                description: "Corporate accounting, taxation, GST, auditing, banking, and commercial jurisprudence.",
                curriculum_highlights: "Financial Accounting, Corporate Law, Direct & Indirect Tax, Auditing, Cost Management.",
                career_roles: "Corporate Accountant, Tax Consultant, Audit Assistant, Banking Executive",
                seats: 60,
                is_popular: 0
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
                eligibility: "10+2 with Physics & Chemistry + Math or Biology min 45% (40% reserved) + GUJCET.",
                admission_process: "ACPC Counseling / University Quota (PCI Approved)",
                description: "PCI approved degree in Pharmacology, Pharmaceutical Chemistry, Pharmacognosy, and Clinical Trials.",
                curriculum_highlights: "Pharmaceutics, Organic Chemistry, Pharmacology, Hospital Pharmacy, Drug Regulatory Affairs.",
                career_roles: "Registered Pharmacist, Drug Safety Officer, Quality Control Specialist, Clinical Research Associate",
                seats: 100,
                is_popular: 1
            },
            {
                id: 15,
                code: "DPHARM",
                name: "D.Pharm (Diploma in Pharmacy)",
                category: "Health",
                department: "Faculty of Pharmacy",
                level: "Diploma",
                duration: "2 Years",
                annual_fee: 70000,
                fee_display: "₹70,000 / year",
                eligibility: "10+2 with Physics, Chemistry & Biology or Mathematics.",
                admission_process: "ACPC Counseling / University Merit",
                description: "Foundation pharmacy diploma for retail community pharmacy and hospital drug dispensing.",
                curriculum_highlights: "Pharmaceutics, Pharmaceutical Chemistry, Pharmacognosy, Biochemistry.",
                career_roles: "Licensed Community Pharmacist, Hospital Dispensary Pharmacist, Medical Representative",
                seats: 60,
                is_popular: 0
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
                eligibility: "10+2 with Physics, Chemistry & Biology (PCB) min 45% (40% reserved).",
                admission_process: "Gujarat State Professional Physiotherapy Admission Committee / Merit Quota",
                description: "Clinical rehabilitation program with bedside hospital training, sports physiotherapy, and neurological rehab.",
                curriculum_highlights: "Anatomy & Physiology, Biomechanics, Exercise Therapy, Electrotherapy, Orthopedic & Neuro Rehab.",
                career_roles: "Consultant Physiotherapist, Sports Rehab Consultant, Hospital Therapist, Clinic Owner",
                seats: 50,
                is_popular: 1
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
            },
            {
                id: 18,
                code: "BSC-BIOTECH",
                name: "B.Sc Biotechnology",
                category: "Science",
                department: "Faculty of Science & Research",
                level: "Undergraduate",
                duration: "3 Years (6 Semesters)",
                annual_fee: 65000,
                fee_display: "₹65,000 / year",
                eligibility: "10+2 Science with Biology / Mathematics min 45%.",
                admission_process: "Direct Merit Based",
                description: "Modern biological sciences exploring genetic engineering, molecular biology, and biotechnology fermentation.",
                curriculum_highlights: "Molecular Biology, Genetic Engineering, Immunology, Tissue Culture.",
                career_roles: "Biotechnologist, Research Associate, Quality Analyst, Microbiologist",
                seats: 60,
                is_popular: 0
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
                eligibility: "10+2 any stream min 45% + Creative Portfolio / Aptitude evaluation.",
                admission_process: "Creative Portfolio Review & Interview",
                description: "Product design, UI/UX, graphic communications, and interior spatial design with industry studio projects.",
                curriculum_highlights: "Design Thinking, Sketching & Visualization, UI/UX Prototyping, Materials & Processes.",
                career_roles: "UI/UX Designer, Product Designer, Graphic Artist, Creative Art Director",
                seats: 40,
                is_popular: 1
            }
        ],
        hostel: {
            title: "On-Campus Student Residences (Boys & Girls Blocks)",
            description: "Separate safe and secure hostel blocks for boys and girls with 24x7 security, CCTV monitoring, and biometric access.",
            room_types_and_fees: [
                { type: "Non-AC 3 Sharing", fee: "₹65,000 / year" },
                { type: "Non-AC 2 Sharing", fee: "₹75,000 / year" },
                { type: "AC 2 Sharing", fee: "₹95,000 / year" }
            ],
            mess: "Includes 4 daily nutritious pure-vegetarian meals (Breakfast, Lunch, Evening Tea & Snacks, Dinner) prepared under strict hygiene standards.",
            amenities: [
                "High-speed Wi-Fi internet in all rooms",
                "RO purified drinking water and solar hot water systems",
                "Gymnasium, table tennis, and recreation rooms",
                "Laundry facilities & housekeeping",
                "24/7 security, CCTV monitoring, and resident wardens"
            ],
            rules: "Curfew time is strictly 9:00 PM. Visitors allowed only during visiting hours. Anti-ragging strictly enforced with zero tolerance."
        },
        transport: {
            title: "University Bus Transportation Network",
            fleet: "35+ GPS-tracked college buses",
            fee: "₹18,000 to ₹26,000 annually depending on route and distance.",
            routes: [
                { route_no: "R-01", area: "Vadodara Central Railway Station - Sayajigunj - Fatehgunj - Campus", departure: "7:45 AM" },
                { route_no: "R-02", area: "Manjalpur - Makarpura - Tarsali - Waghodia Crossing - Campus", departure: "7:50 AM" },
                { route_no: "R-03", area: "Alkapuri - Akota - Gotri - Subhanpura - Campus", departure: "7:40 AM" },
                { route_no: "R-04", area: "Karelibaug - Amit Nagar - VIP Road - Ajwa Road - Campus", departure: "8:00 AM" },
                { route_no: "R-05", area: "Halol Bus Station - Jarod - Campus", departure: "7:30 AM" },
                { route_no: "R-06", area: "Godhra - Kalol - Campus", departure: "7:15 AM" }
            ],
            safety: "Speed governors, GPS tracking, and experienced drivers on all routes."
        },
        placements: {
            rate: "88% campus placement rate",
            highest_package: "₹18.5 LPA",
            average_package: "₹4.8 LPA",
            recruiters_count: "250+ Corporate Partners",
            offers: "1,250+ Job Offers Generated",
            top_recruiters: [
                "TCS (Tata Consultancy Services)", "L&T", "Infosys", "Reliance Industries",
                "Sun Pharma", "Adani Group", "Alembic Pharmaceuticals", "Wipro",
                "Byju's", "Capgemini", "Polycab", "MG Motor", "Apollo Tyres", "Tata Motors"
            ]
        },
        facilities: {
            library: "Central Library holding 65,000+ volumes, IEEE/DELNET digital journals, 100+ digital terminals, open 8:00 AM to 8:00 PM.",
            labs: "100+ labs including NVIDIA GPU AI/ML Workstation Lab, CNC Machining, Pharmacology Labs, BSL-2 Microbiology Lab, and 1 Gbps Cisco network.",
            sports: "Turf cricket/football ground, floodlit basketball/volleyball courts, indoor badminton, fitness gymnasium.",
            medical: "On-campus Physiotherapy OPD clinic, resident doctor, 24/7 emergency ambulance, health camps.",
            cafeteria: "Hygienic multi-cuisine food court serving snacks, fresh juices, and meals at student prices.",
            events: "InnovateX National TechFest (hackathon & robo-wars), Spandan Annual Cultural Fest, Sports Olympiad."
        }
    };
}));
