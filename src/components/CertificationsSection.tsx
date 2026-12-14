import React from 'react';
import { motion } from 'framer-motion';

interface Certification {
  code: string;
  title: string;
  issuer: string;
  domain: string;
}

const certifications: Certification[] = [
  {
    code: 'CERT // 01',
    title: 'Python Full Stack Developer',
    issuer: 'GiggleZen Technologies Private Limited',
    domain: 'FULL STACK',
  },
  {
    code: 'CERT // 02',
    title: 'Salesforce Certified Administrator',
    issuer: 'Salesforce',
    domain: 'CLOUD CRM',
  },
  {
    code: 'CERT // 03',
    title: 'Cybersecurity Fundamentals',
    issuer: 'AICTE',
    domain: 'SECURITY',
  },
  {
    code: 'CERT // 04',
    title: 'Python Fundamentals',
    issuer: 'Infosys Springboard',
    domain: 'PYTHON',
  },
  {
    code: 'CERT // 05',
    title: 'Java Programming',
    issuer: 'Spoken Tutorial, IIT Bombay',
    domain: 'JAVA',
  },
  {
    code: 'CERT // 06',
    title: 'The Joy of Computing Using Python & Programming in Java',
    issuer: 'NPTEL',
    domain: 'ACADEMIC',
  },
];

export const CertificationsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-4 pb-24 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/3 right-1/4 w-[32rem] h-[32rem] bg-[#D4AF37]/5 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[28rem] h-[28rem] bg-[#8C6D4F]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-7"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            05 / CERTIFICATIONS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              VERIFIED CREDENTIALS.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              CONTINUOUS MASTERY.
            </span>
          </h2>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.65, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className="relative p-7 sm:p-8 rounded-sm border border-[#8C6D4F]/35 bg-[#100D0B]/85 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-[#D4AF37]/80 hover:shadow-[0_16px_45px_rgba(212,175,55,0.14)] group flex flex-col justify-between min-h-[210px]"
            >
              {/* Top Gold Hairline */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Corner Minimal Pins */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors duration-300" />

              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#D4AF37] group-hover:text-[#F3DBB3] transition-colors">
                    {cert.code}
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 border border-[#8C6D4F]/40 text-[#C4B5A5] bg-[#17130F] group-hover:border-[#D4AF37]/50 group-hover:text-white transition-all">
                    {cert.domain}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="text-2xl sm:text-[1.75rem] font-normal tracking-wide text-white leading-[1.08] mb-3 group-hover:text-[#F7E7C4] transition-colors"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {cert.title}
                </h3>
              </div>

              {/* Issuer Footer */}
              <div className="pt-4 mt-4 border-t border-[#8C6D4F]/20 flex items-center justify-between gap-3">
                <span
                  className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#A8988B] group-hover:text-[#E8D7C5] transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {cert.issuer}
                </span>
                <span className="text-[10px] font-mono text-[#D4AF37]/80 shrink-0">
                  VERIFIED
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
