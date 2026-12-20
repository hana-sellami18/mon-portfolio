import './VieAssociative.css';
import { TbHeartHandshake, TbUsersGroup } from 'react-icons/tb';

const ENGAGEMENTS = [
  {
    icon: TbUsersGroup,
    org: 'IEEE Student Branch — IIT Sfax',
    role: 'Membre active',
    desc: 'Participation à la vie du club scientifique et technologique de l\'école : ateliers et formations (cybersécurité, Arduino & IoT, design graphique).',
    tags: ['Club scientifique', 'Ateliers techniques', 'Travail en équipe'],
  },
  {
    icon: TbHeartHandshake,
    org: 'Lions Club',
    role: 'Bénévole',
    desc: 'Participation à des actions solidaires et caritatives.',
    tags: ['Bénévolat', 'Solidarité'],
  },
];

export default function VieAssociative() {
  return (
    <section className="assoc" id="associatif">
      <div className="container">
        <div className="divider" />
        <h2 className="section-title">Vie <span>associative</span></h2>
        <p className="section-subtitle">Clubs et bénévolat</p>

        <div className="assoc__grid">
          {ENGAGEMENTS.map(e => (
            <div key={e.org} className="assoc__card">
              <div className="assoc__icon"><e.icon aria-hidden="true" /></div>
              <div>
                <span className="assoc__role">{e.role}</span>
                <h3 className="assoc__org">{e.org}</h3>
                <p className="assoc__desc">{e.desc}</p>
                <div className="assoc__tags">
                  {e.tags.map(t => <span key={t}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
