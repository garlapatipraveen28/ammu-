import React, { useState } from 'react';
import { motion } from 'framer-motion';

const bentoCategories = [
  {
    title: 'LANGUAGES',
    badge: 'PROGRAMMING',
    items: ['JavaScript (ES6+)', 'Java', 'SQL', 'TypeScript'],
    description: 'Strong foundation across modern web scripting, object-oriented programming, and relational querying.',
    stat: '4 LANGUAGES',
    colSpan: 'lg:col-span-5',
  },
  {
    title: 'FRONTEND',
    badge: 'UI ENGINEERING',
    items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Responsive Web Design'],
    description: 'Building clean, responsive, and accessible web interfaces across desktop and mobile viewports.',
    stat: '100% RESPONSIVE',
    colSpan: 'lg:col-span-7',
  },
  {
    title: 'DATABASES',
    badge: 'PERSISTENCE',
    items: ['MySQL'],
    description: 'Designing structured relational schemas and writing reliable SQL queries for data integrity.',
    stat: 'RELATIONAL SQL',
    colSpan: 'lg:col-span-5',
  },
  {
    title: 'TESTING',
    badge: 'QUALITY ASSURANCE',
    items: ['Unit Testing', 'Integration Testing'],
    description: 'Verifying component behavior and end-to-end module interactions to ensure reliable software delivery.',
    stat: 'UNIT & INTEGRATION',
    colSpan: 'lg:col-span-7',
  },
  {
    title: 'TOOLS & PLATFORMS',
    badge: 'WORKFLOW',
    items: ['Git', 'GitHub', 'VS Code', 'Eclipse', 'Docker'],
    description: 'Version control, collaborative development workflows, IDE tooling, and containerized environments.',
    stat: 'DEV TOOLCHAIN',
    colSpan: 'lg:col-span-7',
  },
  {
    title: 'CORE CONCEPTS',
    badge: 'FOUNDATIONS',
    items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Software Engineering'],
    description: 'Applying structured problem-solving, clean OOP design principles, and sound engineering practices.',
    stat: 'CS FUNDAMENTALS',
    colSpan: 'lg:col-span-5',
  },
  {
    title: 'COMMUNICATION SKILLS',
    badge: 'VOICE & CLIENT',
    items: ['Verbal and Written Communication', 'Active Listening', 'Clear Speaking'],
    description: 'Articulating ideas clearly, listening attentively to customer needs, and delivering a positive experience.',
    stat: 'CLIENT READY',
    colSpan: 'lg:col-span-6',
  },
  {
    title: 'INTERPERSONAL SKILLS',
    badge: 'COLLABORATION',
    items: ['Problem-Solving', 'Teamwork', 'Patience', 'Adaptability', 'Time Management'],
    description: 'Working smoothly in team environments, adapting quickly to new processes, and resolving issues calmly.',
    stat: 'TEAM & GROWTH',
    colSpan: 'lg:col-span-6',
  },
];

export const SkillsSection: React.FC = () => {
  const [, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="skills"
      className="relative w-screen bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-8 pb-24 px-6 sm:px-12 lg:px-20 overflow-hidden flex flex-col justify-center"
    >
      {/* Ambient Glows */}
      <div className="absolute top-1/3 left-1/4 w-[34rem] h-[34rem] bg-[#D4AF37]/5 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[28rem] h-[28rem] bg-[#8C6D4F]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-7"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            03 / TECH MATRIX
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              ARCHITECTURAL MASTERY.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              PRECISION APPLIED.
            </span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {bentoCategories.map((block, idx) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.65, delay: (idx % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className={`${block.colSpan} relative p-8 sm:p-9 rounded-sm border border-[#8C6D4F]/35 bg-[#100D0B]/85 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-[#D4AF37]/80 hover:shadow-[0_16px_45px_rgba(212,175,55,0.14)] cursor-pointer group`}
            >
              {/* Top Subtle Border Highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Corner Minimal Pins */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors duration-300" />

              {/* Card Meta Header */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#D4AF37] group-hover:text-[#F3DBB3] transition-colors">
                  {block.badge}
                </span>
                <span className="text-[10px] font-mono px-2.5 py-0.5 border border-[#8C6D4F]/40 text-[#C4B5A5] bg-[#17130F] group-hover:border-[#D4AF37]/50 group-hover:text-white transition-all">
                  {block.stat}
                </span>
              </div>

              {/* Title */}
              <h3
                className="text-3xl sm:text-4xl font-normal tracking-wide text-white mb-3 group-hover:text-[#F7E7C4] transition-colors"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {block.title}
              </h3>

              {/* Description */}
              <p
                className="text-xs sm:text-sm text-[#A8988B] font-light leading-relaxed mb-7 max-w-xl group-hover:text-[#D5CBC0] transition-colors"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {block.description}
              </p>

              {/* Interactive Tag Chips */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#8C6D4F]/20">
                {block.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 text-[10.5px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#8C6D4F]/35 bg-[#171310] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 group-hover:bg-[#1F1914] group-hover:text-white transition-all duration-300"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;