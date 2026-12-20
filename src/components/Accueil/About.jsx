import './About.css';
import {
  TbBulb, TbCode, TbCpu, TbDeviceMobile, TbMapPin, TbNetwork, TbSchool, TbSettings, TbTransfer, TbUsers,
} from 'react-icons/tb';

const SKILLS = {
  'Langages': {
    icon: TbCode,
    items: ['Java', 'Python', 'C#', 'TypeScript', 'OCaml', 'VHDL', 'SQL'],
  },
  'Réseaux & systèmes': {
    icon: TbNetwork,
    items: ['TCP/IP', 'OSPF', 'BGP', 'VLAN', 'VPN IPsec', 'DHCP / DNS', 'Kathará', 'FRRouting', 'Cisco Packet Tracer'],
  },
  'Systèmes répartis': {
    icon: TbTransfer,
    items: ['Java RMI', 'Sockets TCP', 'Programmation concurrente', 'Intergiciels'],
  },
  'Matériel & embarqué': {
    icon: TbCpu,
    items: ['FPGA (Nexys 4)', 'SPI', 'UART', 'Machines à états', 'IoT'],
  },
  'Développement web & mobile': {
    icon: TbDeviceMobile,
    items: ['Spring Boot', 'Angular', 'Flutter', '.NET', 'Flask', 'API REST', 'JWT'],
  },
  'DevOps, données & IA': {
    icon: TbSettings,
    items: ['Docker', 'Jenkins (CI/CD)', 'Git', 'AWS', 'MySQL', 'Oracle', 'Machine Learning', 'NLP'],
  },
};

const LANGS = [
  { name: 'Arabe', level: 'Maternelle', pct: 100 },
  { name: 'Français', level: 'Courant', pct: 85 },
  { name: 'Anglais', level: 'Bon niveau', pct: 72 },
  { name: 'Espagnol', level: 'Débutant', pct: 30 },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="divider" />
        <h2 className="section-title">À propos de <span>moi</span></h2>
        <p className="section-subtitle">Compétences & profil</p>

        <div className="about__grid">
          {/* Bio */}
          <div className="about__bio">
            <div className="about__bio-card">
              <div className="about__bio-icon"><TbSchool aria-hidden="true" /></div>
              <div>
                <strong>Formation</strong>
                <p>Diplôme d'ingénieur Informatique & Télécommunications, parcours ASR — ENSEEIHT, Toulouse INP (2026 – 2028)</p>
                <p>Licence Génie Logiciel & SI — IIT Sfax (2023 – 2026)</p>
              </div>
            </div>
            <div className="about__bio-card">
              <div className="about__bio-icon"><TbMapPin aria-hidden="true" /></div>
              <div>
                <strong>Localisation</strong>
                <p>Toulouse, France</p>
              </div>
            </div>
            <div className="about__bio-card">
              <div className="about__bio-icon"><TbBulb aria-hidden="true" /></div>
              <div>
                <strong>Intérêts</strong>
                <p>Réseaux, intelligence artificielle, piano, voyages & nouvelles cultures</p>
              </div>
            </div>
            <div className="about__bio-card">
              <div className="about__bio-icon"><TbUsers aria-hidden="true" /></div>
              <div>
                <strong>Engagement</strong>
                <p>Membre active de l'IEEE Student Branch IIT Sfax · Bénévole au Lions Club</p>
              </div>
            </div>

            {/* Langues */}
            <div className="about__langs">
              <h3>Langues</h3>
              {LANGS.map(l => (
                <div key={l.name} className="about__lang">
                  <div className="about__lang-label">
                    <span>{l.name}</span>
                    <span className="about__lang-level">{l.level}</span>
                  </div>
                  <div className="about__lang-bar">
                    <div className="about__lang-fill" style={{ width: `${l.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="about__skills">
            {Object.entries(SKILLS).map(([cat, { icon, items }]) => (
              <div key={cat} className="about__skill-group">
                <h4 className="about__skill-cat">
                  <span className="about__skill-icon">{icon({ "aria-hidden": true })}</span>
                  {cat}
                </h4>
                <div className="about__skill-tags">
                  {items.map(s => (
                    <span key={s} className="about__tag">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}