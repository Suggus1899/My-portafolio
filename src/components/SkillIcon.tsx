'use client';

import {
  SiHtml5, SiReact, SiNextdotjs, SiTailwindcss,
  SiJavascript, SiTypescript, SiNodedotjs, SiMongodb,
  SiPostgresql, SiCss, SiSpringboot, SiOpenjdk,
  SiNestjs, SiPrisma, SiDocker, SiVite,
  SiFlutter, SiDart, SiElectron, SiGo,
  SiPython, SiVitest, SiJest
} from 'react-icons/si';
import { Code2, Languages, Database, GitBranch, TestTube2, Workflow } from 'lucide-react';
import type { ReactNode } from 'react';

export function getSkillIcon(skillName: string): ReactNode {
  switch (skillName) {
    case 'HTML & CSS':
      return <div className="flex -space-x-1"><SiHtml5 className="text-[#E34F26]" /><SiCss className="text-[#1572B6]" /></div>;
    case 'JavaScript':
      return <SiJavascript className="text-[#F7DF1E]" />;
    case 'TypeScript':
      return <SiTypescript className="text-[#3178C6]" />;
    case 'React':
      return <SiReact className="text-[#61DAFB]" />;
    case 'Astro':
      return <Code2 size={16} className="text-orange-500" />;
    case 'Next.js':
      return <SiNextdotjs className="dark:invert" />;
    case 'Tailwind CSS':
      return <SiTailwindcss className="text-[#06B6D4]" />;
    case 'React Flow':
      return <GitBranch size={16} className="text-purple-500" />;
    case 'Vite':
      return <SiVite className="text-[#646CFF]" />;
    case 'Node.js':
    case 'Express':
      return <SiNodedotjs className="text-[#339933]" />;
    case 'NestJS':
      return <SiNestjs className="text-[#E0234E]" />;
    case 'Java':
      return <SiOpenjdk className="text-[#ea2d2e]" />;
    case 'Go':
      return <SiGo className="text-[#00ADD8]" />;
    case 'Python':
      return <SiPython className="text-[#3776AB]" />;
    case 'Spring Boot':
      return <SiSpringboot className="text-[#6db33f]" />;
    case 'Prisma':
      return <SiPrisma className="dark:invert" />;
    case 'MongoDB':
      return <SiMongodb className="text-[#47A248]" />;
    case 'PostgreSQL':
      return <SiPostgresql className="text-[#4169E1]" />;
    case 'SQLite':
      return <Database size={16} className="text-[#4169E1]" />;
    case 'Docker':
      return <SiDocker className="text-[#2496ED]" />;
    case 'Flutter':
      return <SiFlutter className="text-[#02569B]" />;
    case 'Chrome Extensions':
      return <Workflow size={16} className="text-blue-500" />;
    case 'Dart':
      return <SiDart className="text-[#0175C2]" />;
    case 'Electron':
      return <SiElectron className="text-[#47848F]" />;
    case 'Playwright':
      return <TestTube2 size={16} className="text-orange-500" />;
    case 'Vitest':
      return <SiVitest className="text-[#FCC72B]" />;
    case 'Jest':
      return <SiJest className="text-[#C21325]" />;
    case 'API Testing':
      return <Workflow size={16} className="text-cyan-500" />;
    case 'langSpanish':
    case 'langEnglish':
    case 'langFrench':
    case 'langItalian':
      return <Languages size={14} className="text-zinc-500" />;
    default:
      return null;
  }
}
