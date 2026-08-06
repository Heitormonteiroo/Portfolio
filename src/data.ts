export const profile = {
  name: "Heitor Monteiro Padovese",
  role: "Desenvolvedor Full Stack",
  tagline:
    "Construo aplicações web de ponta a ponta — do back-end e banco de dados à interface que o usuário final usa.",
  location: "Campo Grande, MS — Brasil",
  email: "heitor.monteiro@ufms.br",
  github: "https://github.com/Heitormonteiroo",
  linkedin: "https://linkedin.com/in/heitor-monteiroo/",
  whatsapp:
    "https://wa.me/5514997179026?text=Ol%C3%A1%20Heitor,%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar!",
  cv: "/CV.pdf",
};

export const about = {
  paragraphs: [
    "Sou estudante de Engenharia da Computação (6º semestre) na UFMS e desenvolvedor full stack. Trabalho principalmente com TypeScript, React e Node.js, e também com Python, Java, C e C#.",
    "Tenho base sólida em estruturas de dados, programação orientada a objetos, bancos de dados e arquitetura de computadores. O que me motiva não é só fazer funcionar, mas entender por que funciona — do datapath de um processador à arquitetura de um sistema.",
    "Atualmente busco oportunidades de estágio como desenvolvedor full stack, onde possa contribuir, aprender com um time e transformar fundamento técnico em entrega.",
  ],
  facts: [
    { label: "Formação", value: "Eng. da Computação · UFMS" },
    { label: "Foco", value: "Full Stack Web" },
    { label: "Stack", value: "React · Node · TypeScript" },
    { label: "Status", value: "Aberto a estágios" },
  ],
};

export type Project = {
  title: string;
  period: string;
  role: string;
  description: string;
  stack: string[];
  highlight: boolean;
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Segurança 360º",
    period: "2026 — Presente",
    role: "Desenvolvedor Full Stack",
    description:
      "Plataforma web de suporte a um sistema de treinamento em segurança do trabalho baseado em realidade virtual imersiva. Atuo no front-end e back-end: API REST com autenticação, modelagem de dados e interface com gráficos de desempenho e visualizações 3D.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "Three.js",
    ],
    highlight: true,
  },
  {
    title: "Processador MIPS",
    period: "2026",
    role: "Arquitetura de Computadores",
    description:
      "Implementação de um processador MIPS no Logisim, do monociclo ao pipeline de 5 estágios com detecção de hazards, lógica de stall, flush de branch e hierarquia de cache.",
    stack: ["Logisim", "MIPS", "Pipeline", "Cache"],
    highlight: false,
  },
  {
    title: "Interpretador MARIE",
    period: "2025",
    role: "Desenvolvedor Python",
    description:
      "Interpretador da arquitetura MARIE em Python, simulando o ciclo de instrução e a execução de programas em assembly didático.",
    stack: ["Python", "Assembly", "Simulação"],
    highlight: false,
  },
  {
    title: "Sistema Bancário",
    period: "2025",
    role: "Desenvolvedor Java",
    description:
      "Sistema bancário em Java aplicando programação orientada a objetos a um domínio com regras de negócio reais: contas, transações e validações.",
    stack: ["Java", "POO"],
    highlight: false,
  },
];

export const skills = [
  {
    category: "Linguagens",
    items: [
      { name: "TypeScript", icon: "typescript/typescript-original" },
      { name: "JavaScript", icon: "javascript/javascript-original" },
      { name: "Python", icon: "python/python-original" },
      { name: "Java", icon: "java/java-original" },
      { name: "C", icon: "c/c-original" },
      { name: "C#", icon: "csharp/csharp-original" },
    ],
  },
  {
    category: "Front-end",
    items: [
      { name: "React", icon: "react/react-original" },
      { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original" },
      { name: "Vite", icon: "vitejs/vitejs-original" },
      { name: "Three.js", icon: "threejs/threejs-original" },
      { name: "HTML5", icon: "html5/html5-original" },
      { name: "CSS3", icon: "css3/css3-original" },
    ],
  },
  {
    category: "Back-end & Banco",
    items: [
      { name: "Node.js", icon: "nodejs/nodejs-original" },
      { name: "Express", icon: "express/express-original" },
      { name: "Prisma", icon: "prisma/prisma-original" },
      { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
      { name: "Supabase", icon: "supabase/supabase-original" },
    ],
  },
  {
    category: "Ferramentas",
    items: [
      { name: "Git", icon: "git/git-original" },
      { name: "GitHub", icon: "github/github-original" },
      { name: "Linux", icon: "linux/linux-original" },
      { name: "Unity", icon: "unity/unity-original" },
    ],
  },
];
