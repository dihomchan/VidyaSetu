# VidyaSetu AI — AI for Everyone: Intelligence & Education

> **HACKFINITY'26 Submission** · Organized by **Kristu Jayanti Deemed to be University**
> An offline-ready, low-bandwidth, multi-disciplinary AI learning bridge built for rural and underserved students across India.

---

## 1. Problem Statement

Students in rural and underserved regions of India face structural barriers that restrict their learning far beyond basic textbooks:
- **Shortage of qualified subject mentors & career guidance** outside metro hubs.
- **Unreliable 2G/3G connectivity & strict daily mobile data caps**, making heavy web apps and video platforms unusable.
- **Shared family smartphones** where multiple siblings across different grades share a single device.
- **Language & resource gaps**, where English-only platforms and lab-dependent projects exclude students who learn best in their mother tongue using zero-cost household items.

## 2. Solution Overview

**VidyaSetu AI** (*Vidya* = Knowledge, *Setu* = Bridge) is a zero-framework, pure **HTML5 + CSS3 + Vanilla JavaScript (ES6+)** progressive learning platform engineered to load fast over slow 2G/3G links (~79 KB gzipped total across all 4 core source files) and operate reliably even completely offline.

It dynamically adapts its curriculum, AI Socratic Mentor tone, zero-cost projects, and Indian career pathways to the student's **academic level**, **stream interest**, **preferred Indian language**, and **available physical resources**.

---

## 3. Indian Education System Alignment (NEP 2020 / NCERT / UGC)

| Stage | Target Audience | Alignment | Pedagogical Focus |
|---|---|---|---|
| **Primary School** | Classes 1–5 | NEP 2020 Foundational & Preparatory | Storytelling, kitchen science, drawing with natural pigments, foundational numeracy, and play-way movement games |
| **Secondary & Sr. Secondary** | Classes 6–12 | NCERT / CBSE / State Boards | Conceptual clarity, board exam readiness, SHG/UPI financial literacy, Kabaddi/athletics strategy, and stream discovery |
| **University & Vocational** | UG / Diploma / ITI | UGC / AICTE / NSDC | Applied Agri-IoT, unit economics, oral history archiving, solar microgrids, sports physiology, and portfolio readiness |

---

## 4. Five Core Curriculum Streams (45 Structured Modules)

Every stream has dedicated modules across Primary, Secondary, and University levels—each with core concepts, an everyday Indian analogy, a low-cost hands-on activity, and an interactive 2-question concept check quiz:

1. **Arts & Humanities:** Oral folk storytelling, Warli/Kolam natural pigments, Panchayati Raj & RTI, Freedom movement primary sources, GI-tag craft archiving, vernacular journalism.
2. **Commerce & Entrepreneurship:** Needs vs wants, rural haat economics, dairy/tea stall profit & loss, UPI fraud protection & SHG vs moneylender interest, ONDC & WhatsApp commerce, Udyam MSME & Mudra loans.
3. **Science:** Kitchen turmeric pH indicator, seed sprouting, buoyancy & sand water filtering, photosynthesis & soil nitrogen, steel-spoon optics, biogas digestion, TDS & water hardness testing.
4. **Engineering & Technology:** Paper algorithms & logic loops, folded paper truss bridges, Boolean gates, Ohm's Law water-level tank alarm, gravity bottle drip irrigation, offline-first systems, solar sizing & Agri-IoT.
5. **Sports & Physical Education:** Animal-walk warmups, Kho-Kho & Lagori, Kabaddi baulk/bonus tactics, sprint & cricket biomechanics, ₹50/day budget protein nutrition (soya/chana), NSNIS periodization & SAI pathways.

---

## 5. Key Functional Features

- **Low-Resource & Rural Accessibility Mode:**
  - **Data-Saver Toggle:** Switches to an ultra-lightweight, text-and-SVG-first mode, disables transitions/shadows, compacts card spacing, and tracks estimated data saved (KB/MB).
  - **Offline Lesson Pack Simulator:** Download individual lessons or entire stream packs into `localStorage`, then flip the navbar **Offline Mode** switch to test honest offline gating—cached packs and quizzes remain 100% functional with zero network.
  - **Multilingual UI & AI Adaptation:** Supports **English, हिन्दी (Hindi), தமிழ் (Tamil), ಕನ್ನಡ (Kannada), മലയാളം (Malayalam), and বাংলা (Bengali)** across UI controls and mentor responses.
  - **Shared-Device Student Profiles:** Siblings sharing one phone (`Aarav`, `Meera`, `Karthik`, or custom profiles) maintain isolated progress, language, cached packs, and optional 4-digit PIN locks in `localStorage`.
- **Interactive Multi-Disciplinary AI Mentor (Socratic Tutor):**
  - Tailors tone, analogies, and difficulty to the student's **Education Stage × Stream × Language**.
  - **4 Smart Prompt Chips:** Daily-life village example, interactive inline quiz, zero-cost practical project, and Indian career/scholarship paths.
  - **Dual-Mode API + Fallback Architecture:** Includes a safe placeholder `const GEMINI_API_KEY = "";` plus a runtime **Settings Modal** (`localStorage`) where judges can optionally paste a Gemini API key, backed by a comprehensive **Offline Socratic Engine** that works seamlessly with zero internet or API keys.
- **Zero-Cost Practical Project Generator ("Resource-Aware Lab"):**
  - Students check off resources they actually own (*Smartphone only, Pen & Paper, Household/Kitchen items, Local field/ground, Basic Internet, Scrap/Cardboard/Wire*).
  - Generates tailored ₹0 projects (e.g., *Turmeric Soil pH Test*, *Water-Level Indicator*, *Dairy/Stall P&L Audit*, *20-Minute Kabaddi Agility Drill*, *Folk-Story Audio Script*) and awards badges to the **Student Skill Portfolio**.
- **Curiosity Explorer & Career Roadmap:**
  - 4-question *"Discover Your Hidden Talent"* quiz recommending cross-disciplinary blends (e.g., *Sports + Science = Sports Physiotherapy & Nutrition*, *Arts + Engineering = Vernacular UI/UX Design*).
  - Visual 4-stage Indian career timeline covering **CUET, JEE, NEET, NID/UCEED, ITI/Polytechnic, SAI/NSNIS**, and government scholarships (**NSP, AICTE Pragati, PMMY Mudra, Khelo India**).
- **Hackathon Judge Demo Dashboard / Impact View:**
  - Includes 1-click judge demo presets, measured client footprint metrics, NEP 2020 alignment matrix, dual-mode architecture flow, and live household multi-profile analytics.

---

## 6. Architecture & File Structure

```text
VidyaSetu/
├── index.html      # Semantic HTML5 shell, accessible tabs, modals & inline SVG icons
├── styles.css      # Sunlit paper-and-ink CSS3 design system + Data-Saver & Offline modes
├── data.js         # 45 curriculum modules, 6-language i18n, 12 ₹0 projects, blends & roadmaps
├── app.js          # ES6+ controller, LocalStorage multi-profile vault, Offline & Gemini Socratic AI
├── .gitignore      # Ignores OS/editor files and local .env secrets
└── README.md       # HACKFINITY'26 submission documentation
```

### Measured Bundle Footprint
- `index.html`: ~34.1 KB raw (~8.2 KB gzipped)
- `styles.css`: ~36.6 KB raw (~6.1 KB gzipped)
- `data.js`: ~146.2 KB raw (~46.3 KB gzipped)
- `app.js`: ~81.9 KB raw (~18.3 KB gzipped)
- **Total:** **~298.9 KB raw / ~78.9 KB gzipped** with **zero external framework or font dependencies**.

---

## 7. How to Run Locally

Because VidyaSetu AI uses pure HTML5, CSS3, and ES6+ with zero build steps or external dependencies:

1. **Direct Browser Open:** Open `index.html` directly in Chrome, Edge, Firefox, or any mobile browser.
2. **Or Serve via Local HTTP Server:**
   ```bash
   # Using Python
   python -m http.server 8080

   # Or using Node.js
   npx serve .
   ```
   Then visit `http://localhost:8080`.
3. *(Optional for Live Gemini API)* Click the **Settings (gear)** button in the top-right bar and paste your own Gemini API key into runtime `localStorage`. Leave blank to experience the built-in **Offline Socratic Engine**.
