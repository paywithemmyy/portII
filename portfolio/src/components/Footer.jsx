import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__name">
          <span>&lt;</span>Emmy<span>/&gt;</span>
        </p>
        <p className="footer__copy">
          Designed & built by Olaide Olamide · {new Date().getFullYear()}
        </p>
        <div className="footer__links">
          <a href="https://github.com/paywithemmyy" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/olamide-olaide-85b1663a5" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://x.com/whyemmyy" target="_blank" rel="noreferrer">Twitter</a>
        </div>
      </div>
    </footer>
  );
}
