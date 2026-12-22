# Shrey Chechani — Personal Portfolio

A personal portfolio website built with React and Vite.

---

## Project Description

My portfolio site. The hero is a working model of [Ravel](https://github.com/shreychechani/Ravel), my main project: a rotating 3D graph of 60 security warnings where only the 7 reachable from a public route light up.

---

## Features

- React + Vite, with no UI or animation libraries
- Interactive 3D call graph in the hero (plain canvas, drag to rotate)
- Project drawings that animate on scroll and tilt toward the pointer
- Light and dark themes, saved in localStorage
- All content in one file, `client/src/data.js`
- Self-hosted Anek Latin variable font
- Responsive, keyboard accessible, respects reduced motion
- Résumé download as PDF

---

## Live Site

https://portfolio-client-red.vercel.app/

---

## Project Structure

```
Portfolio/
└── client/                        # React (Vite)
    ├── public/                    # resume, favicon, link preview image
    └── src/
        ├── data.js                # all text, projects, jobs and links
        ├── index.css              # colours, type and layout
        ├── App.jsx
        ├── assets/                # portrait
        └── components/
            ├── Header.jsx         # navigation + theme button
            ├── Hero.jsx
            ├── ReachGraph.jsx     # interactive hero graph
            ├── graphLayout.js     # 3D positions and paths
            ├── drawGraph.js       # projection and drawing
            ├── Work.jsx
            ├── visuals.jsx        # drawing for each featured project
            ├── Panel.jsx          # scroll and tilt effects for the drawings
            ├── Skills.jsx
            ├── Experience.jsx
            ├── About.jsx
            └── Contact.jsx
```

---

## Local Setup

### Prerequisites

- Node.js v20.19+
- npm v9+

### Run it

```bash
git clone https://github.com/shreychechani/Portfolio.git
cd Portfolio/client
npm install
npm run dev
# Site runs at → http://localhost:5173
```

### Other scripts

```bash
npm run build     # production build into client/dist
npm run preview   # serve the production build locally
npm run lint      # ESLint
```

---

## Updating Content

| What | Where |
|---|---|
| Projects, experience, skills, education, links | `client/src/data.js` |
| Hero and About text | `client/src/components/Hero.jsx`, `About.jsx` |
| Colours (light and dark) | top of `client/src/index.css` |
| Resume | Replace `client/public/Shrey_Chechani_CV.pdf` |

---

## Deployment

**Vercel**

1. Push to GitHub
2. Import the repo on vercel.com
3. Root directory: `client`
4. Framework: Vite

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite |
| Deployment | Vercel |

---

Made with ☕ by **Shrey Chechani**  
B.Tech Computer Science — JK Lakshmipat University, Jaipur  
[shreychechani@gmail.com](mailto:shreychechani@gmail.com) · [GitHub](https://github.com/shreychechani) · [LinkedIn](https://www.linkedin.com/in/shreychechani)
