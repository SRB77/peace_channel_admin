# Peace Channel Admin — Detailed Task-by-Task To-Do

> Complete these tasks **one after another** in order. Once every checkbox below is complete, the full Peace Channel Admin dashboard (matching `https://peacechannel.nititechnologies.in/` dot-to-dot) will be finished and verified.
>
> Reference plan: [`plan.md`](./plan.md)

---

## Task 1: Project Setup & Required Packages
- [x] Scaffold React application with Vite in `peace_channel_admin`
- [x] Remove unnecessary Vite boilerplate (`src/App.css`, `src/assets/`, `public/favicon.svg`, `public/icons.svg`, default counter)
- [x] Rename `package.json` project name to `peace-channel-admin`
- [x] Verify baseline clean production build (`npm run build`)
- [x] Install all required runtime packages:
  - [x] `react-router-dom` (`^7.18.8`) — client-side routing for all 9 pages
  - [x] `firebase` (`^13.5.1`) — Auth, Cloud Firestore, and Cloud Storage
  - [x] `lucide-react` (`^1.94.0`) — exact outline icons for sidebar, topbar, search, upload, star, and delete buttons
  - [x] `chart.js` (`^4.6.3`) + `react-chartjs-2` (`^6.0.2`) — **Gender-wise** donut chart & **Number of Events Type-Wise** bar chart
  - [x] `react-toastify` (`^11.2.0`) — toast notifications
  - [x] `react-google-recaptcha` (`^3.1.0`) — Google reCAPTCHA v2 checkbox on Login page
  - [x] `xlsx` (`^0.18.5`) — **Download XLSX** export
  - [x] `jspdf` (`^4.2.1`) + `jspdf-autotable` (`^5.0.9`) — **Download PDF** export

---

## Task 2: Configure `.gitignore` & Environment Files
- [x] Update `.gitignore` to ensure the following are excluded from Git:
  - [x] `node_modules/`
  - [x] `dist/` and `dist-ssr/`
  - [x] `.env`, `.env.local`, `.env.*.local` (never commit secrets)
  - [x] `*.local`, logs (`*.log`, `npm-debug.log*`, `yarn-debug.log*`, `pnpm-debug.log*`)
  - [x] Editor & OS files (`.vscode/*`, `!.vscode/extensions.json`, `.idea`, `.DS_Store`, `*.sw?`)
  - [x] Firebase local debug/cache files (`.firebase/`, `firebase-debug.log*`, `firestore-debug.log*`, `ui-debug.log*`)
- [x] Create `.env.example` documenting required variable names (empty values only):
  - [x] `VITE_FIREBASE_API_KEY=`
  - [x] `VITE_FIREBASE_AUTH_DOMAIN=`
  - [x] `VITE_FIREBASE_PROJECT_ID=`
  - [x] `VITE_FIREBASE_STORAGE_BUCKET=`
  - [x] `VITE_FIREBASE_MESSAGING_SENDER_ID=`
  - [x] `VITE_FIREBASE_APP_ID=`
  - [x] `VITE_RECAPTCHA_SITE_KEY=`

---

## Task 3: Create Project Folder Structure
- [x] Create all folders under `src/` with clear responsibilities:
  - [x] `src/config/` — Firebase initialization (`firebase.js`)
  - [x] `src/constants/` — static domain constants (`eventTypes.js`)
  - [x] `src/context/` — React context providers (`AuthContext.jsx`)
  - [x] `src/components/auth/` — route guard (`ProtectedRoute.jsx`)
  - [x] `src/components/layout/` — persistent admin shell (`AdminLayout.jsx`, `Sidebar.jsx`, `Topbar.jsx`)
  - [x] `src/components/common/` — shared UI components (`PeaceChannelLogo.jsx`, `WaveBackground.jsx`, `StatCard.jsx`, `ExportButtons.jsx`, `ConfirmModal.jsx`, `Loader.jsx`)
  - [x] `src/pages/` — the 9 application pages (`Login.jsx`, `Home.jsx`, `Users.jsx`, `Circulars.jsx`, `Events.jsx`, `SuccessStories.jsx`, `Researches.jsx`, `Internships.jsx`, `Helpdesk.jsx`)
  - [x] `src/services/` — Firestore & Storage service layer (`authService.js`, `usersService.js`, `circularsService.js`, `eventsService.js`, `successStoriesService.js`, `researchesService.js`, `internshipsService.js`, `helpdeskService.js`)
  - [x] `src/utils/` — reusable helpers (`exportUtils.js`, `validators.js`, `formatters.js`)

---

## Task 4: Fonts, Design Tokens & Global CSS
- [x] Update `index.html`:
  - [x] Add Google Fonts stylesheet for `Roboto` (400, 500, 700), `Poppins` (400, 500, 600, 700), `Lato` (400, 700), and `Roboto Condensed` (400, 700)
  - [x] Keep title as `Peace Channel Admin`
- [x] Build `src/index.css` with exact CSS custom properties (`:root`) matching the reference site:
  - [x] Page & surface colors: `--bg-page: #f4f5f8`, `--bg-surface: #ffffff`, `--bg-sidebar: #000000`, `--bg-sidebar-active: linear-gradient(90deg, #1a1a1a, #3a3a3a)`
  - [x] Brand & button colors: `--color-primary: #1a2a36`, `--color-heading: #2b3a4a`, `--color-auth-panel: #33415c`, `--color-auth-wave: #c8dbff`, `--color-brand-blue: #0783de`, `--color-export-green: #3fb68b`, `--color-active-bg: #e6fffa`, `--color-active-border: #14b8a6`, `--color-btn-disabled: #a6a6a6`
  - [x] Chart colors: `--color-chart-pink: #ec008c`, `--color-chart-blue: #0066b3`, `--color-chart-bar-fill: rgba(54, 162, 235, 0.38)`
  - [x] Border, text & error tokens: `--border-default: #e5e7eb`, `--border-input: #c6c6c6`, `--text-primary: #252525`, `--text-muted: #6b7280`, `--color-error: #ff0000`
  - [x] Shared base styles for rounded cards, bordered data tables, pill badges, icon circles, inputs, focus rings (`#0783de`), and responsive breakpoints

---

## Task 5: Firebase Config, Constants & Utility Helpers
- [x] Create `src/config/firebase.js`:
  - [x] Initialize Firebase app using `import.meta.env.VITE_FIREBASE_*`
  - [x] Export `auth` (`getAuth`), `db` (`getFirestore`), `storage` (`getStorage`), and an `isFirebaseConfigured` flag so the UI handles missing `.env.local` gracefully
- [x] Create `src/constants/eventTypes.js`:
  - [x] Export the exact 8 Peace Channel event types in order: `Peace Club`, `Inter Faith Meet`, `Peace Retreat`, `Peace Knit`, `Women Peace Builders`, `Peace Villages`, `Peer Mediation`, `Teachers For Peace`
- [x] Create `src/utils/validators.js`:
  - [x] Email format validator, non-empty password validator, circular file validator (only Image `image/*` or PDF `application/pdf`)
- [x] Create `src/utils/formatters.js`:
  - [x] Ordinal date formatter (e.g., `8th February, 2026`, `22nd June, 2025`, `1st December, 2026`)
  - [x] Default month start/end helpers for `/events` filter bar
- [x] Create `src/utils/exportUtils.js`:
  - [x] `exportToXLSX(rows, columns, fileName)` using `xlsx`
  - [x] `exportToPDF(rows, columns, title, fileName)` using `jspdf` + `jspdf-autotable`

---

## Task 6: Shared Visual Components (Logo, Waves, Modals, Buttons)
- [x] Create `src/components/common/PeaceChannelLogo.jsx`:
  - [x] `variant="banner"` for Login screen (`224×70px` `#0783de` rectangle, circular dove/seal emblem on left, stacked white **`PEACE`** / **`CHANNEL`** on right)
  - [x] `variant="sidebar"` for black sidebar (circular seal emblem + stacked white **`PEACE`** / **`CHANNEL`**)
- [x] Create `src/components/common/WaveBackground.jsx`:
  - [x] Flowing thin `#c8dbff` SVG wave lines on `#33415c` background matching the Login right panel
- [x] Create `src/components/common/StatCard.jsx`:
  - [x] White rounded KPI card with title, bold count, and faint light-gray outline SVG icon on right
- [x] Create `src/components/common/ExportButtons.jsx`:
  - [x] **`Download XLSX`** (green outline button) + **`Download PDF`** (solid `#3fb68b` button)
- [x] Create `src/components/common/ConfirmModal.jsx`:
  - [x] Reusable confirmation dialog for Delete actions on `/internships` and `/helpdesk`
- [x] Create `src/components/common/Loader.jsx`:
  - [x] Centered loading spinner matching `#1a2a36` / `#0783de`

---

## Task 7: Authentication Service, Context & Route Guard
- [x] Create `src/services/authService.js`:
  - [x] `loginAdmin(email, password)` using Firebase `signInWithEmailAndPassword`
  - [x] `fetchAdminProfile(uid)` from Firestore `admins/{uid}` verifying `active === true`
  - [x] `logoutAdmin()` using Firebase `signOut`
- [x] Create `src/context/AuthContext.jsx`:
  - [x] Track `user`, `adminProfile`, `loading` state via `onAuthStateChanged`
  - [x] Expose `login`, `logout`, `isAuthenticated`
- [x] Create `src/components/auth/ProtectedRoute.jsx`:
  - [x] Show `Loader` while auth state initializes
  - [x] Redirect unauthenticated users to `/`

---

## Task 8: Login Page (`/`) — Dot-to-Dot Match
- [x] Build `src/pages/Login.jsx`:
  - [x] Full-height `#f4f5f8` wrapper with centered 2-column split card (equal height on desktop, stacked on mobile)
  - [x] Left white card (`20px` radius): `PeaceChannelLogo` (`banner`), **`LOGIN`**, **`Welcome back, please enter the below fields`**, **`Email ID`** input, **`Password`** input, centered Google reCAPTCHA v2 checkbox (rendered when `VITE_RECAPTCHA_SITE_KEY` is configured), full-width `#1a2a36` **`Log In`** button
  - [x] Right decorative panel (`20px` radius): `WaveBackground` (`#33415c` + `#c8dbff` waves)
  - [x] Red inline validation errors (`.validateErrorTxt`) + `react-toastify` error/success feedback
  - [x] Redirect authenticated user to `/home`

---

## Task 9: Persistent Admin Shell (Black Sidebar + White Topbar)
- [x] Build `src/components/layout/Sidebar.jsx`:
  - [x] Solid `#000000` background (`~240px` wide on desktop, slide-over drawer on mobile)
  - [x] Top `PeaceChannelLogo` (`sidebar`) + divider line
  - [x] Exact 8 nav items with `lucide-react` icons & active gradient pill:
    1. `Home` → `/home` (`Home`)
    2. `Users` → `/users` (`User`)
    3. `Circulars` → `/circulars` (`Pencil`)
    4. `Events` → `/events` (`CalendarCheck`)
    5. `Success Stories` → `/success-stories` (`MessageSquareQuote`)
    6. `Researches` → `/researches` (`SquareCheck`)
    7. `Internships` → `/internships` (`GraduationCap`)
    8. `Helpdesk` → `/helpdesk` (`CircleHelp`)
  - [x] Bottom divider + **`Logout`** (`LogOut` icon)
- [x] Build `src/components/layout/Topbar.jsx`:
  - [x] White `#ffffff` bar with bottom border `#e5e7eb`
  - [x] Left: circular avatar, **`Hi, {firstName}`**, **`{role}`** (`Super Admin`)
  - [x] Right: 3 circular icon buttons — **Share** (`Share2`), **Home** (`Home`), **Logout** (`LogOut`)
  - [x] Mobile hamburger menu toggle
- [x] Build `src/components/layout/AdminLayout.jsx`:
  - [x] Combines `Sidebar` + `Topbar` + `#f4f5f8` scrollable main content container with `<Outlet />`

---

## Task 10: Dashboard / Home Page (`/home`)
- [x] Build `src/pages/Home.jsx`:
  - [x] Heading: **`Dashboard`**
  - [x] Top row of 3 `StatCard` KPIs:
    - [x] **`Total Users`** (live count + group outline icon)
    - [x] **`Active Users`** (live active count + starred users outline icon)
    - [x] **`Helpdesk`** (live count + thumbs-up/down outline icon)
  - [x] Heading: **`Recent Stats`**
  - [x] 2-column chart row:
    - [x] Left (~30%): Chart.js **Doughnut** chart (`#ec008c` Female, `#0066b3` Male, white center cutout) with centered bold **`Gender-wise`** label
    - [x] Right (~70%): Chart.js **Bar** chart with legend **`Number of Events Type-Wise`**, Y-axis `0–25` (step `5`), angled X-axis labels for all 8 event types

---

## Task 11: Users Page (`/users`)
- [x] Create `src/services/usersService.js`: fetch all users, search filter, toggle `status` (`active`/`inactive`), toggle `starred`
- [x] Build `src/pages/Users.jsx`:
  - [x] Heading: **`Users`**
  - [x] White card with full-width search bar (`Search by Name / Email / Phone Number`) + dark navy search button (`Search` icon)
  - [x] Bordered table with exact columns: `Sl No.` (with radio/circle ring) | `Photo` | `Full Name` | `Email` | `Phone Number` | `Actions`
  - [x] **`Active`** / **`Inactive`** teal-outlined pill toggle button + circular **`Star`** icon button

---

## Task 12: Circulars Page (`/circulars`)
- [x] Create `src/services/circularsService.js`: list circulars, upload Image/PDF to Firebase Storage (`circulars/`), save record to Firestore
- [x] Build `src/pages/Circulars.jsx`:
  - [x] Heading: **`Add Circulars`**
  - [x] **`Circular Title`** input (`Enter Circular Title`)
  - [x] **`Circular File`** upload control (`Select File (Only Image/PDF allowed)`) with `Upload` icon & selected filename preview
  - [x] Full-width **`Submit`** button (`#a6a6a6` disabled when incomplete; `#1a2a36` active)
  - [x] Heading: **`View Circulars`**
  - [x] White card with bordered table: `Sl No.` | `Title` | `Date` | `Files`

---

## Task 13: Events Page (`/events`)
- [x] Create `src/services/eventsService.js`: list & filter events by `From` date, `To` date, and `Event Type`
- [x] Build `src/pages/Events.jsx`:
  - [x] Header row: **`Events`** + `ExportButtons` (`Download XLSX` / `Download PDF`)
  - [x] Filter bar: `From:` date picker, `To:` date picker, `All Events` dropdown (with all 8 event types), dark navy search button
  - [x] Centered **`EVENTS SUMMARY`** banner row inside table container
  - [x] Bordered table with exact columns: `Sl. No.` | `Photo` | `Event Name` | `Event Type` | `Description` | `Date` | `Venue` | `Action`

---

## Task 14: Success Stories, Researches, Internships & Helpdesk Pages
- [x] **Success Stories (`/success-stories`)**
  - [x] Create `src/services/successStoriesService.js`
  - [x] Build `src/pages/SuccessStories.jsx`: heading **`Success Stories`** + `ExportButtons` + table columns: `Sl No.` | `Title` | `Introduction` | `Background Story` | `Intervention` | `Transformation` | `Conclusion` | `Actions`
- [x] **Researches (`/researches`)**
  - [x] Create `src/services/researchesService.js`
  - [x] Build `src/pages/Researches.jsx`: heading **`Researches`** + `ExportButtons` + table columns: `Sl No.` | `Research Title` | `Book Name` | `Author's Name` | `Published By` | `Year of Publication` | `Submitted By` | `Actions`
- [x] **Internships (`/internships`)**
  - [x] Create `src/services/internshipsService.js` (list + delete)
  - [x] Build `src/pages/Internships.jsx`: heading **`Internships & Volunteer`** + `ExportButtons` + table columns: `Sl No.` | `Full Name` | `Phone` | `Education` | `Area of Interest` | `Competency` | `Duration (in days)` | `Address` | `Actions` (circular trash icon + `ConfirmModal`)
- [x] **Helpdesk (`/helpdesk`)**
  - [x] Create `src/services/helpdeskService.js` (list + delete)
  - [x] Build `src/pages/Helpdesk.jsx`: heading **`Helpdesk`** + table columns: `Sl No.` | `Full Name` | `Message` | `Email` | `Phone` | `Date` | `Delete` (circular trash icon + `ConfirmModal`)

---

## Task 15: Wire Routing & App Entry Point
- [x] Update `src/main.jsx`: wrap `<App />` with `BrowserRouter`, `AuthProvider`, and `<ToastContainer position="top-right" autoClose={3000} />` (importing `react-toastify/dist/ReactToastify.css`)
- [x] Update `src/App.jsx`:
  - [x] `/` → `Login`
  - [x] Protected `AdminLayout` wrapping `/home`, `/users`, `/circulars`, `/events`, `/success-stories`, `/researches`, `/internships`, `/helpdesk`
  - [x] `*` → fallback redirect to `/`

---

## Task 16: Final Verification & Polish
- [x] Run `npm run lint` and resolve any warnings/errors
- [x] Run `npm run build` and verify clean production bundle
- [ ] Start dev server and visually verify Login + all 8 sidebar pages side-by-side against the reference screenshots
- [x] Add `firestore.rules` & `storage.rules` templates (default deny, active admin check)
- [ ] Confirm `.env.local` is never committed and README explains local setup
