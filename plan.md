# Peace Channel Admin — Project Plan

> Reference site: `https://peacechannel.nititechnologies.in/`  
> Verified from: Live Login screen + all 8 authenticated dashboard screenshots  
> Stack: **React.js (Vite)** + **Firebase (Auth, Firestore, Storage)** + **React Router** + **Chart.js**

---

## 1. Current Setup Status

- [x] Vite + React scaffolded (`react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `oxlint`)
- [x] Boilerplate cleaned (`src/App.css`, `src/assets/`, `public/favicon.svg`, `public/icons.svg`, default counter removed)
- [x] Minimal reset in `src/index.css`, clean `src/App.jsx`, `index.html` title set to **Peace Channel Admin**
- [x] Clean production build verified (`npm run build`)

---

## 2. Packages to Install (Phase 1)

| Package | Purpose |
| :--- | :--- |
| `react-router-dom` | Routing for `/`, `/home`, `/users`, `/circulars`, `/events`, `/success-stories`, `/researches`, `/internships`, `/helpdesk` |
| `firebase` | Firebase Authentication, Cloud Firestore, and Cloud Storage |
| `lucide-react` | Outline icons matching the reference sidebar, topbar, search, upload, star, and delete buttons |
| `chart.js` + `react-chartjs-2` | Exact match for the **Gender-wise** donut chart and **Number of Events Type-Wise** bar chart |
| `react-toastify` | Toast notifications (matches reference site's `.Toastify` container) |
| `react-google-recaptcha` | Google reCAPTCHA v2 checkbox on the Login screen |
| `xlsx` | **Download XLSX** button export on Events, Success Stories, Researches, Internships & Volunteer |
| `jspdf` + `jspdf-autotable` | **Download PDF** button export on Events, Success Stories, Researches, Internships & Volunteer |

---

## 3. Fonts & Visual Design System (Exact Reference Match)

### Fonts (via Google Fonts in `index.html`)
Observed in reference stylesheet (`/assets/index-BqSVb6YR.css`):
- **`Roboto`** (400, 500, 700) — Primary UI, login screen, form inputs, labels, table body
- **`Poppins`** (400, 500, 600, 700) — Brand display / headings accent
- **`Lato`** (400, 700) — Available secondary sans-serif
- **`Roboto Condensed`** (400, 700) — Compact labels / table headers where needed

### Color Palette
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-page` | `#f4f5f8` | Main content area & login page background |
| `--bg-surface` | `#ffffff` | Topbar, cards, tables, login card, inputs |
| `--bg-sidebar` | `#000000` | Fixed left sidebar background |
| `--bg-sidebar-active` | `linear-gradient(90deg, #1a1a1a, #3a3a3a)` | Active sidebar menu pill |
| `--border-sidebar` | `#222222` | Subtle horizontal dividers under logo and above Logout |
| `--color-primary` | `#1a2a36` | Primary dark navy buttons (`Log In`, search icon buttons) |
| `--color-heading` | `#2b3a4a` | Page headings (`Dashboard`, `Users`, `Events`, etc.) & `Hi, Anto` |
| `--color-auth-panel` | `#33415c` | Right decorative panel on Login screen |
| `--color-auth-wave` | `#c8dbff` | Thin flowing SVG wave lines on Login right panel |
| `--color-brand-blue` | `#0783de` | Peace Channel banner blue, input focus border |
| `--color-export-green` | `#3fb68b` | `Download PDF` fill & `Download XLSX` border/text |
| `--color-active-bg` | `#e6fffa` | `Active` user status pill background |
| `--color-active-border` | `#14b8a6` | `Active` user status pill border & text |
| `--color-btn-disabled` | `#a6a6a6` | Disabled/empty `Submit` button on Circulars |
| `--color-chart-pink` | `#ec008c` | Donut chart Female segment |
| `--color-chart-blue` | `#0066b3` | Donut chart Male segment & bar chart border |
| `--color-chart-bar-fill` | `rgba(54, 162, 235, 0.38)` | Bar chart fill (`Number of Events Type-Wise`) |
| `--border-default` | `#e5e7eb` | Card borders, table gridlines, topbar bottom border |
| `--border-input` | `#c6c6c6` | Form input borders |
| `--text-primary` | `#252525` | Headings & primary text |
| `--text-muted` | `#6b7280` | Role subtitle (`Super Admin`), placeholders |
| `--color-error` | `#ff0000` | Inline form validation errors |

### Logo Replication (`src/components/common/PeaceChannelLogo.jsx`)
- Circular **Peace Channel** seal/dove emblem: deep blue outer ring with curved white motto (`"Be a Channel of Peace • Love Peace • Make Peace • Give Peace"`), gold/blue dove & peace hands center emblem.
- Two variants:
  - `variant="banner"` (Login screen): Bright blue rectangle (`224×70px`) with circular emblem on the left and stacked white uppercase **`PEACE`** / **`CHANNEL`** on the right.
  - `variant="sidebar"` (Admin sidebar): Circular emblem on transparent/black background next to stacked white uppercase **`PEACE`** / **`CHANNEL`**.
- (Can also be swapped seamlessly with an uploaded PNG/JPG asset in `src/assets/` whenever desired.)

---

## 4. Exact Application Layout & Sidebar Icons

### A. Left Sidebar (`#000000`, ~`240px` wide)
- Top: `PeaceChannelLogo` (`variant="sidebar"`) + subtle horizontal divider
- Menu items (exact order, route, and `lucide-react` icon):

| Order | Label | Route | Icon (`lucide-react`) |
| :---: | :--- | :--- | :--- |
| 1 | **Home** | `/home` | `Home` |
| 2 | **Users** | `/users` | `User` |
| 3 | **Circulars** | `/circulars` | `Pencil` |
| 4 | **Events** | `/events` | `CalendarCheck` |
| 5 | **Success Stories** | `/success-stories` | `MessageSquareQuote` |
| 6 | **Researches** | `/researches` | `SquareCheck` |
| 7 | **Internships** | `/internships` | `GraduationCap` |
| 8 | **Helpdesk** | `/helpdesk` | `CircleHelp` |

- Bottom divider + **Logout** (`LogOut` icon + `Logout` text)

### B. Top Header Bar (`#ffffff`, height ~`68px`, bottom border `#e5e7eb`)
- **Left:** Circular admin photo avatar (`42px`) + **`Hi, {firstName}`** (bold `#2b3a4a`) + **`{role}`** (`Super Admin`, muted gray below).
- **Right:** 3 circular light-bordered icon buttons (`34px`):
  1. Share (`Share2`) — copies portal URL / shares link with toast feedback
  2. Home (`Home`) — navigates to `/home`
  3. Logout (`LogOut`) — signs out and redirects to `/`

---

## 5. Exact Route-by-Route Specification

### 1. Login (`/`)
- Centered 2-column split card layout on `#f4f5f8`.
- **Left column (white card, `20px` radius):**
  - `PeaceChannelLogo` (`variant="banner"`) centered
  - Heading: **`LOGIN`** (`25px`, bold)
  - Subheading: **`Welcome back, please enter the below fields`** (`15px`, medium)
  - Field 1: Label **`Email ID`**, placeholder `Enter your Email ID`
  - Field 2: Label **`Password`**, placeholder `Enter your password`
  - Centered Google reCAPTCHA v2 checkbox (`"I'm not a robot"`, configurable via `VITE_RECAPTCHA_SITE_KEY`)
  - Full-width **`Log In`** button (`#1a2a36`, `57px` height, `8px` radius)
- **Right column (slate-navy panel `#33415c`, `20px` radius):**
  - Inline SVG background with flowing thin wavy lines in `#c8dbff`.
- Redirects authenticated users to `/home`.

### 2. Home / Dashboard (`/home`)
- Heading: **`Dashboard`**
- **3 KPI Stat Cards** (white rounded cards with faint light-gray outline SVG icon on the right):
  1. **`Total Users`** — live count of `users` collection + group-of-users outline icon
  2. **`Active Users`** — live count of `users` where `status === "active"` + starred users outline icon
  3. **`Helpdesk`** — live count of `helpdesk` collection + thumbs-up/down outline icon
- Section heading: **`Recent Stats`**
- **2-Column Chart Row:**
  - **Left (~30%):** Donut chart (`chart.js`) showing Male (`#0066b3`) vs Female (`#ec008c`), centered white hole, bold label **`Gender-wise`** below.
  - **Right (~70%):** Vertical Bar chart (`chart.js`) with legend **`Number of Events Type-Wise`**, Y-axis ticks `0, 5, 10, 15, 20, 25`, angled X-axis labels for the **8 exact event types**:
    1. `Peace Club`
    2. `Inter Faith Meet`
    3. `Peace Retreat`
    4. `Peace Knit`
    5. `Women Peace Builders`
    6. `Peace Villages`
    7. `Peer Mediation`
    8. `Teachers For Peace`

### 3. Users (`/users`)
- Heading: **`Users`**
- White rounded card containing:
  - **Search Row:** Full-width input (`Search by Name / Email / Phone Number`) + dark navy square search button (`#1a2a36`, `Search` icon).
  - **Bordered Table:**
    - Columns: `Sl No.` | `Photo` | `Full Name` | `Email` | `Phone Number` | `Actions`
    - `Sl No.`: selection radio/circle ring + row index (`○ 1`)
    - `Photo`: square thumbnail (`40×40px`, fallback avatar if missing)
    - `Actions`: **`Active`** / **`Inactive`** teal-outlined pill toggle button + circular **`Star`** icon button (to highlight/favorite user)

### 4. Circulars (`/circulars`)
- Heading: **`Add Circulars`**
- **Form:**
  - **`Circular Title`** — input placeholder `Enter Circular Title`
  - **`Circular File`** — file upload box with `Upload` icon: `Select File (Only Image/PDF allowed)`
  - Full-width **`Submit`** button (`#a6a6a6` disabled until title + valid image/PDF selected; `#1a2a36` active)
- Section heading: **`View Circulars`**
- White rounded card with bordered table:
  - Columns: `Sl No.` | `Title` | `Date` | `Files` (clickable view/download link)

### 5. Events (`/events`)
- Header Row: **`Events`** (left) | **`Download XLSX`** (outlined green) + **`Download PDF`** (solid green) (right)
- White rounded card containing:
  - **Filter Bar:**
    - `From:` date picker (defaults to 1st of current month, e.g., `1st December, 2026`)
    - `To:` date picker (defaults to last day of current month, e.g., `31st December, 2026`)
    - Dropdown: **`All Events`** + the 8 event types
    - Dark navy search button (`#1a2a36`, `Search` icon)
  - Centered banner row: **`EVENTS SUMMARY`**
  - **Bordered Table:**
    - Columns: `Sl. No.` | `Photo` | `Event Name` | `Event Type` | `Description` | `Date` | `Venue` | `Action`

### 6. Success Stories (`/success-stories`)
- Header Row: **`Success Stories`** (left) | **`Download XLSX`** + **`Download PDF`** (right)
- White rounded card with bordered table:
  - Columns: `Sl No.` | `Title` | `Introduction` | `Background Story` | `Intervention` | `Transformation` | `Conclusion` | `Actions`

### 7. Researches (`/researches`)
- Header Row: **`Researches`** (left) | **`Download XLSX`** + **`Download PDF`** (right)
- White rounded card with bordered table:
  - Columns: `Sl No.` | `Research Title` | `Book Name` | `Author's Name` | `Published By` | `Year of Publication` | `Submitted By` | `Actions`

### 8. Internships (`/internships`)
- Header Row: **`Internships & Volunteer`** (left) | **`Download XLSX`** + **`Download PDF`** (right)
- White rounded card with bordered table:
  - Columns: `Sl No.` | `Full Name` | `Phone` | `Education` | `Area of Interest` | `Competency` | `Duration (in days)` | `Address` | `Actions`
  - `Actions`: circular gray-bordered **Delete** button (`Trash2`) with confirmation modal

### 9. Helpdesk (`/helpdesk`)
- Heading: **`Helpdesk`**
- White rounded card with bordered table:
  - Columns: `Sl No.` | `Full Name` | `Message` | `Email` | `Phone` | `Date` | `Delete`
  - `Delete`: circular gray-bordered **Delete** button (`Trash2`) with confirmation modal

---

## 6. Folder Structure

```text
peace_channel_admin/
├── index.html                        # Google Fonts (Roboto, Poppins, Lato, Roboto Condensed)
├── plan.md
├── package.json
├── vite.config.js
├── .env.example                      # Firebase & reCAPTCHA env variable names (no secrets)
└── src/
    ├── main.jsx                      # BrowserRouter, AuthProvider, ToastContainer
    ├── App.jsx                       # Exact route table
    ├── index.css                     # Design tokens, typography, table/card/button styles
    ├── config/
    │   └── firebase.js               # Firebase app init (auth, db, storage)
    ├── constants/
    │   └── eventTypes.js             # The 8 exact Peace Channel event types
    ├── context/
    │   └── AuthContext.jsx           # Auth state, admin profile, login, logout
    ├── components/
    │   ├── auth/
    │   │   └── ProtectedRoute.jsx
    │   ├── layout/
    │   │   ├── AdminLayout.jsx       # Black sidebar + white topbar + #f4f5f8 content area
    │   │   ├── Sidebar.jsx           # Exact 8 nav items + Peace Channel logo + Logout
    │   │   └── Topbar.jsx            # Avatar, greeting/role, Share/Home/Logout buttons
    │   └── common/
    │       ├── PeaceChannelLogo.jsx  # banner & sidebar variants
    │       ├── WaveBackground.jsx    # Login right panel SVG waves
    │       ├── StatCard.jsx          # KPI card with faint outline SVG icon
    │       ├── ExportButtons.jsx     # Download XLSX + Download PDF button pair
    │       ├── ConfirmModal.jsx      # Delete confirmation modal
    │       └── Loader.jsx
    ├── pages/
    │   ├── Login.jsx                 # /
    │   ├── Home.jsx                  # /home (Dashboard)
    │   ├── Users.jsx                 # /users
    │   ├── Circulars.jsx             # /circulars
    │   ├── Events.jsx                # /events
    │   ├── SuccessStories.jsx        # /success-stories
    │   ├── Researches.jsx            # /researches
    │   ├── Internships.jsx           # /internships
    │   └── Helpdesk.jsx              # /helpdesk
    ├── services/
    │   ├── authService.js            # signInWithEmailAndPassword, signOut, admins lookup
    │   ├── usersService.js           # fetch, search, toggle active, toggle star
    │   ├── circularsService.js       # list, upload file to Storage, add circular
    │   ├── eventsService.js          # list & filter by date range + eventType
    │   ├── successStoriesService.js  # list, actions
    │   ├── researchesService.js      # list, actions
    │   ├── internshipsService.js     # list, delete
    │   └── helpdeskService.js        # list, delete
    └── utils/
        ├── exportUtils.js            # exportToXLSX() and exportToPDF() helpers
        ├── validators.js             # email, password, file type (image/PDF) validation
        └── formatters.js             # Ordinal dates ("8th February, 2026"), fallbacks
```

---

## 7. Firebase Architecture & Security Rules

### Environment Variables (`.env.local` — never commit real keys)
```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_RECAPTCHA_SITE_KEY=
```

### Firestore Collections
| Collection | Key Fields |
| :--- | :--- |
| `admins` | `uid`, `name`, `email`, `role` (`"Super Admin"` \| `"Admin"`), `photoUrl`, `active`, `createdAt` |
| `users` | `fullName`, `email`, `phone`, `photoUrl`, `gender` (`"Male"` \| `"Female"`), `status` (`"active"` \| `"inactive"`), `starred`, `createdAt` |
| `circulars` | `title`, `fileUrl`, `fileName`, `storagePath`, `fileType`, `createdAt` |
| `events` | `photoUrl`, `eventName`, `eventType` (one of the 8 types), `description`, `date`, `venue`, `createdAt` |
| `successStories` | `title`, `introduction`, `backgroundStory`, `intervention`, `transformation`, `conclusion`, `createdAt` |
| `researches` | `researchTitle`, `bookName`, `authorName`, `publishedBy`, `yearOfPublication`, `submittedBy`, `createdAt` |
| `internships` | `fullName`, `phone`, `education`, `areaOfInterest`, `competency`, `durationDays`, `address`, `createdAt` |
| `helpdesk` | `fullName`, `message`, `email`, `phone`, `createdAt` |

### Core Logic Flow
1. **Authentication:** Email/Password sign-in via Firebase Auth (+ optional reCAPTCHA v2 check when `VITE_RECAPTCHA_SITE_KEY` is set) → verify `admins/{uid}` exists and is active → redirect to `/home`.
2. **Route Protection:** `ProtectedRoute` guards all 8 dashboard routes and redirects unauthenticated visitors to `/`.
3. **Dashboard Analytics:** `Home.jsx` aggregates `users` (total, active, gender-wise donut counts), `helpdesk` count, and `events` grouped by the 8 exact event types for the Chart.js bar chart.
4. **Search & Filtering:**
   - `/users`: client/server search across Full Name, Email, and Phone Number; live `Active` status toggle and `Star` toggle.
   - `/events`: date range (`From` / `To`) + `Event Type` dropdown (`All Events` or one of the 8 types) applied on search click.
5. **File Upload (`/circulars`):** Validates only Image (`image/*`) or PDF (`application/pdf`), uploads to Firebase Storage under `circulars/{timestamp}_{filename}`, stores download URL in Firestore `circulars`, resets form, refreshes table, and shows toast.
6. **Exports (`Download XLSX` / `Download PDF`):** Shared `exportUtils.js` uses `xlsx` and `jspdf` + `jspdf-autotable` to export the currently displayed table rows on `/events`, `/success-stories`, `/researches`, and `/internships`.
7. **Deletion with Confirmation:** Clicking the circular trash icon on `/internships` or `/helpdesk` opens `ConfirmModal` before deleting from Firestore.
8. **Security Rules:** Default-deny Firestore & Storage rules; allow access only when `request.auth != null` and `admins/{request.auth.uid}.active == true`.

---

## 8. Implementation Phases

1. **Phase 1 — Dependencies, Fonts & Design Tokens**
   - Install all packages listed in Section 2.
   - Add Google Fonts (`Roboto`, `Poppins`, `Lato`, `Roboto Condensed`) to `index.html`.
   - Set up CSS variables and base utility styles in `src/index.css`.
   - Add `.env.example`, `src/config/firebase.js`, and `src/constants/eventTypes.js`.
2. **Phase 2 — Logo, Auth Context & Login Page**
   - Build `PeaceChannelLogo.jsx` (both `banner` and `sidebar` variants), `WaveBackground.jsx`, `AuthContext.jsx`, `ProtectedRoute.jsx`, and `Login.jsx` matching the live site dot-to-dot.
3. **Phase 3 — Admin Shell (Black Sidebar + White Topbar)**
   - Build `AdminLayout.jsx`, `Sidebar.jsx`, and `Topbar.jsx` with exact icons, active gradient pill, avatar, greeting, and right action buttons.
4. **Phase 4 — Dashboard (`/home`)**
   - Build `StatCard.jsx` (with faint outline SVG icons) and the `Gender-wise` Donut + `Number of Events Type-Wise` Bar charts using `chart.js` / `react-chartjs-2`.
5. **Phase 5 — All 7 Data Modules & Exports**
   - Build `Users`, `Circulars`, `Events`, `SuccessStories`, `Researches`, `Internships`, and `Helpdesk` with exact table columns, filters, upload validation, `ConfirmModal`, and `Download XLSX` / `Download PDF` exports.
6. **Phase 6 — Verification & Polish**
   - Verify responsive layout (mobile sidebar drawer + stacked login), `npm run lint`, and `npm run build`.
