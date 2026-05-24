import { useInView } from "../hooks/useInView";
import "./Projects.css";

const PROJECTS = [
  {
    id: 1,
    title: "FlixEmmy",
    desc: "Netflix-style movie discovery app. Browse trending films, search titles, manage a watchlist — powered by the TMDB API.",
    tags: ["React", "Vite", "TMDB API", "CSS"],
    github: "https://github.com/paywithemmyy/flixemmy",
    live: "https://flixemmy.vercel.app",
    emoji: "🎬",
    featured: true,
  },
  {
    id: 2,
    title: "GitHub Worth",
    desc: "Calculate the dollar value of any GitHub profile. Stars, forks, followers — all converted into a worth score with animated reveal.",
    tags: ["React", "GitHub API", "CSS"],
    github: "https://github.com/paywithemmyy/github-worth",
    live: "https://github-worth-emmy.vercel.app",
    emoji: "💰",
    featured: true,
  },
  {
    id: 3,
    title: "Job Application Tracker",
    desc: "Kanban-style job hunt manager. Drag & drop across stages, list view, stats bar, and localStorage persistence.",
    tags: ["React", "Context API", "CSS"],
    github: "https://github.com/paywithemmyy/job-tracker",
    live: "#",
    emoji: "📋",
    featured: true,
  },
  {
    id: 4,
    title: "Emmy Rollover Tracker",
    desc: "Sports betting rollover tracker with Chart.js visualisations, daily targets, and full localStorage persistence.",
    tags: ["JavaScript", "Chart.js", "CSS"],
    github: "https://github.com/paywithemmyy",
    live: "https://emmysport.fun",
    emoji: "📊",
  },
  {
    id: 5,
    title: "Trade With FMX",
    desc: "P2P crypto trading landing page with live price ticker, testimonials, and WhatsApp CTA. Deployed on custom domain.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/paywithemmyy",
    live: "https://tradewithfmx.com",
    emoji: "₿",
  },
  {
    id: 6,
    title: "Emmy FLIP GAME",
    desc: "3D coin-flip game with neo-brutalist UI, Web Audio API sound effects, and daily randomised odds.",
    tags: ["JavaScript", "CSS3", "Web Audio API"],
    github: "https://github.com/paywithemmyy",
    live: "https://emmyflipcoin.shop",
    emoji: "🎲",
  },
];

function ProjectCard({ project, index }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className={`project-card ${project.featured ? "project-card--featured" : ""} reveal ${inView ? "revealed" : ""}`}
      style={{ "--delay": `${index * 0.1}s` }}
    >
      <div className="project-card__top">
        <span className="project-card__emoji">{project.emoji}</span>
        <div className="project-card__links">
          <a href={project.github} target="_blank" rel="noreferrer" title="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
          </a>
          {project.live !== "#" && (
            <a href={project.live} target="_blank" rel="noreferrer" title="Live">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>
            </a>
          )}
        </div>
      </div>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__desc">{project.desc}</p>
      <div className="project-card__tags">
        {project.tags.map(t => <span key={t} className="project-card__tag">{t}</span>)}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="section__header">
        <p className="section__label">// what i've built</p>
        <h2 className="section__title">Projects</h2>
      </div>
      <div className="projects__grid">
        {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
      </div>
    </section>
  );
}
