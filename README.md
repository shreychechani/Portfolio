# Shrey Chechani — Personal Portfolio

A personal portfolio website built with React and Vite.

---

## Project Description

My portfolio site, written for freelance clients first and recruiters second. Visitors pick the problem that sounds like theirs and see a small working demo of how I'd solve it. Every project has its own animation that acts out what it does, step by step. [Ravel](https://github.com/shreychechani/Ravel), my main project, also has a rotating 3D graph of 60 security warnings where only the 7 reachable from a public route light up.

---

## Features

- React + Vite, with no UI or animation libraries
- Four services with demos, a savings calculator and two example reports (`public/example-*.html`)
- Contact by email, with the chosen service as the subject
- Headline letters that swell near the cursor, using a variable font
- Nine project animations drawn with React and SVG, with clickable steps and pause
- Interactive 3D call graph for Ravel (plain canvas, drag to rotate)
- Light and dark themes, saved in localStorage
- All content in one file, `client/src/data.js`
- Self-hosted Anek Latin variable font
- Responsive, keyboard accessible, respects reduced motion
- Résumé download as PDF

---

## Live Site

https://shreychechani.vercel.app/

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
        ├── components/            # page sections
        │   ├── Hero.jsx           # headline (Headline.jsx) + About me
        │   ├── Services.jsx       # problems I solve, with prices
        │   ├── Proof.jsx          # claims with links to check them
        │   ├── Process.jsx, Faq.jsx, Contact.jsx
        │   ├── Work.jsx           # projects
        │   ├── ReachGraph.jsx     # 3D graph (graphLayout.js, drawGraph.js)
        │   └── ...
        └── scenes/                # one animation per project
            ├── Stage.jsx          # player: steps, pause, plays on screen
            ├── CostDemo.jsx, services.jsx  # the four service demos
            ├── Ravel.jsx, SecurityRoom.jsx, Scout.jsx, Attention.jsx, Delta.jsx
            ├── earlier.jsx        # the four earlier projects
            └── roads.js           # street map and Dijkstra search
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
| Headline, services, prices, proof, promises, steps, questions | `client/src/data.js` |
| About text | `client/src/components/Hero.jsx` |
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
