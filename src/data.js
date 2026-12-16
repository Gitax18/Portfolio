// In text, **double asterisks** make bold and [words](url) make a link.

import readmelyScreen from './assets/readmely.webp'
import readmelyScreenMobile from './assets/readmely-mobile.webp'
import tallyScreen from './assets/tally.webp'
import tallyScreenMobile from './assets/tally-mobile.webp'
import trackcodeScreen from './assets/trackcode.webp'
import trackcodeScreenMobile from './assets/trackcode-mobile.webp'
import woodshedScreen from './assets/woodshed.webp'
import woodshedScreenMobile from './assets/woodshed-mobile.webp'

export const profile = {
  name: 'Gitanshu Sankhla',
  role: 'Go backend & AI developer',
  location: 'Gandhinagar, India',
  github: 'https://github.com/Gitax18',
  linkedin: 'https://www.linkedin.com/in/gitanshu-sankhla',
  resume: 'https://drive.google.com/file/d/1lFvSMgc5k-WOewiOgT6b6ohYjuErJUlm/view',
  // Web3Forms access key for the contact form, read from VITE_WEB3FORMS_KEY at build time.
  contactFormKey: import.meta.env.VITE_WEB3FORMS_KEY ?? '',
  about:
    'I build the parts that sit behind an API: Go services on Postgres, job queues, and LLM pipelines that have to cite their sources.',
  now:
    'Right now I’m doing my M.Sc. IT at Dhirubhai Ambani University and building [Readmely](https://readmely.gitanshu.me), [Tally](https://tally.gitanshu.me) and [TrackCode](https://trackcode.gitanshu.me). Most of what I make starts at a hackathon and keeps going after it ends.',
}

export const experience = [
  {
    role: 'Software Engineer Intern',
    company: 'Stealth startup',
    place: 'Remote',
    start: 'Jan 2026',
    end: 'Jun 2026',
    points: [
      'Built a Go file server microservice for batch processing and the GCP migration, cutting cloud costs by **15%**.',
      'Built an attachment-based phishing simulation service that tracks whether each email is opened, clicked or submitted.',
      'Implemented a chain-of-thought AI service on xAI Grok that writes email templates for each user.',
      'Optimised Dockerfile build scripts, cutting build time by **39%**, from 36 to about 22 minutes.',
    ],
    stack: ['Go', 'GCP', 'Docker', 'xAI Grok'],
  },
]

// Newest first. Each project has one description and three points: how it works, a detail, where it runs.
// The screens are the top of each live site, at 1440 x 900 and as it looks on a phone.
export const projects = [
  {
    id: 'woodshed',
    title: 'Woodshed',
    date: 'Dec 2026',
    screen: woodshedScreen,
    screenMobile: woodshedScreenMobile,
    description: 'Practise guitar with any song. It lifts the guitar out, so you can learn the part by ear or mute it and play along with the rest of the band.',
    points: [
      'A FastAPI server queues each song in SQLite, and a separate worker splits it with a Mel-Band RoFormer model.',
      'Names the chords from the separated guitar, and shows how sure it is about each one.',
      'Runs on your own computer, natively on Apple Silicon, so songs are never uploaded.',
    ],
    tags: ['Python', 'FastAPI', 'PyTorch', 'React', 'TypeScript'],
    repo: 'https://github.com/Gitax18/woodshed',
    live: 'https://woodshed.gitanshu.me',
  },
  {
    id: 'trackcode',
    title: 'TrackCode',
    date: 'Dec 2026',
    screen: trackcodeScreen,
    screenMobile: trackcodeScreenMobile,
    description: 'A daily coding challenge with friends. Solve one DSA problem a day on LeetCode or TakeUForward, and a shared board shows who kept their streak.',
    points: [
      'A Node worker looks for new solves every five minutes and sends reminders by email or Telegram.',
      'TakeUForward doesn’t show when a problem was solved, so the worker compares daily totals.',
      'Runs on Vercel, with the worker on Heroku and one Postgres database between them.',
    ],
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Heroku', 'Vercel'],
    live: 'https://trackcode.gitanshu.me',
  },
  {
    id: 'tally',
    title: 'Tally',
    date: 'Nov 2026',
    screen: tallyScreen,
    screenMobile: tallyScreenMobile,
    description: 'Web analytics you host yourself, without cookies. A 787-byte script shows your visitors, top pages and traffic sources, and IP addresses are never stored.',
    points: [
      'The Go server replies before the database write. Events wait in a bounded queue and are dropped and counted when it’s full, and one writer saves them to Postgres in order, so visits need no locking.',
      'Visitors are counted by a salted hash that changes daily. Shutdown drains the queue: in local load tests, 6 of 6 shutdowns lost no accepted events, and 2,000 of 2,000 open visits carried on after a restart with no duplicates.',
      'In the same tests it took about 500 events/s with no drops, and the API answered a 30-day view of 1M events in 125 ms. One commit per event caps writes at about 610–670 events/s, and at 10M events the 12-month view times out, so I wrote up how I’d scale past both.',
    ],
    tags: ['Go', 'Next.js', 'PostgreSQL', 'Heroku', 'Vercel'],
    repo: 'https://github.com/Gitax18/tally',
    live: 'https://tally.gitanshu.me',
  },
  {
    id: 'readmely',
    title: 'Readmely',
    date: 'Nov 2026',
    screen: readmelyScreen,
    screenMobile: readmelyScreenMobile,
    description: 'Docs for any GitHub repo. Paste a link to get a README, architecture and database diagrams, and context files for AI coding tools.',
    points: [
      'A Go API hands work to Python AI workers through a job queue in Postgres, with a Next.js frontend.',
      'Uses RAG to pick the files that matter most, then checks that every file the AI cites really exists.',
      'A Python eval harness scores 30 of its READMEs from 15 public repos. 8 rule checks passed 29 of 30, so they can’t tell models apart, and a GPT-4o judge on a written rubric gave the same score twice 87–100% of the time. Checking the judge against my own ratings is still in progress.',
    ],
    tags: ['Go', 'Python', 'Next.js', 'PostgreSQL', 'AWS'],
    repo: 'https://github.com/Gitax18/readmely',
    live: 'https://readmely.gitanshu.me',
  },
]

export const achievements = [
  {
    date: '2023',
    title: 'Won the Docker AI/ML Hackathon',
    text: 'With ReadMeAI, an AI README generator',
    link: { label: 'Read about it on the Docker blog', url: 'https://www.docker.com/blog/readmeai-an-ai-powered-readme-generator-for-developers/' },
  },
  {
    date: '2025',
    title: 'Top 100 at NAMESPACE HackHazards',
    text: 'Out of 3,000+ ideas and 800+ submissions, with Docomate AI',
  },
]

export const blog = [
  {
    title: 'ReadMeAI: An AI-powered README Generator for Developers',
    where: 'Docker blog',
    text: 'Upload your code, describe it, and get Markdown you can edit.',
    url: 'https://www.docker.com/blog/readmeai-an-ai-powered-readme-generator-for-developers/',
  },
]

export const skills = [
  { group: 'Languages', items: ['Go', 'Python', 'TypeScript', 'C++'] },
  { group: 'Backend', items: ['REST', 'OpenAPI', 'gRPC', 'Gin', 'Chi', 'Fiber', 'FastAPI', 'Express'] },
  { group: 'Data', items: ['PostgreSQL', 'pgvector', 'Redis', 'MongoDB', 'Pinecone'] },
  { group: 'AI and LLMs', items: ['RAG', 'Embeddings', 'Vector search', 'Structured output', 'LangChain', 'LangGraph'] },
  { group: 'Cloud and DevOps', items: ['Docker', 'Kubernetes', 'AWS', 'GCP', 'GitHub Actions', 'Linux'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
]

export const community = [
  {
    date: 'Since Aug 2026',
    title: 'Programming Club, Dhirubhai Ambani University',
    role: 'Batch representative',
    text: 'During my M.Sc. IT at DAU, I contribute to the BlindC event, supervise intra-college competitive programming contests, and help run the club’s contests and events.',
  },
  {
    date: 'Since Aug 2026',
    title: 'Microsoft Student Technical Club (MSTC), Dhirubhai Ambani University',
    role: 'Member',
    text: 'Also at DAU during my M.Sc. IT. I was a problem setter and project judge for the RepoReboot ’26 hackathon, and I mentor juniors and contribute to club activities.',
  },
  {
    date: '2025',
    title: 'GDG Jodhpur',
    role: 'Volunteer',
    text: 'Active member of the developer community in Jodhpur. I volunteered backstage at DevFest ’25 Jodhpur, where I managed registrations, helped plan the event, and coordinated on-site tasks on the day.',
  },
]
