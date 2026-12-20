import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">Hana<span>.</span></span>
          <p>Élève ingénieure ENSEEIHT — Réseaux, systèmes & développement</p>
        </div>
        <div className="footer__links">
          <a href="mailto:hana.sellami@etu.toulouse.fr">hana.sellami@etu.toulouse.fr</a>
          <a href="https://www.linkedin.com/in/hana-sellami-42459135b/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/hana-sellami18" target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} Hana Sellami — Tous droits réservés</p>
      </div>
    </footer>
  );
}