# Engineering OS – The Ultimate AI-Powered Student Super App

Engineering OS is a responsive, cross-platform (Web, Mobile-first) digital companion designed specifically for engineering students. It integrates learning, productivity, 3D simulation, AI tutoring, career preparation, and campus trade into one workspace.

The user interface follows modern, high-fidelity design standards, combining **Glassmorphism**, **Material Design 3 elements**, custom CSS gradients, AMOLED/Dark/Light theme toggle controls, and 60FPS fluid micro-animations.

---

## 🛠️ Technology Stack

1. **Core Architecture**:
   - **React 18** (Functional components with hooks)
   - **TypeScript** (Strong typing and contract enforcement)
   - **Vite** (Next-generation high-speed frontend bundler)
2. **3D Rendering & WebGL**:
   - **Three.js** (Dynamic 3D gear mesh rendering, lighting, material reflections, and camera orbit interactions)
3. **Styling & Theme Engine**:
   - **Vanilla CSS3 variables** supporting dynamic theme cycling (Light Mode ☀️, Dark Mode 🌙, and AMOLED Mode 🕶️).
   - Responsive design adapted using CSS Grid and Flexbox layouts.
4. **Icons**:
   - **Lucide React** (Vector icons)
5. **Integrations**:
   - **Google Identity Services SDK** (Official Google account popup auth & client-side JWT token decoding)
   - **Stripe API schemas** (Mock billing endpoints & checkouts)

---

## 🚀 Core Modules & Features

### 1. 🛡️ Authentication Gate (`LoginView.tsx`)
*   **Google OAuth**: Authentic sign-in flow rendering the official blue button, fetching and decoding Google profile payloads to synchronize student details.
*   **Email OTP**: Password login backed by a 4-digit OTP code verification. Displays a clear message box prompting the mock bypass code (`2026`).
*   **Sign-Out Option**: Interactive sign-out capability located at the base of the Profile sidebar drawer to clear active sessions.

### 2. 📊 Student Dashboard (`DashboardView.tsx`)
*   **Attendance Predictor**: Smart calculator showing required attendance margins. Enter target percentages and active skips to calculate exactly how many classes you can safety skip.
*   **Academic Tracker**: CGPA scale gauges and automated credit-hour progression indicators.
*   **Daily Agenda**: Dynamic schedule lists showing room numbers, course levels, and current times.

### 3. 🧠 AI Tutor & Copilot Hub (`AITutorView.tsx`)
*   **AI Study Buddy**: Context-aware chatbot supporting multi-language queries (English, Telugu, Hindi, Tamil) with streamed output typing.
*   **Lecture Recorder**: Audio recorder rendering fluid waveform canvas lines. Generates structural speaker transcripts and exports them to notes.
*   **Whiteboard OCR**: Scans hand-drawn integrals, analog filters, and voltage dividers to parse them into LaTeX formats and components checklists.
*   **Formula Sheets**: Searchable reference sheet containing complex formulas and memory trick derivations.
*   **Adaptive Quizzes**: Generates multiple-choice quizzes (Control Systems, VLSI) where user performance dynamically recalculates standings on the **Campus Leaderboard**.

### 4. ⚙️ 3D AR Labs (`LabAssistantView.tsx`)
*   **Ohm's Law Circuit (2D)**: Live closed-loop DC circuit simulation with moving electron particles, voltage controllers, resistor values, and light emitter indicators.
*   **3D Gear Ratio (WebGL)**: Dynamic 3D gear train mesh assembly. Users can click and drag to rotate the model. Change driver/driven teeth counts and motor RPM to dynamically compute speed reduction ratios and torque multipliers.
*   **Viva Flashcards**: Interactive cards with AI answer keys to practice mock interviews.

### 5. 📂 Project Workspace (`ProjectsView.tsx`)
*   **Kanban Board**: Drag-and-drop workflow status columns (Todo, In-Progress, QA, Done) to manage engineering sprints.
*   **Hardware Calculator**: Resistor color code solver, LED series resistor calculator, and 555 astable timer frequency solver.
*   **README Builder**: Automated setup form generating styled markdown documentation for project repositories.

### 6. 💼 Career GPS & IDE (`CareerView.tsx`)
*   **Compiler Terminal**: Multi-language code editor (JavaScript, Python, C++) with a simulated compilation logs window.
*   **ATS Resume Evaluator**: Rates resumes out of 100, checking structure, formatting, and industry keywords.
*   **AI Interview Coach**: Dynamic chat simulating technical screening questions.

### 7. 🤝 Campus Hub (`CampusView.tsx`)
*   **Lost & Found**: Active campus bulletin ledger where users report items.
*   **Book Exchange**: Secondary market platform cataloging engineering text-books for student swaps.

### 8. ⚙️ System Panel (`AdminView.tsx`)
*   **Developer API Specs**: Documentation containing FastAPI request/response payloads for JWT Auth, Whisper audio diaries, PaddleOCR whiteboard scans, and Stripe webhooks.
*   **Token Metrics**: Visual charts highlighting API expenditure and token volumes.
*   **Moderation Panel**: Simple subjects registrar adding courses to study sheets.

---

## 📁 Repository Structure

```text
├── index.html                  # Main entry page, loads Google client scripts
├── src/
│   ├── main.tsx                # Mounts App component to DOM root
│   ├── App.tsx                 # Core router, checks user authentication state
│   ├── index.css               # Global stylesheets, CSS vars, and keyframes
│   ├── context/
│   │   └── AppContext.tsx      # Handles active tabs, user state, and leaderboard
│   ├── components/
│   │   ├── Navbar.tsx          # Top header navigation & XP gauges
│   │   └── Sidebar.tsx         # Side profile drawer & event calendars
│   └── views/                  # Core modules
│       ├── LoginView.tsx       # Auth card & Google login SDK
│       ├── DashboardView.tsx   # GPA indicators & attendance models
│       ├── AITutorView.tsx     # Chatbot, recorders, OCR & quizzes
│       ├── LabAssistantView.tsx# WebGL 3D gears & DC circuits
│       ├── ProjectsView.tsx    # Kanbans, hardware calculators & markdowns
│       ├── CareerView.tsx      # IDE code execution, resume scoring, mock chats
│       ├── CampusView.tsx      # Bulletins & exchange ledgers
│       └── AdminView.tsx       # Token graphs & REST specs
```

---

## ⚡ Setup & Development Guidelines

1.  **Clone & Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Start Local Dev Server**:
    ```bash
    npm run dev
    ```
    *Open the hosted application at `http://localhost:5173/`.*

3.  **Create Production Bundle Build**:
    ```bash
    npm run build
    ```
