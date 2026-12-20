import { useState } from 'react';
import './Experience.css';
import {
  TbBinary, TbCode, TbCpu, TbDeviceGamepad2, TbExternalLink, TbFileDescription, TbMapPin, TbNetwork, TbPaw, TbPlant2, TbRobot, TbRun, TbToolsKitchen2, TbTransfer, TbWorld,
} from 'react-icons/tb';

const EXPERIENCES = [
  {
    company: 'Institut International de Technologie (IIT) – Sfax',
    role: 'Stagiaire en marketing et communication',
    tech: 'Communication / Marketing digital / Événementiel',
    period: 'Juil. – Août 2026',
    location: 'Sfax, Tunisie',
    badge: null,
    tasks: [
      'Participation à l\'organisation d\'événements : journées portes ouvertes, salons et forums.',
      'Contribution aux actions de communication et de promotion des formations auprès des étudiants.',
      'Développement de compétences en marketing digital et en travail en équipe.',
    ],
  },
  {
    company: 'ASM – All Soft Multimédia',
    role: 'Développeuse Full-Stack – Projet de Fin d\'Études (PFE)',
    tech: 'Spring Boot / Angular / Flutter / IA',
    period: 'Fév – Juin 2026',
    location: 'Sfax, Tunisie',
    badge: null,
    tasks: [
      'Développement d\'une plateforme intelligente de gestion des stages intégrant une application mobile Flutter et une interface web Angular.',
      'Conception du backend Spring Boot et développement d\'API REST sécurisées.',
      'Sécurisation des accès par authentification JWT et gestion des rôles et des autorisations.',
      'Gestion complète du cycle de candidature et suivi des stages.',
      'Conception d\'un module d\'intelligence artificielle pour l\'analyse de CV et le scoring de compatibilité compétences/offres.',
      'Mise en place d\'une démarche DevOps : intégration et déploiement continus avec Jenkins, conteneurisation avec Docker.',
    ],
  },
  {
    company: 'ASM – All Soft Multimédia',
    role: 'Stagiaire Développeuse Full-Stack – Projet de Fin d\'Année (PFA)',
    tech: 'Angular / Flask / Python',
    period: 'Juin – Juillet 2025',
    location: 'Sfax, Tunisie',
    badge: null,
    tasks: [
      'Développement d\'une application web de résumé automatique de documents basée sur l\'IA.',
      'Développement du backend en Python (Flask) pour le traitement et l\'analyse de texte.',
      'Intégration de modèles de summarization T5 et BART.',
      'Implémentation d\'algorithmes RAKE et TextRank pour l\'extraction de mots-clés.',
      'Développement d\'une interface web Angular pour soumettre et visualiser les résumés.',
    ],
  },
];

const PROJECTS = [
  {
    id: 1,
    title: 'Interconnexion d\'AS — construction d\'un opérateur réseau',
    desc: 'Projet de groupe ENSEEIHT : chaque groupe construit un système autonome (AS) jouant le rôle d\'un opérateur, puis l\'interconnecte avec les AS des autres groupes. Routage OSPF à l\'intérieur de l\'AS et BGP entre AS, accès Internet pour une entreprise et des particuliers (DHCP, DNS, NAT), QoS pour la VoIP. Ma partie : le site secondaire de l\'entreprise et le VPN site-à-site qui le relie au site principal, ainsi que l\'accès sécurisé d\'un employé distant.',
    tech: ['Docker', 'Kathará', 'FRRouting', 'OSPF', 'BGP', 'VPN IPsec', 'DHCP', 'DNS'],
    category: 'Réseaux',
    icon: TbWorld,
    badge: 'En cours',
    demo: '',
    github: '',
  },
  {
    id: 2,
    title: 'Téléchargement parallèle réparti',
    desc: 'Infrastructure de téléchargement de gros fichiers depuis plusieurs sources en parallèle, sur le principe de BitTorrent. Un annuaire central accessible en RMI recense les fichiers disponibles sur chaque client ; un démon sur chaque client sert des fragments de fichiers via des sockets TCP ; le client de téléchargement récupère les fragments en parallèle (un thread par source) puis les réassemble. Mesure du gain selon le nombre de sources avec bande passante limitée (tc), reprise d\'un fragment sur une autre source en cas de panne.',
    tech: ['Java', 'RMI', 'Sockets TCP', 'Threads', 'Systèmes répartis'],
    category: 'Systèmes répartis',
    icon: TbTransfer,
    badge: 'En cours',
    demo: '',
    github: '',
  },
  {
    id: 3,
    title: 'Maître SPI et joystick sur FPGA',
    desc: 'Mini-projet individuel d\'architecture des ordinateurs : communication entre une carte FPGA Nexys 4 et un joystick PmodJSTK via le protocole SPI. Conception d\'un composant d\'échange d\'un octet (machine à états, mode 0), d\'un maître SPI multi-octets validé par testbench avec un esclave de calcul logique, puis d\'un maître dédié au joystick, avec affichage de la position sur les afficheurs 7 segments.',
    tech: ['VHDL', 'FPGA', 'Nexys 4', 'SPI', 'Machines à états', 'Testbench'],
    category: 'FPGA & Embarqué',
    icon: TbCpu,
    badge: 'En cours',
    demo: '',
    github: '',
  },
  {
    id: 4,
    title: 'UART — émission/réception série en VHDL',
    desc: 'Conception d\'une UART (liaison RS232, sans bit de parité) décomposée en unités : génération des signaux de cadencement de l\'émission et de la réception, unité d\'émission avec buffer et registre à décalage, unité de réception avec suréchantillonnage ×16 pour se resynchroniser sur le bit de start. Validation par simulation des chronogrammes.',
    tech: ['VHDL', 'UART', 'RS232', 'FPGA', 'Simulation'],
    category: 'FPGA & Embarqué',
    icon: TbBinary,
    demo: '',
    github: '',
  },
  {
    id: 5,
    title: 'Compilateur du langage RAT en OCaml',
    desc: 'Extension, en binôme, d\'un compilateur écrit en OCaml pour un petit langage impératif. Ajout des listes (types paramétriques, longueur, accès, concaténation), des boucles for et for-each, et des listes en compréhension à la Python. Travail sur les quatre passes : gestion des identifiants, typage, placement mémoire et génération de code, avec tests unitaires et d\'intégration.',
    tech: ['OCaml', 'Compilation', 'Programmation fonctionnelle', 'Typage', 'Git'],
    category: 'Langages',
    icon: TbCode,
    badge: 'En cours',
    demo: '',
    github: '',
  },
  {
    id: 6,
    title: 'Réseau d\'entreprise multi-sites',
    desc: 'Conception d\'un réseau d\'entreprise sur deux sites : segmentation par VLAN et routage inter-VLAN, routage OSPF entre les sites, adressage dynamique par DHCP, sécurisation par ACL et administration à distance en SSH.',
    tech: ['Cisco Packet Tracer', 'VLAN', 'OSPF', 'DHCP', 'ACL', 'SSH'],
    category: 'Réseaux',
    icon: TbNetwork,
    demo: '',
    github: '',
  },
  {
    id: 7,
    title: 'Résumé automatique de documents IA',
    desc: 'Développement d\'une application web de résumé automatique de documents basée sur l\'intelligence artificielle. Intégration de modèles T5 et BART pour la summarization, algorithmes RAKE et TextRank pour l\'extraction de mots-clés, avec une interface Angular interactive.',
    tech: ['Angular', 'Flask', 'Python', 'T5', 'BART', 'RAKE', 'TextRank'],
    category: 'IA & Web',
    icon: TbRobot,
    demo: '',
    github: 'https://github.com/hana-sellami18/pfa-project',
  },
  {
    id: 8,
    title: 'Architecture Microservices Restaurant',
    desc: 'Conception et développement d\'un système de gestion de restaurant basé sur une architecture microservices. Inclut des microservices métiers, API REST, documentation Swagger et gestion des exceptions.',
    tech: ['Spring Boot', 'Eureka', 'Config Server', 'API Gateway', 'Swagger', 'MySQL'],
    category: 'Backend',
    icon: TbToolsKitchen2,
    demo: '',
    github: 'https://github.com/hana-sellami18/mon-projet-microservices',
  },
  {
    id: 9,
    title: 'Smart Agriculture — IA & IoT',
    desc: 'Conception d\'un système agricole intelligent pour l\'optimisation de l\'irrigation. Module Computer Vision pour la détection du stress hydrique et des maladies foliaires par analyse d\'images (CNN / transfer learning). Intégration IoT pour la collecte temps réel des données capteurs (humidité sol, niveau des puits, débit d\'eau). Agrégation de données météorologiques via API externe pour générer des recommandations d\'irrigation et des alertes automatiques.',
    tech: ['Python', 'CNN', 'Transfer Learning', 'IoT', 'Computer Vision', 'TensorFlow', 'API REST'],
    category: 'IA & IoT',
    icon: TbPlant2,
    demo: '',
    github: '',
  },
  {
    id: 10,
    title: 'Application de gestion vétérinaire',
    desc: 'Développement d\'une application de gestion de données pour vétérinaire en ligne avec opérations CRUD complètes pour un traitement et une administration efficaces des informations médicales des animaux.',
    tech: ['C#', '.NET', 'MySQL'],
    category: 'Backend',
    icon: TbPaw,
    demo: '',
    github: 'https://github.com/hana-sellami18/PetClinic',
  },
  {
    id: 11,
    title: 'Lifestyle Aura',
    desc: 'Application mobile de bien-être pour le suivi des activités physiques, alimentation et habitudes quotidiennes. Fonctionnalités : programmes d\'entraînement, recettes healthy, suivi hydratation, humeur et sommeil, notifications personnalisées.',
    tech: ['Flutter', 'Hive', 'FL Chart', 'Image Picker', 'Camera', 'Flutter Local Notifications'],
    category: 'Mobile',
    icon: TbRun,
    demo: '',
    github: 'https://github.com/hana-sellami18/Lifestyle-Aura-Application-mobile-de-bien--tre',
  },
  {
    id: 12,
    title: 'Jeux Vidéo 2D & 3D Unity',
    desc: 'Conception et développement de mini-jeux interactifs 2D et 3D avec logique de mouvement, gestion des collisions, mécaniques de jeu variées et interfaces utilisateur immersives.',
    tech: ['Unity', 'C#', '2D', '3D'],
    category: 'Game Dev',
    icon: TbDeviceGamepad2,
    demo: '',
    github: '',
  },
];

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
    </svg>
  );
}

function ProjectCard({ p }) {
  const [showDesc, setShowDesc] = useState(false);

  return (
    <div className="proj__card">
      <div className="proj__emoji"><p.icon aria-hidden="true" /></div>
      <div className="proj__meta">
        {p.category && <span className="proj__cat">{p.category}</span>}
        {p.badge && <span className="exp__status-badge">{p.badge}</span>}
      </div>
      <h3 className="proj__title">{p.title}</h3>
      {showDesc && <p className="proj__desc">{p.desc}</p>}
      <div className="proj__tags">
        {p.tech.map(t => (
          <span key={t} className="proj__tag">{t}</span>
        ))}
      </div>
      <div className="proj__actions">
        <button
          className="proj__btn proj__btn--details"
          onClick={() => setShowDesc(!showDesc)}>
          <TbFileDescription aria-hidden="true" /> {showDesc ? 'Masquer' : 'Description'}
        </button>
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer"
             className="proj__btn proj__btn--demo">
            <TbExternalLink aria-hidden="true" /> Démo
          </a>
        )}
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer"
             className="proj__btn proj__btn--github">
            <GitHubIcon /> Code
          </a>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <>
      {/* ── Expérience professionnelle ── */}
      <section className="experience" id="experience">
        <div className="container">
          <div className="divider" />
          <h2 className="section-title">Expérience <span>professionnelle</span></h2>
          <p className="section-subtitle">Mon parcours en entreprise</p>

          <div className="exp__timeline">
            {EXPERIENCES.map((exp, i) => (
              <div key={i} className={`exp__card${exp.badge ? ' exp__card--active' : ''}`}>
                <div className="exp__card-header">
                  <div>
                    <h3 className="exp__role">{exp.role}</h3>
                    <div className="exp__badges">
                      <span className="exp__tech-badge">{exp.tech}</span>
                      {exp.badge && <span className="exp__status-badge">{exp.badge}</span>}
                    </div>
                  </div>
                  <div className="exp__meta">
                    <span className="exp__company">{exp.company}</span>
                    <span className="exp__period">{exp.period}</span>
                    <span className="exp__location"><TbMapPin aria-hidden="true" /> {exp.location}</span>
                  </div>
                </div>
                <ul className="exp__tasks">
                  {exp.tasks.map((t, j) => (
                    <li key={j}><span className="exp__bullet" /> {t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projets ── */}
      <section className="experience" id="projects">
        <div className="container">
          <div className="divider" />
          <h2 className="section-title">Mes <span>projets</span></h2>
          <p className="section-subtitle">Projets d'école d'ingénieur et projets personnels</p>

          <div className="proj__grid">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}