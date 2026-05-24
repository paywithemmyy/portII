import { useInView } from "../hooks/useInView";
import "./Skills.css";

const SKILLS = [
  { name: "HTML5",             level: 90, icon: "🌐", cat: "Core" },
  { name: "CSS3",              level: 85, icon: "🎨", cat: "Core" },
  { name: "JavaScript",        level: 80, icon: "⚡", cat: "Core" },
  { name: "React",             level: 72, icon: "⚛️",  cat: "Framework" },
  { name: "Vite",              level: 70, icon: "🚀", cat: "Tooling" },
  { name: "Git & GitHub",      level: 75, icon: "🐙", cat: "Tooling" },
  { name: "Responsive Design", level: 88, icon: "📱", cat: "Core" },
  { name: "REST APIs",         level: 68, icon: "🔌", cat: "Integration" },
  { name: "localStorage",      level: 82, icon: "💾", cat: "Integration" },
  { name: "CSS Animations",    level: 80, icon: "✨", cat: "Core" },
  { name: "Context API",       level: 65, icon: "🧠", cat: "Framework" },
  { name: "Vercel Deploy",     level: 85, icon: "▲",  cat: "Tooling" },
];

function SkillBar({ skill, index }) {
  const [ref, inView] = useInView();

  return (
    <div ref={ref} className={`skill reveal ${inView ? "revealed" : ""}`} style={{ "--delay": `${index * 0.05}s` }}>
      <div className="skill__top">
        <span className="skill__icon">{skill.icon}</span>
        <span className="skill__name">{skill.name}</span>
        <span className="skill__cat">{skill.cat}</span>
        <span className="skill__pct">{skill.level}%</span>
      </div>
      <div className="skill__track">
        <div
          className="skill__fill"
          style={{ "--w": inView ? `${skill.level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="section__header">
        <p className="section__label">// what i know</p>
        <h2 className="section__title">Skills</h2>
      </div>
      <div className="skills__grid">
        {SKILLS.map((s, i) => <SkillBar key={s.name} skill={s} index={i} />)}
      </div>
    </section>
  );
}
