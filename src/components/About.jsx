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
  'React',
  'Node.js',
  'JavaScript (ES6+)',
  'HTML5 & CSS3',
  'Tailwind CSS',
  'Database Management',
  'Git & GitHub',
  'UI/UX Design',
  'REST APIs',
  'Video Editing'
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
                    key={tech}
                    className="px-3.5 py-1.5 bg-white text-main-text text-xs sm:text-sm font-semibold rounded-full border border-border shadow-xs hover:border-primary hover:text-primary transition-colors"
                  >
                    {tech}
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
