// All site content lives here. Edit this file to update the portfolio.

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
    time: 'One to three weeks. The rupee price is for businesses in India',
    text: 'I connect the tools you already use, like WhatsApp, email, forms and sheets. AI reads what comes in and does the routine part, and a person approves anything important before it goes out.',
    proof: 'Opportunity Scout reads about 3,400 job posts this way and never sends anything by itself.',
    link: { label: 'See Opportunity Scout', href: '#scout' },
  },
  {
    id: 'app-check',
    demo: 'check',
    problem: 'Is my AI-built app safe?',
    name: 'AI-built app check',
    price: 'From $150',
    time: 'About a week. Fixes are priced separately',
    text: 'You built an app with a tool like Lovable, Cursor or Claude Code. I test it the way a stranger would, then send a plain report of what’s exposed, worst first, and how to fix it.',
    proof: 'I built Ravel with two classmates to find the security bugs that matter in Python code. I check other code by hand.',
    link: { label: 'See Ravel', href: '#ravel' },
  },
  {
    id: 'cost-check',
    demo: 'cost',
    problem: 'My AI costs too much.',
    name: 'AI cost check',
    price: 'From $250',
    time: 'About a week',
    text: 'I run your real prompts on cheaper models and measure the answers side by side. You get a report showing which steps can switch, what that saves, and where quality would drop.',
    proof: 'I built Reprompt for this at Veloce AI, and tested cheaper models on tax law questions at EY.',
    link: { label: 'See my experience', href: '#experience' },
  },
  {
    id: 'website',
    demo: 'site',
    problem: 'My website lets me down.',
    name: 'Website for a local business',
    price: 'From ₹15,000',
    time: 'One to two weeks',
    text: 'For businesses in and around Jaipur. Around five pages that load fast, read well on a phone and make it easy to contact you, live on your own domain. It can feed enquiries straight into an automation.',
    proof: 'I’ve built React interfaces for Reprompt, MeetCut and a land registry.',
    link: { label: 'See MeetCut', href: '#meetcut' },
  },
]

// Claims a visitor can check, each with its proof
export const PROOF = [
  { claim: 'Security scanners raised 60 warnings on two test projects. Ravel cut them to 7, and all 7 were real. It’s a small test that we labelled ourselves.', label: 'Read the benchmark', href: RAVEL.benchmark },
  { claim: 'My AI agents fix a security bug, then wait for a person before anything is merged.', label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=6GzCkDI_PWw' },
  { claim: 'I passed Anthropic’s Claude Code in Action course.', label: 'Verify the certificate', href: 'https://verify.skilljar.com/c/fm4aotaq3vma' },
  { claim: 'My code is public, including the parts that aren’t finished.', label: 'Read it on GitHub', href: LINKS.github },
  { claim: 'I interned at EY and Veloce AI in 2026.', label: 'See my LinkedIn', href: LINKS.linkedin },
]

export const HONEST = [
  {
    title: 'What I can’t show you yet',
    text: 'Client reviews. I’m new to freelancing, so there are none here, and I won’t make any up. Start with something small and judge me on that.',
  },
  {
    title: 'When I’m the wrong person',
    text: 'If you need someone full time, support around the clock, or it done by tomorrow. I’ll tell you that on day one, before you’ve paid anything.',
  },
  {
    title: 'What protects you',
    text: 'You try a working version before you pay the second half. If it doesn’t do what we wrote down, I fix it, or you don’t pay that half.',
  },
]

export const PROCESS = [
  { title: 'Tell me the problem', text: 'A few lines are enough. I reply within a day with questions, or tell you if I’m not the right person.' },
  { title: 'Agree the price', text: 'You get one page: what I’ll deliver, what it costs and when it’s done.' },
  { title: 'Watch it take shape', text: 'I send a short update twice a week, with something you can try.' },
  { title: 'Take it over', text: 'You get the code, the tests and written notes, so your team can run it without me.' },
]

export const FAQ = [
  { q: 'How much time do you have?', a: 'About eight hours a week, alongside my final year of college. I take one project at a time, so yours isn’t competing with another client’s.' },
  { q: 'How do payments work?', a: 'Half before I start and half once you’ve tried it and it does what we agreed. The price only changes if you ask for something new, and we agree on that first.' },
  { q: 'Who owns the code?', a: 'You do, once the project is paid for.' },
  { q: 'What if AI isn’t the answer?', a: 'I’ll say so before you pay anything. Sometimes a simple rule or a spreadsheet does the job better.' },
]

export const FEATURED = [
  {
    id: 'scout',
    title: 'Opportunity Scout',
    lead: 'Reads thousands of job posts every morning and hands back the three to five worth writing to.',
    body: 'Plain rules drop most roles before any model runs. The rest get a fit score, a named person to contact, and a short draft that may only claim what is in your profile. A second model checks each draft. Scout never sends anything; you do.',
    forYou: 'sorting enquiries, applications or tenders before anyone has to read them.',
    tech: 'Python, Pydantic, SQLite, Groq',
    links: [{ label: 'Code on GitHub', href: 'https://github.com/shreychechani/Opportunity-Scout' }],
  },
  {
    id: 'security-room',
    title: 'Ravel Security Room',
    lead: 'AI agents triage security findings in a team chat, and nothing merges until a human says yes.',
    body: 'Agents dismiss the findings no request can reach, using Ravel’s call graph as proof. They fix the real one on a branch, scan again to show it is gone, then wait for approval. Built in four days for the Flip the Switch hackathon, with 136 tests.',
    forYou: 'agents that do the work, with a person approving the risky step.',
    tech: 'Python, Switch, Claude Code',
    links: [
      { label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=6GzCkDI_PWw' },
      { label: 'Code on GitHub', href: 'https://github.com/shreychechani/ravel-security-room' },
    ],
  },
  {
    id: 'delta',
    title: 'Delta Radar',
    lead: 'Point it at your own work and get only the new papers that matter to it.',
    body: 'An open-source research radar where every claim links to the exact sentence it came from. Designed to run on your machine with your own model, or inside Claude Code and Cursor through MCP.',
    status: 'In progress: just started, and being built in public.',
    tech: 'Python, MCP',
    links: [{ label: 'Follow it on GitHub', href: 'https://github.com/shreychechani/Delta-Radar' }],
  },
  {
    id: 'gpt2',
    title: 'GPT-2 with sparse attention',
    lead: 'A 29.9M-parameter language model in plain PyTorch, built to test one change at a time.',
    body: 'Starts from a dense baseline, then adds sliding-window attention, a mixture of four experts, and DeepSeek-style learned sparsity. Data, seed and settings stay fixed, so any difference comes from the change itself. Sized to train on a free Kaggle T4.',
    status: 'In progress: the model and training loop are tested, and the comparison runs come next.',
    tech: 'Python, PyTorch',
    links: [{ label: 'Code on GitHub', href: 'https://github.com/shreychechani/GPT2-SparseAttn-MOE' }],
  },
]

export const MORE = [
  {
    id: 'meetcut',
    title: 'MeetCut',
    text: 'Turns Zoom, Meet and Teams recordings into summaries, action items and FAQs, then emails them out as a PDF.',
    tech: 'React, Node.js, MongoDB, Whisper, Llama 3.3',
    links: [{ label: 'Code', href: 'https://github.com/shreychechani/MeetCut' }],
  },
  {
    id: 'land',
    title: 'Blockchain land registry',
    text: 'One place for registration, ownership transfer, liens and disputes, with six modules covered by 70+ tests.',
    tech: 'Solidity, Hardhat, React, IPFS',
    links: [{ label: 'Code', href: 'https://github.com/Tusharparihar05/land-registry-web3' }],
  },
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
