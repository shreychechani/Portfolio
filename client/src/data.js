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

export const FEATURED = [
  {
    id: 'security-room',
    title: 'Ravel Security Room',
    lead: 'AI agents triage security findings in a team chat, and nothing merges until a human says yes.',
    body: 'Agents dismiss the findings no request can reach, using Ravel’s call graph as proof. They fix the real one on a branch, scan again to show it is gone, then wait for approval. Built in four days for the Flip the Switch hackathon, with 136 tests.',
    tech: 'Python, Switch, Claude Code',
    links: [
      { label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=6GzCkDI_PWw' },
      { label: 'Code on GitHub', href: 'https://github.com/shreychechani/ravel-security-room' },
    ],
  },
  {
    id: 'scout',
    title: 'Opportunity Scout',
    lead: 'Reads thousands of job posts every morning and hands back the three to five worth writing to.',
    body: 'Plain rules drop most roles before any model runs. The rest get a fit score, a named person to contact, and a short draft that may only claim what is in your profile. A second model checks each draft. Scout never sends anything; you do.',
    tech: 'Python, Pydantic, SQLite, Groq',
    links: [{ label: 'Code on GitHub', href: 'https://github.com/shreychechani/Opportunity-Scout' }],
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
  {
    id: 'delta',
    title: 'Delta Radar',
    lead: 'Point it at your own work and get only the new papers that matter to it.',
    body: 'An open-source research radar where every claim links to the exact sentence it came from. Designed to run on your machine with your own model, or inside Claude Code and Cursor through MCP.',
    status: 'In progress: just started, and being built in public.',
    tech: 'Python, MCP',
    links: [{ label: 'Follow it on GitHub', href: 'https://github.com/shreychechani/Delta-Radar' }],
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
