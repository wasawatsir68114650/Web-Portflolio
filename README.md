# 🚀 Modern Responsive Personal Portfolio (React + Vite + Tailwind CSS)

A responsive, high-performance personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **React Router DOM**.

---

## ✨ Features

- ⚡ **Lightning Fast**: Powered by Vite and React for ultra-fast HMR and build speeds.
- 📱 **Fully Responsive**: Seamlessly adapts to Mobile, Tablet, and Desktop screens.
- 🎨 **Modern Dark Aesthetics**: Sleek dark slate theme with vibrant cyan & indigo gradients, glassmorphism cards, and refined typography.
- 🧭 **Multi-Page Client Routing**:
  - **`/` (Home)**: Hero introduction, live stats, tech stack overview, interactive code mockup, selected works preview, and Call-to-Action.
  - **`/projects` (Projects)**: Filterable project showcase with category pills (`All`, `Full Stack`, `Frontend`, `UI/UX`), dynamic search bar, live demo links, and GitHub source buttons.
  - **`/about` (About)**: Detailed developer bio, core philosophies, categorized technical skills matrix, career timeline, and education history.
  - **`/contact` (Contact)**: Direct contact info cards, 1-click email copy with feedback state, interactive contact form with validation, and FAQ section.
  - **`*` (404 Not Found)**: Friendly 404 error page with quick return to homepage.
- 🛠️ **Centralized Data**: Easily edit your information, projects, and skills in a single file: `src/data/portfolioData.js`.

---

## 📁 Project Structure

```text
Web Portflolio/
├── public/                 # Static assets
├── src/
│   ├── assets/             # Images and SVG icons
│   ├── components/
│   │   ├── Navbar.jsx      # Sticky responsive navigation with mobile drawer
│   │   ├── Footer.jsx      # Footer with quick links and social links
│   │   ├── Layout.jsx      # Global layout wrapper with ScrollToTop
│   │   ├── ProjectCard.jsx # Reusable project card with tags and links
│   │   └── SocialIcons.jsx # Clean SVG icons for GitHub, LinkedIn, Twitter
│   ├── data/
│   │   └── portfolioData.js # 👈 Centralized portfolio content
│   ├── pages/
│   │   ├── Home.jsx        # Landing page
│   │   ├── Projects.jsx    # Projects showcase & filter
│   │   ├── About.jsx       # Biography, skills matrix, and timeline
│   │   ├── Contact.jsx     # Contact cards and message form
│   │   └── NotFound.jsx    # 404 Fallback page
│   ├── App.jsx             # React Router route configuration
│   ├── index.css           # Tailwind CSS imports and global styling
│   └── main.jsx            # React root with BrowserRouter
├── index.html              # HTML shell with Google Fonts
├── package.json
└── vite.config.js          # Vite config with React & Tailwind plugins
```

---

## 🛠️ Getting Started

### 1. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 2. Build for Production
```bash
npm run build
```
Creates an optimized production bundle in the `dist/` directory.

### 3. Run Linter
```bash
npm run lint
```

---

## ✏️ How to Customize Your Portfolio

All personal information, projects, work experience, and skills can be easily modified in:
👉 [`src/data/portfolioData.js`](src/data/portfolioData.js)

1. **Personal Information**: Update `personal.name`, `personal.role`, `personal.email`, and social media links.
2. **Projects**: Add, remove, or modify items inside the `projects` array with your actual project screenshots, live demo links, and repository URLs.
3. **Skills**: Adjust the `skills` list (`frontend`, `backend`, `tools`) to highlight your unique stack.
4. **Experience & Education**: Add your career roles and degrees to the `experience` and `education` arrays.
