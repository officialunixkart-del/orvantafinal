import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { 
  GraduationCap, 
  Mail, 
  Linkedin, 
  Globe, 
  Code2, 
  ExternalLink, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  FolderGit2,
  ShoppingBag,
  Activity,
  Zap,
  Rocket
} from 'lucide-react'

const featuredProjects = [
  {
    title: 'OnKet Local Marketplace',
    tag: 'Marketplace Platform',
    desc: 'Hyperlocal e-commerce platform connecting neighborhood vendors and consumers with live order tracking.',
    icon: ShoppingBag,
    color: 'text-blue-500 bg-blue-50 border-blue-200'
  },
  {
    title: 'Swasth Healthcare App',
    tag: 'Healthcare Management',
    desc: 'Digital clinic and patient management system for seamless appointments, records, and doctor consultations.',
    icon: Activity,
    color: 'text-emerald-500 bg-emerald-50 border-emerald-200'
  },
  {
    title: 'AI Resume Builder',
    tag: 'AI Productivity',
    desc: 'Intelligent resume architect that crafts ATS-friendly professional resumes and tailored cover letters.',
    icon: Zap,
    color: 'text-amber-500 bg-amber-50 border-amber-200'
  },
  {
    title: 'Modern Responsive Websites',
    tag: 'Web Development',
    desc: 'Custom-built, sub-second loading business websites engineered with React, Tailwind CSS, and SEO best practices.',
    icon: Rocket,
    color: 'text-primary bg-primary-light border-primary/20'
  }
]

const technicalSkills = [
  {
    name: 'React',
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0" fill="none">
        <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0">
        <path
          fill="#339933"
          d="M12 1.85c-.27 0-.54.07-.78.21l-7.8 4.5A1.56 1.56 0 0 0 2.64 7.9v9c0 .56.3 1.08.78 1.35l7.8 4.5c.48.28 1.08.28 1.56 0l7.8-4.5c.48-.28.78-.8.78-1.35v-9c0-.56-.3-1.08-.78-1.35l-7.8-4.5a1.56 1.56 0 0 0-.78-.2Z"
        />
        <path
          fill="#fff"
          d="M12.1 16.9c-2.3 0-3.45-1.02-3.45-2.6h1.32c.06.85.62 1.44 2.13 1.44 1.35 0 2.02-.52 2.02-1.26 0-.56-.36-.92-1.46-1.1l-1.56-.26c-1.48-.25-2.2-.93-2.2-2.1 0-1.37 1.15-2.28 3.05-2.28 1.84 0 3.04.88 3.12 2.34h-1.32c-.09-.7-.65-1.18-1.82-1.18-1.12 0-1.7.44-1.7 1.07 0 .53.39.84 1.39 1.01l1.54.26c1.58.27 2.3.94 2.3 2.17 0 1.49-1.23 2.49-3.36 2.49Z"
        />
      </svg>
    ),
  },
  {
    name: 'JavaScript (ES6+)',
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0 rounded-[3px]">
        <rect width="24" height="24" rx="4" fill="#F7DF1E" />
        <path
          fill="#111"
          d="M6.8 18.2l1.4-.85c.27.48.52.89 1.1.89.56 0 .92-.22.92-1.08v-5.8h1.7v5.82c0 1.77-1.04 2.57-2.55 2.57-1.37 0-2.16-.7-2.57-1.55Zm6.1-.2 1.4-.8c.37.6.85 1.05 1.7 1.05.72 0 1.18-.36 1.18-.85 0-.6-.47-.8-1.26-1.15l-.43-.19c-1.25-.53-2.08-1.2-2.08-2.61 0-1.3.99-2.29 2.54-2.29 1.1 0 1.9.38 2.47 1.39l-1.35.87c-.3-.53-.62-.74-1.12-.74-.5 0-.83.32-.83.74 0 .52.32.73 1.07 1.05l.43.19c1.47.63 2.3 1.28 2.3 2.72 0 1.56-1.22 2.42-2.86 2.42-1.6 0-2.64-.76-3.16-1.79Z"
        />
      </svg>
    ),
  },
  {
    name: 'HTML5 & CSS3',
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0">
        <path fill="#E34F26" d="M3 2l1.6 18.1L12 22l7.4-1.9L21 2H3z" />
        <path fill="#EF652A" d="M12 3.6v16.8l5.9-1.5L19.3 3.6H12z" />
        <path fill="#FFF" d="M12 9.4H8.6l-.2-2.3H12V4.9H6l.6 6.7H12V9.4zm0 5.8-.1.1-2.5-.7-.1-1.7H7l.3 3.4 4.7 1.3.1-.1v-2.3z" />
        <path fill="#EBEBEB" d="M12 9.4v2.2h2.9l-.3 3-2.6.7v2.3l4.7-1.3.6-6.9H12zm0-4.5v2.2h5.7l.2-2.2H12z" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0">
        <path
          fill="#06B6D4"
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.48 12 7 12z"
        />
      </svg>
    ),
  },
  {
    name: 'Database Management',
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0" fill="none">
        <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="#336791" />
        <path d="M4 5.5v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5" fill="#4A89DC" opacity="0.85" />
        <path d="M4 10.5v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5" fill="#336791" />
        <path d="M4 15.5v3c0 1.66 3.58 3 8 3s8-1.34 8-3v-3" fill="#234E70" />
      </svg>
    ),
  },
  {
    name: 'Git & GitHub',
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0">
        <path
          fill="#181717"
          d="M12 .5C5.37.5 0 5.78 0 12.3c0 5.21 3.44 9.63 8.21 11.19.6.11.82-.25.82-.57 0-.28-.01-1.03-.02-2.02-3.34.71-4.04-1.58-4.04-1.58-.55-1.36-1.33-1.72-1.33-1.72-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.84 0-1.29.47-2.34 1.24-3.17-.12-.3-.54-1.51.12-3.14 0 0 1.01-.32 3.3 1.21a11.7 11.7 0 0 1 6 0c2.29-1.53 3.3-1.21 3.3-1.21.66 1.63.24 2.84.12 3.14.77.83 1.24 1.88 1.24 3.17 0 4.54-2.81 5.54-5.48 5.83.43.36.81 1.08.81 2.18 0 1.58-.01 2.85-.01 3.24 0 .32.22.69.83.57C20.57 21.93 24 17.51 24 12.3 24 5.78 18.63.5 12 .5Z"
        />
      </svg>
    ),
  },
  {
    name: 'UI/UX Design',
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0">
        <path fill="#F24E1E" d="M8.5 2a3.5 3.5 0 0 0 0 7H12V2H8.5z" />
        <path fill="#FF7262" d="M12 2v7h3.5a3.5 3.5 0 1 0 0-7H12z" />
        <path fill="#A259FF" d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
        <path fill="#0ACF83" d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
        <circle cx="15.5" cy="12.5" r="3.5" fill="#1ABCFE" />
      </svg>
    ),
  },
  {
    name: 'REST APIs',
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0">
        <circle cx="12" cy="12" r="10" fill="#FF6C37" />
        <path
          fill="#FFF"
          d="M7.5 12.5 10 10l2 2 4.5-4.5 1.5 1.5-6 6-2-2-1.5 1.5-1-2zm5.5 3.5h4v1.5h-4V16z"
        />
      </svg>
    ),
  },
  {
    name: 'Video Editing',
    logo: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0">
        <rect width="24" height="24" rx="5" fill="#00005B" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fill="#9999FF"
          fontSize="11"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          Pr
        </text>
      </svg>
    ),
  },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden" ref={ref}>
      {/* Ambient background glows */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-primary-light/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary-light text-primary text-xs font-bold tracking-widest uppercase rounded-full mb-4 border border-primary/20">
            <Code2 size={14} /> About The Developer
          </span>
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-[800] tracking-[-0.035em] text-main-text mb-4">
            Passionate About Building{' '}
            <span className="font-['Playfair_Display',serif] italic font-semibold text-primary tracking-normal">
              Impactful Digital Products.
            </span>
          </h2>
          <p className="text-secondary-text max-w-2xl mx-auto text-base sm:text-lg">
            Engineering fast, accessible, and scalable digital solutions from concept to deployment.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Developer Profile Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 bg-gradient-to-br from-soft-bg via-white to-primary-light/30 rounded-3xl p-6 sm:p-8 border border-border/80 shadow-xl shadow-primary/5 relative"
          >
            {/* Top Badge */}
            <div className="flex items-center justify-between mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                <Sparkles size={12} /> Software Developer
              </span>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                ● Open to Opportunities
              </span>
            </div>

            {/* Profile Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-primary to-primary-deep text-white flex items-center justify-center font-outfit font-extrabold text-2xl sm:text-3xl shadow-lg shadow-primary/25 border-2 border-white overflow-hidden relative flex-shrink-0">
                <img
                  src="/images/sachin.jpg"
                  alt="Sachin"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to PNG if JPG is not present, or letter 'S'
                    if (!e.currentTarget.dataset.retried) {
                      e.currentTarget.dataset.retried = 'true'
                      e.currentTarget.src = '/images/sachin.png'
                    } else {
                      e.currentTarget.style.display = 'none'
                      if (e.currentTarget.nextElementSibling) {
                        e.currentTarget.nextElementSibling.style.display = 'flex'
                      }
                    }
                  }}
                />
                <span className="hidden w-full h-full items-center justify-center font-outfit font-extrabold text-2xl sm:text-3xl">
                  S
                </span>
              </div>
              <div>
                <h3 className="font-outfit font-extrabold text-2xl sm:text-3xl text-main-text">
                  Sachin
                </h3>
                <p className="text-primary font-semibold text-sm sm:text-base">
                  Software Developer &amp; Creator
                </p>
                <p className="text-secondary-text text-xs mt-0.5">
                  Web • Apps • UI/UX • AI Solutions
                </p>
              </div>
            </div>

            {/* Education Block */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-border shadow-sm mb-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    Higher Education
                  </span>
                  <h4 className="font-outfit font-bold text-sm sm:text-base text-main-text mt-0.5 leading-snug">
                    Bachelor of Vocation (B.Voc) in Software Development
                  </h4>
                  <p className="text-secondary-text text-xs mt-1">
                    Indira Gandhi National Tribal University (IGNTU), Amarkantak
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact Channels */}
            <div className="space-y-3 mb-6">
              <p className="text-xs font-bold uppercase tracking-wider text-secondary-text pl-1">
                Direct Connect Channels
              </p>

              {/* Email */}
              <a
                href="mailto:mrsachin131156@gmail.com"
                className="flex items-center justify-between p-3.5 bg-white hover:bg-primary-light/50 border border-border rounded-xl transition-all group"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    <Mail size={16} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[11px] text-secondary-text font-medium">Email Me</p>
                    <p className="text-xs sm:text-sm font-bold text-main-text group-hover:text-primary transition-colors truncate">
                      mrsachin131156@gmail.com
                    </p>
                  </div>
                </div>
                <ExternalLink size={15} className="text-secondary-text group-hover:text-primary transition-colors flex-shrink-0" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/letssachin"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 bg-white hover:bg-primary-light/50 border border-border rounded-xl transition-all group"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-[#0A66C2]/10 text-[#0A66C2] flex items-center justify-center flex-shrink-0">
                    <Linkedin size={16} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[11px] text-secondary-text font-medium">LinkedIn Profile</p>
                    <p className="text-xs sm:text-sm font-bold text-main-text group-hover:text-primary transition-colors truncate">
                      @letssachin
                    </p>
                  </div>
                </div>
                <ExternalLink size={15} className="text-secondary-text group-hover:text-primary transition-colors flex-shrink-0" />
              </a>

              {/* Portfolio */}
              <a
                href="https://sachinkaportfolio.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 bg-white hover:bg-primary-light/50 border border-border rounded-xl transition-all group"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Globe size={16} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[11px] text-secondary-text font-medium">Personal Portfolio</p>
                    <p className="text-xs sm:text-sm font-bold text-main-text group-hover:text-primary transition-colors truncate">
                      sachinkaportfolio.netlify.app
                    </p>
                  </div>
                </div>
                <ExternalLink size={15} className="text-secondary-text group-hover:text-primary transition-colors flex-shrink-0" />
              </a>
            </div>

            {/* Quick Skills Pill Strip */}
            <div className="pt-4 border-t border-border/80">
              <div className="flex flex-wrap gap-2">
                {['Full-Stack Development', 'UI/UX Design', 'Freelancing', 'Video Editing'].map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 bg-white text-main-text text-[11px] font-semibold rounded-lg border border-border shadow-xs"
                  >
                    ✓ {skill}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>

          {/* Right Column: Narrative, Projects & Tech Stack (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Biography Paragraphs - Short, Crisp & Professional */}
            <div className="space-y-3">
              <h3 className="font-outfit font-extrabold text-2xl sm:text-3xl text-main-text">
                Software Developer &amp; Tech Enthusiast
              </h3>
              
              <p className="text-secondary-text text-sm sm:text-base leading-relaxed">
                Passionate Software Developer pursuing <strong className="text-main-text font-bold">B.Voc in Software Development</strong> at <strong className="text-main-text font-bold">IGNTU, Amarkantak</strong>. Experienced in developing full-stack websites, mobile apps, and scalable digital solutions.
              </p>

              <p className="text-secondary-text text-sm sm:text-base leading-relaxed">
                Focused on clean code, modern UI/UX, and creating high-impact real-world products. Always open to collaborating on innovative tech projects.
              </p>
            </div>

            {/* Featured Projects Grid */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FolderGit2 className="text-primary" size={20} />
                <h4 className="font-outfit font-bold text-lg sm:text-xl text-main-text">
                  Notable Developed Projects
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {featuredProjects.map((p) => {
                  const Icon = p.icon
                  return (
                    <div
                      key={p.title}
                      className="p-5 bg-soft-bg rounded-2xl border border-border/80 hover:border-primary/40 hover:bg-white hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${p.color}`}>
                            <Icon size={18} />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-light px-2.5 py-0.5 rounded-full border border-primary/20">
                            {p.tag}
                          </span>
                        </div>
                        <h5 className="font-outfit font-bold text-base text-main-text mb-1">
                          {p.title}
                        </h5>
                        <p className="text-secondary-text text-xs sm:text-sm leading-relaxed">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Technical Skills Stack */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Layers className="text-primary" size={20} />
                <h4 className="font-outfit font-bold text-lg sm:text-xl text-main-text">
                  Technical Skills &amp; Stack
                </h4>
              </div>

              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {technicalSkills.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white text-main-text text-xs sm:text-sm font-semibold rounded-full border border-border shadow-xs hover:border-primary hover:text-primary transition-colors"
                  >
                    {tech.logo}
                    <span>{tech.name}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href="https://sachinkaportfolio.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary text-white font-bold rounded-full hover:bg-primary-deep transition-all shadow-lg shadow-primary/25 hover:-translate-y-0.5 text-sm cursor-pointer"
              >
                <span>Visit My Portfolio</span>
                <ExternalLink size={16} />
              </a>

              <a
                href="mailto:mrsachin131156@gmail.com"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-primary text-primary font-bold rounded-full hover:bg-primary hover:text-white transition-all text-sm cursor-pointer"
              >
                <Mail size={16} />
                <span>Get In Touch</span>
              </a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  )
}
