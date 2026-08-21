export interface SkillGroup {
  emoji: string;
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    emoji: '💻',
    title: 'Frontend',
    skills: ['Angular (v12-v20)', 'Next.js (React)', 'TailwindCSS', 'Material Design'],
  },
  {
    emoji: '📱',
    title: 'Mobile',
    skills: ['Flutter', 'Dart'],
  },
  {
    emoji: '🌐',
    title: 'Lenguajes',
    skills: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    emoji: '🗄️',
    title: 'Backend & APIs',
    skills: ['NestJS (Node.js)', 'REST APIs', 'Python'],
  },
  {
    emoji: '💾',
    title: 'Bases de Datos',
    skills: ['PostgreSQL', 'Firebase / Firestore', 'OracleDB'],
  },
  {
    emoji: '🧰',
    title: 'Herramientas & IA',
    skills: ['Git', 'Docker', 'Figma', 'Opencode (Spec Driven Development)', 'Gemini', 'Qwen'],
  },
  {
    emoji: '🔬',
    title: 'Experiencia adicional',
    skills: [
      'GeoPandas, GDAL, NumPy, SciPy (datos científicos)',
      'Vue.js, MongoDB, FastAPI, Django REST, ElasticSearch',
    ],
  },
];
