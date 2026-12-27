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
- Seven projects that run on their own while they are on screen: Ravel's real call graph, a small GPT-2's attention pattern, a desk, rubber stamps, a station departures board, a street map and a cassette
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
    ├── index.html, hire/index.html  # the two pages
    ├── public/                    # resume, favicon, link preview image
    └── src/
        ├── data.js                # all text, projects, jobs and links
        ├── index.css              # colours, type and layout
        ├── App.jsx                # home page, for clients
        ├── Hire.jsx               # /hire/ page, for recruiters
        ├── assets/                # portrait
        ├── components/            # page sections, shared by both pages
        │   ├── Lamp.jsx, Sky.jsx  # light and dark switch
        │   ├── Projects.jsx       # project rooms
        │   └── ...
        ├── toys/                  # one small working toy per project
        │   ├── loop.js, Pause.jsx # keeps each project running, and one button to pause them all
        │   ├── useSim.js          # runs a canvas simulation only while it is on screen
        │   ├── CodeMap.jsx (ravel-graph.json), Tokens.jsx, Desk.jsx, Stamp.jsx, Departures.jsx
        │   └── CityMap.jsx (roads.js), Tape.jsx
        └── scenes/                # the service demos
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
