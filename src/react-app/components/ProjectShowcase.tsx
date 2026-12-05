import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion, type Variants } from 'framer-motion'
import { Monitor, Smartphone, Database, ExternalLink, X, ZoomIn } from 'lucide-react'
import { projects, Project } from '@/shared/data'
import { getProjectColorClass } from '@/react-app/utils/colorUtils'
import { useMobileDetection } from '@/react-app/hooks/useMobileDetection'
import TiltCard from '@/react-app/components/TiltCard'

// Custom GitHub icon (brand icons removed from lucide-react)
const GithubIcon = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className={className}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
)

const typeIcons = {
  web: Monitor,
  mobile: Smartphone,
  fullstack: Database
}

const getTypeClass = (type: string) => `project-type-${type}`

const getColorClass = getProjectColorClass

// Shared easing — a soft "expo out" that settles gently instead of stopping abruptly
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]

const IMAGE_FALLBACK =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23374151" width="400" height="300"/%3E%3Ctext fill="%239CA3AF" font-family="sans-serif" font-size="18" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EImage unavailable%3C/text%3E%3C/svg%3E'

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } }
}

const chipGroupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } }
}

const chipVariants: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: EASE_OUT } }
}

const highlightVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE_OUT } }
}

interface ProjectCardProps {
  project: Project
  index: number
  columns: number
  isMobile: boolean
  onSelect: (project: Project) => void
}

function ProjectCard({ project, index, columns, isMobile, onSelect }: ProjectCardProps) {
  const Icon = typeIcons[project.type]
  const cardRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  // Stagger by column so every row animates in quickly as it enters,
  // instead of later cards waiting on an ever-growing delay.
  const column = index % columns
  const revealDelay = column * 0.12

  // Subtle scroll-linked parallax on the screenshot (transform only — compositor friendly)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start']
  })
  const parallaxRange = prefersReducedMotion ? 0 : isMobile ? 10 : 18
  const imageY = useTransform(scrollYProgress, [0, 1], [-parallaxRange, parallaxRange])

  const cardVariants: Variants = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.3 } }
      }
    : {
        hidden: { opacity: 0, y: 60, scale: 0.96, rotateX: 8 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          transition: { duration: 0.8, delay: revealDelay, ease: EASE_OUT }
        }
      }

  const imageRevealVariants: Variants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { clipPath: 'inset(12% 12% 12% 12% round 12px)', scale: 1.15 },
        visible: {
          clipPath: 'inset(0% 0% 0% 0% round 12px)',
          scale: 1,
          transition: { duration: 1.1, delay: revealDelay + 0.1, ease: EASE_OUT }
        }
      }

  const contentVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07, delayChildren: revealDelay + 0.3 } }
  }

  const techList = project.technologies.slice(0, isMobile ? 3 : project.technologies.length)

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -8% 0px' }}
      style={{ transformPerspective: 1200 }}
      className="h-full"
    >
      <TiltCard
        maxTilt={5}
        glareOpacity={0.15}
        className="group relative bg-white rounded-3xl p-3 sm:p-4 border border-gray-100/90 shadow-[-4px_-4px_12px_rgba(255,255,255,1),4px_6px_18px_rgba(0,0,0,0.05)] hover:shadow-[-6px_-6px_16px_rgba(255,255,255,1),6px_14px_28px_rgba(245,158,11,0.12)] transition-shadow duration-300 flex flex-col justify-between h-full"
      >
        <div>
          {/* Sunken Bezel Display Frame */}
          <div className="p-1.5 rounded-2xl bg-gray-50 border border-gray-100 mb-4 overflow-hidden">
            <div
              className="shimmer-hover-trigger relative h-44 sm:h-48 md:h-52 overflow-hidden rounded-xl cursor-pointer"
              onClick={() => onSelect(project)}
            >
              {/* Image: clip-path reveal on enter + scroll parallax */}
              <motion.div variants={imageRevealVariants} className="absolute inset-0 overflow-hidden rounded-xl">
                <motion.div style={{ y: imageY }} className="absolute -inset-y-6 inset-x-0 will-change-transform">
                  <img
                    src={project.image.replace('.webp', '-thumb.webp')}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    alt={`${project.title} - ${project.description.substring(0, 100)}`}
                    loading="lazy"
                    decoding="async"
                    width="400"
                    height="225"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      if (!target.dataset.triedOriginal) {
                        target.dataset.triedOriginal = 'true'
                        target.src = project.image
                        return
                      }
                      target.onerror = null
                      target.src = IMAGE_FALLBACK
                    }}
                  />
                </motion.div>
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-60 pointer-events-none" />

              {/* Click to zoom overlay */}
              <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                <div className="p-2.5 bg-white/95 backdrop-blur-md rounded-full shadow-lg text-gray-900 transform scale-90 group-hover:scale-100 transition-transform duration-300 flex items-center gap-1.5 px-3.5">
                  <ZoomIn size={16} className="text-amber-600" />
                  <span className="text-xs font-bold font-sans">Details</span>
                </div>
              </div>

              {/* Project Type Badge */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: revealDelay + 0.45, ease: EASE_OUT }}
                className={`absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-white text-xs font-bold font-mono tracking-wide shadow-md ${getTypeClass(project.type)}`}
              >
                <Icon size={12} />
                <span>{project.type.charAt(0).toUpperCase() + project.type.slice(1)}</span>
              </motion.div>

              {/* Action Buttons with Spring Feedback */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: revealDelay + 0.5, ease: EASE_OUT }}
                className="absolute top-3 right-3 flex gap-2 z-20"
              >
                {project.demoUrl && (
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation()
                      if (project.demoUrl !== '#') {
                        window.open(project.demoUrl, '_blank')
                      }
                    }}
                    disabled={project.demoUrl === '#'}
                    title={project.demoUrl === '#' ? `${project.title} demo coming soon!` : `View live demo of ${project.title}`}
                    aria-label={`View live demo of ${project.title}`}
                    className={`p-2 rounded-full bg-white/95 backdrop-blur-md text-gray-800 shadow-sm border border-gray-100 transition-[color,box-shadow] duration-300 ${project.demoUrl === '#' ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md hover:text-amber-600'}`}
                    whileHover={project.demoUrl !== '#' ? { scale: 1.15 } : {}}
                    whileTap={project.demoUrl !== '#' ? { scale: 0.92 } : {}}
                  >
                    <ExternalLink size={15} />
                  </motion.button>
                )}
                {project.githubUrl && (
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation()
                      if (project.githubUrl !== '#') {
                        window.open(project.githubUrl, '_blank')
                      }
                    }}
                    disabled={project.githubUrl === '#'}
                    title={project.githubUrl === '#' ? `Source code is private` : `View source code of ${project.title}`}
                    aria-label={`View source code of ${project.title}`}
                    className={`p-2 rounded-full bg-white/95 backdrop-blur-md text-gray-800 shadow-sm border border-gray-100 transition-[color,box-shadow] duration-300 ${project.githubUrl === '#' ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md hover:text-amber-600'}`}
                    whileHover={project.githubUrl !== '#' ? { scale: 1.15 } : {}}
                    whileTap={project.githubUrl !== '#' ? { scale: 0.92 } : {}}
                  >
                    <GithubIcon size={15} />
                  </motion.button>
                )}
              </motion.div>
            </div>
          </div>

          {/* Project Content — staggered cascade after the card lands */}
          <motion.div
            variants={prefersReducedMotion ? undefined : contentVariants}
            className="px-2 pb-2"
          >
            <motion.h3
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="font-display text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors duration-300 leading-snug tracking-tight"
            >
              {project.title}
            </motion.h3>
            <motion.p
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="font-sans text-xs sm:text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3"
            >
              {project.description}
            </motion.p>

            {/* Technologies Chips */}
            <motion.div
              variants={prefersReducedMotion ? undefined : chipGroupVariants}
              className="flex flex-wrap gap-1.5 mb-4"
            >
              {techList.map((tech) => (
                <motion.span
                  key={tech}
                  variants={prefersReducedMotion ? undefined : chipVariants}
                  className="font-mono px-2.5 py-1 bg-gray-50 border border-gray-200/70 text-gray-700 text-[11px] font-medium rounded-lg shadow-sm hover:border-amber-300 hover:bg-amber-50/60 hover:text-amber-700 transition-colors"
                >
                  {tech}
                </motion.span>
              ))}
              {isMobile && project.technologies.length > 3 && (
                <motion.span
                  variants={prefersReducedMotion ? undefined : chipVariants}
                  className="font-mono px-2.5 py-1 bg-gray-50 border border-gray-200/70 text-gray-500 text-[11px] font-medium rounded-lg shadow-sm"
                >
                  +{project.technologies.length - 3}
                </motion.span>
              )}
            </motion.div>

            {/* Key Highlights */}
            <motion.div
              variants={prefersReducedMotion ? undefined : chipGroupVariants}
              className="space-y-2 pt-2 border-t border-gray-100"
            >
              <motion.h4
                variants={prefersReducedMotion ? undefined : itemVariants}
                className="font-mono text-[11px] font-bold text-gray-500 uppercase tracking-wider"
              >
                Key Highlights
              </motion.h4>
              <div className="space-y-1.5">
                {project.highlights.slice(0, 3).map((highlight, highlightIndex) => (
                  <motion.div
                    key={highlightIndex}
                    variants={prefersReducedMotion ? undefined : highlightVariants}
                    className="flex items-center font-sans text-xs text-gray-700"
                  >
                    <div className="w-3.5 h-3.5 rounded-full bg-gray-50 border border-gray-200/50 flex items-center justify-center mr-2 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <div className={`w-1.5 h-1.5 rounded-full ${getColorClass(project.color)}`} />
                    </div>
                    <span className="line-clamp-1">{highlight}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </TiltCard>
    </motion.div>
  )
}

export default function ProjectShowcase() {
  const isMobile = useMobileDetection()
  const isBelowLg = useMobileDetection(1024)
  const columns = isMobile ? 1 : isBelowLg ? 2 : 3
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            columns={columns}
            isMobile={isMobile}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      {/* View All Projects Button */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center mt-10 md:mt-12"
      >
        <motion.button
          onClick={() => {
            window.open('https://github.com/irfanshaikh110805-glitch', '_blank')
          }}
          className="px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-2xl font-bold text-sm sm:text-base hover:from-amber-600 hover:to-yellow-600 shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/40 transition-all duration-300 cursor-pointer"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          View All Projects on GitHub
        </motion.button>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Column / Top Section: The Image */}
              <div className="relative w-full md:flex-1 bg-black flex items-center justify-center overflow-hidden h-[220px] min-[375px]:h-[260px] sm:h-[320px] md:h-auto flex-shrink-0">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="max-w-full max-h-full md:max-h-[80vh] object-contain transition-all duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.onerror = null;
                    target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23374151" width="400" height="300"/%3E%3Ctext fill="%239CA3AF" font-family="sans-serif" font-size="18" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EImage unavailable%3C/text%3E%3C/svg%3E'
                  }}
                />
              </div>

              {/* Right Column / Bottom Section: Project Details */}
              <div className="w-full md:w-[360px] p-5 sm:p-8 flex flex-col border-t md:border-t-0 md:border-l border-neutral-800 bg-neutral-900/95 text-white flex-1 min-h-0">
                {/* Header (Static) */}
                <div className="flex-shrink-0 mb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold font-mono ${getTypeClass(selectedProject.type)}`}>
                      {selectedProject.type.charAt(0).toUpperCase() + selectedProject.type.slice(1)}
                    </span>
                  </div>
                  
                  <h3 className="font-display text-lg sm:text-2xl font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent leading-snug">
                    {selectedProject.title}
                  </h3>
                </div>
                
                {/* Scrollable Body Content */}
                <div className="flex-1 overflow-y-auto pr-2 space-y-4 mb-4 scrollbar-thin scrollbar-thumb-neutral-700">
                  <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {selectedProject.description}
                  </p>

                  <div>
                    <h4 className="font-mono text-[10px] sm:text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech} className="font-mono px-2 py-0.5 md:py-1 bg-neutral-800 text-amber-300 text-[10px] sm:text-xs rounded-md border border-neutral-700">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-[10px] sm:text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">
                      Key Highlights
                    </h4>
                    <ul className="space-y-1.5">
                      {selectedProject.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start font-sans text-xs sm:text-sm text-neutral-300">
                          <span className="text-amber-500 mr-2 mt-0.5">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer / Action Links (Static) */}
                <div className="flex-shrink-0 flex gap-3 pt-3 border-t border-neutral-800 mt-auto">
                  {selectedProject.demoUrl && selectedProject.demoUrl !== '#' && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-black font-semibold rounded-xl shadow-lg transition-all duration-300 transform hover:scale-[1.02] text-xs sm:text-sm text-center leading-none"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {selectedProject.githubUrl && selectedProject.githubUrl !== '#' && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 bg-neutral-800 hover:bg-neutral-700 text-white font-semibold rounded-xl border border-neutral-700 transition-all duration-300 transform hover:scale-[1.02] text-xs sm:text-sm text-center leading-none"
                    >
                      <span>Code</span>
                      <GithubIcon size={14} />
                    </a>
                  )}
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 p-2.5 bg-neutral-800/80 hover:bg-neutral-700/90 text-white rounded-full transition-all duration-300 border border-neutral-700 shadow-md group backdrop-blur-sm"
                aria-label="Close modal"
              >
                <X size={18} className="group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
