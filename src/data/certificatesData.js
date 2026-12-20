import {
  TbBrain, TbBrandPython, TbCpu, TbEye, TbPalette, TbShieldLock, TbSparkles,
} from 'react-icons/tb';

export const CERTIFICATS_DATA = [
  {
    id: 1,
    title: 'IEEE CyberSecurity Training',
    issuer: 'IEEE IIT Student Branch — IIT Sfax',
    date: 'Nov – Déc 2023',
    icon: TbShieldLock,
    category: 'Cybersécurité',
    description:
      'Formation sur la cybersécurité organisée par l\'IEEE IIT Student Branch à l\'Institut International de Technologie de Sfax.',
    skills: ['CyberSecurity', 'IEEE', 'Networking'],
    credentialUrl: '',
    pdfFile: '/certificates/certif cyber.pdf',
  },
  {
    id: 2,
    title: 'Workshop — Graphic Design',
    issuer: 'IEEE IIT Student Branch',
    date: '2023',
    icon: TbPalette,
    category: 'Design',
    description:
      'Certificat de participation au workshop "Graphic Design" organisé par l\'IEEE IIT Student Branch.',
    skills: ['Graphic Design', 'Visual Communication', 'IEEE'],
    credentialUrl: '',
    pdfFile: '/certificates/certif design.pdf',
  },
  {
    id: 3,
    title: 'Workshop — Arduino & IoT',
    issuer: 'IEEE IIT Student Branch',
    date: '2023',
    icon: TbCpu,
    category: 'Embarqué & IoT',
    description:
      'Certificat de participation au workshop Arduino & IoT de l\'IEEE IIT SB.',
    skills: ['Arduino', 'IoT', 'Embedded Systems', 'IEEE'],
    credentialUrl: '',
    pdfFile: '/certificates/certif arduino.pdf',
  },
  {
    id: 4,
    title: 'Basic Python — CAMPY',
    issuer: 'Python IIT — Najla Bouarada',
    date: 'Fév 2023',
    icon: TbBrandPython,
    category: 'Programmation',
    description:
      'Certificat de présence à la formation "Basic Python" et à la compétition CAMPY.',
    skills: ['Python', 'Algorithmes', 'Compétition'],
    credentialUrl: '',
    pdfFile: '/certificates/certif python.pdf',
  },

  // ===== NOUVEAUX CERTIFICATS =====
  {
    id: 5,
    title: 'Kickoff Session — Twintech AI Bootcamp',
    issuer: 'Microsoft Tech Club ISIM Sfax — TwinTech Talks',
    date: 'Oct 8, 2025',
    icon: TbBrain,
    category: 'Intelligence Artificielle',
    description:
      'Certificat de participation à la session Kickoff du Twintech AI Bootcamp, organisé par le Microsoft Tech Club ISIM Sfax.',
    skills: ['AI', 'Machine Learning', 'Microsoft', 'Bootcamp'],
    credentialUrl: '',
    pdfFile: '/certificates/certif_kickoff.pdf',
  },
  {
    id: 6,
    title: 'Computer Vision Session — Twintech AI Bootcamp',
    issuer: 'Microsoft Tech Club ISIM Sfax — TwinTech Talks',
    date: 'Oct 22, 2025',
    icon: TbEye,
    category: 'Intelligence Artificielle',
    description:
      'Certificat de participation à la session Computer Vision du Twintech AI Bootcamp — détection d\'objets, CNN et transfer learning.',
    skills: ['Computer Vision', 'CNN', 'Deep Learning', 'Microsoft'],
    credentialUrl: '',
    pdfFile: '/certificates/certif_computer_vision.pdf',
  },
  {
    id: 7,
    title: 'Generative AI & LLMs Session — Twintech AI Bootcamp',
    issuer: 'Microsoft Tech Club ISIM Sfax — TwinTech Talks',
    date: 'Nov 27, 2025',
    icon: TbSparkles,
    category: 'Intelligence Artificielle',
    description:
      'Certificat de participation à la session Generative AI & LLMs du Twintech AI Bootcamp — modèles de langage, prompt engineering et IA générative.',
    skills: ['LLMs', 'Generative AI', 'Prompt Engineering', 'Microsoft'],
    credentialUrl: '',
    pdfFile: '/certificates/certif_llm.pdf',
  },
];