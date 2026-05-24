import { useInView } from "../hooks/useInView";
import "./Experience.css";

const TIMELINE = [
  {
    id: 1,
    role: "Frontend Developer (Self-Directed)",
    org: "Independent",
    period: "2023 — Present",
    type: "dev",
    icon: "⚡",
    points: [
      "Built and deployed 6+ full React & vanilla JS projects to production",
      "Integrated TMDB, GitHub, and exchange-rate APIs into live applications",
      "Configured custom domains (Hostinger + GitHub Pages + Vercel) for 4 projects",
      "Set up Google Analytics, EmailJS, and Paystack on live projects",
    ],
  },
  {
    id: 2,
    role: "P2P Crypto Trader",
    org: "Trade With FMX",
    period: "2022 — Present",
    type: "business",
    icon: "₿",
    points: [
      "Operate a personal P2P trading service handling digital fund transfers",
      "Built and deployed the tradewithfmx.com landing page with live price ticker",
      "Manage client relationships through trust-based, transparent execution",
    ],
  },
  {
    id: 3,
    role: "Store Officer / Customer Service",
    org: "Dulux Colour Centre — NYSC Posting",
    period: "2023 — 2024",
    type: "work",
    icon: "🏢",
    points: [
      "Managed daily storekeeping operations and inventory reconciliation",
      "Identified and resolved a recurring stock discrepancy through a 3-month audit",
      "Advised walk-in customers on product selection and paint solutions",
      "Introduced a standardised coding protocol that eliminated stock errors",
    ],
  },
  {
    id: 4,
    role: "B.Sc. Agriculture",
    org: "Olabisi Onabanjo University",
    period: "2017 — 2023",
    type: "edu",
    icon: "🎓",
    points: [
      "Graduated with a degree in Agricultural Sciences",
      "Developed strong analytical, research, and data-interpretation skills",
      "Transitioned into tech through self-directed learning post-graduation",
    ],
  },
];

function TimelineItem({ item, index }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className={`timeline__item timeline__item--${item.type} reveal ${inView ? "revealed" : ""}`}
      style={{ "--delay": `${index * 0.15}s` }}
    >
      <div className="timeline__icon">{item.icon}</div>
      <div className="timeline__body">
        <div className="timeline__header">
          <div>
            <h3 className="timeline__role">{item.role}</h3>
            <p className="timeline__org">{item.org}</p>
          </div>
          <span className="timeline__period">{item.period}</span>
        </div>
        <ul className="timeline__points">
          {item.points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="experience section">
      <div className="section__header">
        <p className="section__label">// my journey</p>
        <h2 className="section__title">Experience</h2>
      </div>
      <div className="timeline">
        {TIMELINE.map((item, i) => (
          <TimelineItem key={item.id} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
