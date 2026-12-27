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
  'I automate the work your team repeats, help you find where AI is worth using, and check apps built with AI. You get a fixed price before I start.'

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
    id: 'consulting',
    demo: 'plan',
    problem: 'Where can AI help us?',
    name: 'AI consulting',
    price: 'From ₹5,000 or $100',
    time: 'One shop, team or problem, in about a week. If you then hire me to build it, this fee comes off the price',
    text: 'We talk for an hour about how your work really runs. Then you get a two-page plan: the three best places to use AI, which tools to pick, what each one costs, and where a person or a simple sheet does the job better.',
    proof: 'At EY, I tested which AI models were good enough to answer tax questions. If AI isn’t right for you, the plan says so.',
    link: { label: 'See an example plan', href: '/example-ai-plan.html' },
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
  { claim: 'What you get from AI consulting: an example plan for a made-up jewellery shop, including what not to use AI for.', label: 'Read the example plan', href: '/example-ai-plan.html' },
  { claim: 'What an app check looks like: an example report on a made-up shop app.', label: 'Read the app report', href: '/example-app-check.html' },
  { claim: 'My AI agents fix a security bug, then wait for a person before anything is merged.', label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=6GzCkDI_PWw' },
  { claim: 'Security tools raised 60 warnings on two test projects. Ravel cut them to 7, and all 7 were real problems. It’s a small test that we marked ourselves.', label: 'Read the benchmark', href: RAVEL.benchmark },
  { claim: 'I passed Anthropic’s Claude Code in Action course.', label: 'Verify the certificate', href: 'https://verify.skilljar.com/c/fm4aotaq3vma' },
  { claim: 'I interned at EY and Veloce AI in 2026.', label: 'See my LinkedIn', href: LINKS.linkedin },
]

// These are promises. Only keep the ones you will honour every time.
export const PROMISES = [
  { title: 'You see it first', text: 'The first look is free: a few of your messages through an automation, a short call about where AI could help, or the first thing I find in your app. Pay half only if you like it, and the rest when it’s finished.' },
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

// Write these for someone who has never seen code. `forYou` shows on the home page.
// `how` and `tools` show on the page for recruiters. The toy is chosen in components/Projects.jsx
export const PROJECTS = [
  {
    id: 'ravel',
    title: 'Ravel',
    lead: 'Finds the security problems a stranger can really reach.',
    body: 'Security scanners flag every suspicious line, and most can never be reached from outside. Ravel builds a call graph, which is a map of which function calls which. Then it starts at every web address the app answers and keeps only the warnings a request can get to.',
    facts: [
      ['Our test', '60 warnings in. 7 kept, and all 7 were real problems'],
      ['Made by', 'A team of three, as our college project'],
    ],
    note: 'This is the real graph from our test on two open-source apps, one of them built to be hacked. We marked the answers ourselves, so it’s an early result.',
    how: [
      ['The hard part', 'Code doesn’t always say which part will run next. When Ravel can’t work it out, it says “unknown” and keeps the warning, because hiding a real problem is worse than showing an extra one.'],
      ['What didn’t work', 'We tried letting an AI judge the warnings. A small one called a real problem safe, so that feature ships switched off.'],
      ['How it’s checked', 'More than 190 tests, 98.3% precision on the public PyCG benchmark, and one command that repeats the whole test.'],
    ],
    tools: 'Python, tree-sitter, Jedi, NetworkX, FastAPI, Next.js',
    links: [{ label: 'Code on GitHub', href: RAVEL.github }, { label: 'Read the test results', href: RAVEL.benchmark }],
  },
  {
    id: 'scout',
    title: 'Opportunity Scout',
    lead: 'Reads thousands of job ads every morning and picks the few worth your time.',
    body: 'It throws out the wrong ones first, the way you’d sort your post. Then AI reads what’s left, picks the best three to five and writes a short message for each. It never sends anything. You do.',
    forYou: 'the same idea can sort enquiries, orders or applications.',
    facts: [
      ['Every morning', 'About 3,400 job ads from 81 companies'],
      ['Made by', 'Just me'],
    ],
    how: [
      ['The hard part', 'Keeping the AI honest. A message may only use facts from your own profile, and a second AI checks every one.'],
      ['What I decided', 'Simple rules go first and AI goes last. That way a morning’s run costs a few cents, or nothing.'],
      ['How it’s checked', 'More than 150 tests, plus 13 real job ads that were judged by hand, including the ones that caught mistakes.'],
    ],
    tools: 'Python, Pydantic, SQLite, Groq',
    links: [{ label: 'Code on GitHub', href: 'https://github.com/shreychechani/Opportunity-Scout' }],
  },
  {
    id: 'security-room',
    title: 'Ravel Security Room',
    lead: 'AI fixes the problem, then waits for your yes.',
    body: 'A team of AI helpers checks each security warning, repairs the real problem and tests the repair. Then everything stops until the right person says “approved”.',
    forYou: 'AI that does the work, while you keep the final say.',
    facts: [
      ['Made in', 'Four days, for a competition'],
      ['Made by', 'A team of three'],
    ],
    how: [
      ['The hard part', 'Making “a person decides” impossible to get around. Only the owner’s own account can approve, and the chat app refuses everyone else.'],
      ['What we decided', 'The proof comes from tracing the code, not from an AI’s opinion.'],
      ['How it’s checked', '136 tests, and anyone can run all eight steps on their own computer in about five minutes.'],
    ],
    tools: 'Python, Switch, Claude Code, Ravel',
    links: [
      { label: 'Watch the 3-minute video', href: 'https://www.youtube.com/watch?v=6GzCkDI_PWw' },
      { label: 'Code on GitHub', href: 'https://github.com/shreychechani/ravel-security-room' },
    ],
  },
  {
    id: 'delta',
    title: 'Delta Radar',
    lead: 'Tells you when new research matters to your work.',
    body: 'Far more research comes out than anyone can read. Tell Delta Radar what you’re working on, and it hands you three papers at most, with the exact sentence that matters marked.',
    facts: [
      ['Where it is now', 'Still being built, so you can’t install it yet'],
      ['Made by', 'Just me'],
    ],
    how: [
      ['The hard part', 'Learning what you work on without sharing your code. Before any AI reads a word, a filter takes out code, file paths and passwords, and when in doubt it deletes.'],
      ['What I decided', 'Free, open source and on your own computer. My first plan was a paid website. I dropped it after people told me how they really find papers.'],
      ['How it’s checked', 'About 2,000 tests so far. Before release, it has to beat the free alternatives in a blind test.'],
    ],
    tools: 'Python, SQLite, FastEmbed, Pydantic',
    links: [{ label: 'Follow it on GitHub', href: 'https://github.com/shreychechani/Delta-Radar' }],
  },
  {
    id: 'gpt2',
    title: 'A small GPT-2',
    lead: 'The kind of AI behind ChatGPT, built small and from scratch.',
    body: 'A GPT-2 style model in plain PyTorch. Text is cut into tokens, and each token normally compares itself with every one before it, which gets slow on long text. Ours compares only with nearby blocks, then sends each token to 2 of 4 small expert networks.',
    facts: [
      ['Size', '33.5 million parameters, 6 blocks, 6 attention heads'],
      ['Where it is now', 'Built and tested, but not fully trained yet'],
      ['Made by', 'A team of two, for a course'],
    ],
    how: [
      ['The hard part', 'Skipping work without changing the answer. The fast sliding window has to match a slow, simple version of itself to within 0.00001.'],
      ['What we decided', 'Change one thing at a time. Every planned run uses the same data and settings, so we’ll know which idea helped.'],
      ['How it’s checked', '11 tests, including one that proves a word can never peek at the words after it. The full training run is still to come.'],
    ],
    tools: 'Python, PyTorch, tiktoken, Kaggle GPUs',
    links: [{ label: 'Code on GitHub', href: 'https://github.com/shreychechani/GPT2-SparseAttn-MOE' }],
  },
]

export const MORE = [
  {
    id: 'route',
    title: 'Emergency Route Finder',
    text: 'Finds the quickest road from an accident in Jaipur to a hospital. If that road is too busy, it suggests another hospital that’s easier to reach.',
    how: 'It searches the city’s real road map, about 110,000 points and 400 hospitals, with a shortest-path search (Dijkstra) written from scratch. The traffic is simulated.',
    tools: 'Python, Flask, OpenStreetMap',
    links: [
      { label: 'Try the real one', href: 'https://emergency-route-finder.onrender.com' },
      { label: 'Code on GitHub', href: 'https://github.com/shreychechani/Emergency-Route-Finder' },
    ],
  },
  {
    id: 'meetcut',
    title: 'MeetCut',
    text: 'Listens to a recorded meeting, writes the notes and to-dos, and emails them to everyone.',
    how: 'One recording goes through six steps, from sound to text to a PDF in your inbox. If the email fails, the notes are still safe. Made by a team of two, for a course.',
    tools: 'React, Node.js, MongoDB, Whisper, Groq',
    links: [{ label: 'Code on GitHub', href: 'https://github.com/shreychechani/MeetCut' }],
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
