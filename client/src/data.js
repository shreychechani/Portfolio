// All site content lives here. Edit this file to update the portfolio.

// The page for recruiters: hire/index.html
export const HIRE = {
  title: ['AI engineer.', 'Full stack.'],
  intro: 'I’m Shrey, a final-year computer science student in Jaipur. I build AI agents and the apps around them, and I test them until I can show they work.',
  facts: [
    ['Looking for', 'AI Engineer or Full-Stack Developer'],
    ['Can start', 'Full time from July 2027'],
    ['Where', 'Jaipur now. Happy to move, or to work remotely'],
    ['In 2026', 'Two AI internships, at EY and Veloce AI'],
  ],
  projects: ['ravel', 'scout', 'security-room'],
}

export const LINKS = {
  email: 'shreychechani@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shreychechani',
  github: 'https://github.com/shreychechani',
  x: 'https://x.com/Shrey_4917',
  resume: '/Shrey_Chechani_CV.pdf',
}

export const RAVEL = {
  github: 'https://github.com/shreychechani/Ravel',
  benchmark: 'https://github.com/shreychechani/Ravel/blob/main/docs/BENCHMARK.md',
}

// The big headline, one entry per line
export const HEADLINE = ['I make AI', 'useful.']
export const INTRO =
  'I automate the work your team repeats, check apps built with AI, and cut what AI costs to run. You get a fixed price before I start.'

// `demo` picks the animation in components/Services.jsx
export const SERVICES = [
  {
    id: 'automation',
    demo: 'agent',
    problem: 'We do the same task all day.',
    name: 'AI automation',
    price: 'From ₹15,000 or $250',
    time: 'One workflow, in one to three weeks. The rupee price is for businesses in India',
    text: 'I connect the tools you already use, like WhatsApp, email, forms and sheets. AI reads what comes in and does the routine part, and a person approves anything important before it goes out.',
    proof: 'I built Opportunity Scout this way: it reads about 3,400 job posts and never sends anything by itself.',
    link: { label: 'See Opportunity Scout', href: '#scout' },
  },
  {
    id: 'app-check',
    demo: 'check',
    problem: 'Is my AI-built app safe?',
    name: 'AI-built app check',
    price: 'From $150',
    time: 'One JavaScript, TypeScript or Python app, in about a week. You get a fixed price for the fixes with the report',
    text: 'You built an app with a tool like Lovable, Cursor or Claude Code. You share the code, and I read it and test a private copy the way a stranger would. You get a plain report of what I found, worst first, and how to fix it.',
    proof: 'It finds common, serious mistakes. It can’t promise an app is completely safe, and nobody honestly can.',
    link: { label: 'See an example report', href: '/example-app-check.html' },
  },
  {
    id: 'cost-check',
    demo: 'cost',
    problem: 'My AI costs too much.',
    name: 'AI cost check',
    price: 'From $200',
    time: 'One AI feature, in about a week',
    text: 'I run your real prompts on cheaper models and measure the answers side by side. You get a report showing which steps can switch, what that saves, and where quality would drop.',
    proof: 'I can’t promise a saving before I test. If no cheaper model is good enough, the report says so and you stay where you are.',
    link: { label: 'See an example report', href: '/example-cost-check.html' },
  },
  {
    id: 'website',
    demo: 'site',
    problem: 'My website lets me down.',
    name: 'Website for a local business',
    price: 'From ₹15,000',
    time: 'One to two weeks',
    text: 'For businesses in and around Jaipur. Up to five pages that load fast, read well on a phone and make it easy to call or message you, live on your own domain.',
    proof: 'Krunchkin, shown here, is a gift-box brand I started in Jaipur with a friend. I built its website. It’s a draft, so it isn’t taking orders.',
  },
]

// Claims a visitor can check, each with its proof
export const PROOF = [
  { claim: 'What an app check looks like: an example report on a made-up shop app.', label: 'Read the app report', href: '/example-app-check.html' },
  { claim: 'What a cost check looks like: an example report with made-up numbers, including where a cheaper model failed.', label: 'Read the cost report', href: '/example-cost-check.html' },
  { claim: 'My AI agents fix a security bug, then wait for a person before anything is merged.', label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=6GzCkDI_PWw' },
  { claim: 'Security scanners raised 60 warnings on two test projects. Ravel cut them to 7, and all 7 were real. It’s a small test that we labelled ourselves.', label: 'Read the benchmark', href: RAVEL.benchmark },
  { claim: 'I passed Anthropic’s Claude Code in Action course.', label: 'Verify the certificate', href: 'https://verify.skilljar.com/c/fm4aotaq3vma' },
  { claim: 'I interned at EY and Veloce AI in 2026.', label: 'See my LinkedIn', href: LINKS.linkedin },
]

// These are promises. Only keep the ones you will honour every time.
export const PROMISES = [
  { title: 'You see it first', text: 'The first look is free: a few of your messages through an automation, the first thing I find in your app, or one of your prompts on a cheaper model. Pay half only if you like it, and the rest when it’s finished.' },
  { title: 'You get a finish date', text: 'It’s written down before you pay, and it already allows for my exams.' },
  { title: 'Your data stays yours', text: 'I work on a copy with names and numbers hidden where I can. I tell you which AI service will read it, never use it for anyone else, and delete it when the work ends. I’m happy to sign an NDA.' },
  { title: 'I fix it if it breaks', text: 'Fixes are free for 30 days after it goes live, and I reply within a day. After that I can look after it for a small monthly fee.' },
  { title: 'What I can’t show you yet', text: 'Client reviews. I’m new to freelancing, so there are none here, and I won’t make any up. Start small and judge me on that.' },
  { title: 'When I’m the wrong person', text: 'If you need someone full time, support around the clock, or it done by tomorrow. I’ll say so before you’ve paid anything.' },
]

export const PROCESS = [
  { title: 'Tell me the problem', text: 'A few lines are enough. I reply within a day, then do a small first look for free.' },
  { title: 'Agree the plan', text: 'You get one page: what I’ll deliver, what it costs and the day it’s done.' },
  { title: 'Watch it take shape', text: 'I send a short update twice a week, with something you can try.' },
  { title: 'Take it over', text: 'You get the code, the logins and a plain guide. I show you how to use it, then fix anything that breaks for 30 days.' },
]

export const FAQ = [
  { q: 'You’re a student. Will you have time?', a: 'I work on client projects for about eight hours a week, around college. That’s why I take one project at a time and agree the finish date before you pay.' },
  { q: 'I’m not technical. What happens after you finish?', a: 'You don’t need to touch the code. I set it up, show you how to use it and leave a plain guide. Fixes are free for 30 days, and after that I can look after it for a monthly fee we agree on.' },
  { q: 'What if you get a job and stop?', a: 'You’ll have the code, the logins and the guide, so any developer can carry on. If I can’t keep looking after it, I’ll tell you a month ahead and help you hand it over.' },
  { q: 'How do payments work?', a: 'The first look is free. If you like it, you pay half to go ahead and half when it’s finished and does what we wrote down. The price only changes if you ask for something new.' },
  { q: 'Who can see my data?', a: 'Me, and the AI service we choose together. I use hidden or made-up details wherever I can, and delete everything when the project ends.' },
  { q: 'What if AI isn’t the answer?', a: 'I’ll say so before you pay anything. Sometimes a simple rule or a spreadsheet does the job better.' },
]

// `forYou` shows on the home page, `how` on the page for recruiters. `Toy` is chosen in components/Projects.jsx
export const PROJECTS = [
  {
    id: 'ravel',
    title: 'Ravel',
    lead: 'Finds which security warnings an attacker can actually reach.',
    body: 'Scanners read one file at a time, so they bury real bugs in noise. Ravel maps how a whole Python codebase connects, then asks whether outside input can get to each warning. It runs entirely on your machine.',
    forYou: 'fewer false alarms, so people fix what matters first.',
    facts: [
      ['Result', '60 warnings cut to 7, all 7 real'],
      ['Call graph', '98.3% precision on the public PyCG benchmark'],
      ['Team', 'College major project with Abhas Sachan and Ayush Sharma'],
      ['Built with', 'Python, tree-sitter, Jedi, NetworkX, FastAPI, Next.js'],
    ],
    note: 'Measured on two repos that we labelled ourselves, so treat it as an early signal. Ravel only filters, so it can’t find a bug the scanners missed.',
    how: [
      ['The hard part', 'Python rarely says which function a call will hit. When Ravel can’t work it out, it marks the link “unknown” and keeps it, because dropping it could hide a real bug.'],
      ['What didn’t work', 'We added an AI model to judge the warnings. A small local one called a real SQL injection safe, so it ships switched off. The graph does the work.'],
      ['How it’s checked', 'More than 190 tests, 42 of 42 hand-checked links correct, and one command that reproduces the whole benchmark.'],
    ],
    links: [{ label: 'Code on GitHub', href: RAVEL.github }, { label: 'Read the benchmark', href: RAVEL.benchmark }],
  },
  {
    id: 'scout',
    title: 'Opportunity Scout',
    lead: 'Reads thousands of job posts every morning and hands back the three to five worth writing to.',
    body: 'Plain rules drop most jobs before any AI runs. The rest get a fit score, a named person to contact, and a short draft that may only claim what is in your profile. A second model checks each draft. Scout never sends anything; you do.',
    forYou: 'sorting enquiries, applications or tenders before anyone has to read them.',
    facts: [
      ['Every morning', 'About 3,400 open jobs from 81 companies'],
      ['Comes back with', 'Three to five, each with a draft'],
      ['Team', 'Just me'],
      ['Built with', 'Python, Pydantic, SQLite, Groq'],
    ],
    how: [
      ['The hard part', 'Keeping AI drafts honest. A draft may only use facts from the profile, and a rule check plus a second model try to catch it lying.'],
      ['What I decided', 'Rules before models. Most jobs are dropped by plain code, so a run costs cents, or nothing on a free tier.'],
      ['How it’s checked', 'More than 150 tests that run offline, plus a hand-judged set with 13 real job posts, including the ones that caught bugs.'],
    ],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/shreychechani/Opportunity-Scout' }],
  },
  {
    id: 'security-room',
    title: 'Ravel Security Room',
    lead: 'AI agents sort security warnings in a team chat, and nothing merges until a person says yes.',
    body: 'Agents dismiss the warnings no request can reach, using Ravel’s call graph as proof. They fix the real one on a branch, scan again to show it is gone, then wait for one exact word from the right person.',
    forYou: 'agents that do the work, with a person approving the risky step.',
    facts: [
      ['Time', 'Four days, for the Flip the Switch hackathon'],
      ['Checked by', '136 tests'],
      ['Team', 'With Abhas Sachan and Ayush Sharma'],
      ['Built with', 'Python, Switch, Claude Code'],
    ],
    how: [
      ['The hard part', 'Making “a person decides” impossible to talk around. Only the owner’s own account can approve, and the chat platform refuses everyone else.'],
      ['What we decided', 'Proof comes from the call graph, not from an AI’s opinion. The agents only pass it on.'],
      ['How it’s checked', 'All eight steps also run offline, so anyone can clone it and see it work in about five minutes.'],
    ],
    links: [
      { label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=6GzCkDI_PWw' },
      { label: 'Code on GitHub', href: 'https://github.com/shreychechani/ravel-security-room' },
    ],
  },
  {
    id: 'delta',
    title: 'Delta Radar',
    lead: 'Point it at your own work and get only the new papers that matter to it.',
    body: 'An open-source research radar where every claim links to the exact sentence it came from. Designed to run on your machine with your own model, or inside Claude Code through MCP.',
    status: 'In progress. I’m building it in public, and it isn’t ready to install yet.',
    facts: [['Team', 'Just me'], ['Built with', 'Python, MCP']],
    links: [{ label: 'Follow it on GitHub', href: 'https://github.com/shreychechani/Delta-Radar' }],
  },
  {
    id: 'gpt2',
    title: 'A small GPT-2',
    lead: 'A 29.9M-parameter language model in plain PyTorch, sized to train on a free Kaggle GPU.',
    body: 'Normal attention compares every word with every earlier word. The sliding window only looks nearby, which saves most of the work on long text. Pick a word to see the difference.',
    status: 'Unfinished. The model, the sliding window and the training loop are built and tested, but the full comparison hasn’t been run.',
    facts: [['Team', 'Course project with a classmate'], ['Built with', 'Python, PyTorch']],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/shreychechani/GPT2-SparseAttn-MOE' }],
  },
]

export const MORE = [
  {
    id: 'route',
    title: 'Emergency Route Finder',
    text: 'Finds the best ambulance route and nearby hospitals with Dijkstra’s algorithm, drawn on a map.',
    tech: 'Python, Flask, Folium',
    links: [
      { label: 'Live demo', href: 'https://emergency-route-finder.onrender.com' },
      { label: 'Code', href: 'https://github.com/shreychechani/Emergency-Route-Finder' },
    ],
  },
  {
    id: 'land',
    title: 'Blockchain land registry',
    text: 'One place for registration, ownership transfer, liens and disputes, with six modules covered by 70+ tests.',
    tech: 'Solidity, Hardhat, React, IPFS',
    links: [{ label: 'Code', href: 'https://github.com/Tusharparihar05/land-registry-web3' }],
  },
  {
    id: 'meetcut',
    title: 'MeetCut',
    text: 'Turns Zoom, Meet and Teams recordings into summaries, action items and FAQs, then emails them out as a PDF.',
    tech: 'React, Node.js, MongoDB, Whisper, Llama 3.3',
    links: [{ label: 'Code', href: 'https://github.com/shreychechani/MeetCut' }],
  },
  {
    id: 'caption',
    title: 'Image captioning',
    text: 'Describes a photo in a sentence, using a CNN to see and an LSTM to write.',
    tech: 'Python, TensorFlow, Keras',
    links: [{ label: 'Code', href: 'https://github.com/shreychechani/Image_Captioning_Project' }],
  },
]

export const EXPERIENCE = [
  {
    org: 'Veloce AI',
    role: 'AI Engineering Intern',
    date: 'Aug to Nov 2026',
    lead: 'Built Reprompt, which moves multi-stage LLM pipelines onto cheaper models and checks that quality holds.',
    points: [
      'Prompts improve through repeated critique and refine loops, scored on three signals.',
      'Designed the pipeline and stage data model in SQLAlchemy 2.0, with versioned runs that can be reproduced.',
      'Shipped the full platform in FastAPI and React with TypeScript: pipeline graph view, bring-your-own-key models and 600+ automated tests.',
    ],
  },
  {
    org: 'EY',
    role: 'AI Engineering Intern, Tax Technology',
    date: 'Jun to Aug 2026',
    lead: 'Tested whether cheaper open models could match a frontier model on questions about tax law.',
    points: [
      'Built the prompt and cost optimization pipeline across a three-stage chain: statutory, judicial, editorial.',
      'Built the evaluation harness in FastAPI and LiteLLM, routing across Gemini, Groq, OpenRouter and NVIDIA NIM, with DSPy GEPA and LLMLingua-2.',
      'Graded answers three ways (embedding similarity, cross-encoder reranking, LLM as judge) and validated on 25 production query traces.',
    ],
  },
  {
    org: 'LNMIIT Jaipur',
    role: 'Research Intern',
    date: 'May to Jul 2025',
    lead: 'Object detection that keeps working when the light is poor.',
    points: [
      'Built a YOLOv5 pipeline on paired RGB and thermal FLIR images that beat single-camera baselines.',
      'Automated preprocessing and label alignment in PyTorch, cutting dataset preparation time by 60%.',
      'Designed an RGB and thermal fusion model for real-time surveillance and driving use.',
    ],
  },
]

export const SKILLS = [
  { group: 'LLMs and AI', items: 'LLM evaluation, RAG, AI agents, DSPy, LiteLLM, Langfuse, MCP, Claude Code' },
  { group: 'Machine learning', items: 'PyTorch, Scikit-learn, YOLOv5, OpenCV, NumPy, Pandas' },
  { group: 'Languages', items: 'Python, C++, C, JavaScript, TypeScript, Solidity' },
  { group: 'Web and data', items: 'FastAPI, Flask, React, Node.js, Express, Tailwind, SQLAlchemy, MongoDB, MySQL' },
  { group: 'Tools', items: 'Git, Docker, Linux, static analysis' },
]

export const EDUCATION = [
  { title: 'B.Tech in Computer Science', place: 'JK Lakshmipat University, Jaipur', note: '2023 to 2027, on a 75% academic scholarship' },
  { title: 'Class XII, CBSE', place: 'Seedling Modern High School, Jaipur', note: '2023, 79%' },
]

export const CERTIFICATES = [
  { title: 'Claude Code in Action', issuer: 'Anthropic, 2026', href: 'https://verify.skilljar.com/c/fm4aotaq3vma' },
  { title: 'Claude Code 101', issuer: 'Anthropic, 2026', href: 'https://verify.skilljar.com/c/9qv73d3vff24' },
  { title: 'Exploring C', issuer: 'Coursera, 2024', href: 'https://coursera.org/share/09a55ad998014b64fbfe983d8be6008e' },
  { title: 'Python Programming', issuer: 'Coursera, 2023', href: 'https://coursera.org/share/38020fc3aa83863bcc4642aff94359e5' },
  { title: 'Introduction to C++', issuer: 'Coding Ninjas, 2023', href: 'https://certificate.codingninjas.com/view/6d8d8f7161b76da7' },
]

// Change this when you update the site
export const UPDATED = 'December 2026'
