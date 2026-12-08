import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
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

export default function ProjectShowcase() {
  const isMobile = useMobileDetection()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeFilter, setActiveFilter] = useState<'all' | 'fullstack' | 'web'>('all')

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === 'all') return true
    return p.type === activeFilter
  })

  const filterOptions: Array<{ id: 'all' | 'fullstack' | 'web'; label: string; count: number }> = [
    { id: 'all', label: 'All Systems', count: projects.length },
    { id: 'fullstack', label: 'Full-Stack', count: projects.filter((p) => p.type === 'fullstack').length },
    { id: 'web', label: 'Web & AI', count: projects.filter((p) => p.type === 'web').length },
  ]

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
      {/* Interactive Filter Tabs with Sliding Spring Pill */}
      <div className="flex justify-center mb-8 md:mb-10">
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-gray-100/90 rounded-2xl border border-gray-200/70 shadow-inner">
          {filterOptions.map((tab) => {
            const isSelected = activeFilter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-mono tracking-wide transition-colors duration-200 cursor-pointer flex items-center gap-2 ${
                  isSelected ? 'text-amber-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeProjectFilter"
                    className="absolute inset-0 bg-white rounded-xl shadow-sm border border-amber-200/70"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
                <span
                  className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-md ${
                    isSelected ? 'bg-amber-50 text-amber-700' : 'bg-gray-200/70 text-gray-600'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" style={{ perspective: 1200 }}>
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const Icon = typeIcons[project.type]

            return (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 28, rotateX: 6, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index, 5) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <TiltCard
                  maxTilt={5}
                  glareOpacity={0.15}
                  className="group relative overflow-hidden bg-white rounded-3xl p-3 sm:p-4 border border-gray-100/90 shadow-[-4px_-4px_12px_rgba(255,255,255,1),4px_6px_18px_rgba(0,0,0,0.05)] hover:shadow-[-6px_-6px_16px_rgba(255,255,255,1),6px_14px_28px_rgba(245,158,11,0.14)] transition-all duration-300 flex flex-col justify-between h-full"
                >
                  {/* Animated top accent hairline on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-6 right-6 h-[2.5px] rounded-full bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"
                  />
                <div>
                  {/* Sunken Bezel Display Frame with Shimmer Sheen */}
                  <div className="p-1.5 rounded-2xl bg-gray-50 border border-gray-100 mb-4 overflow-hidden">
                    <div 
                      className="shimmer-hover-trigger relative h-44 sm:h-48 md:h-52 overflow-hidden rounded-xl cursor-pointer"
                      onClick={() => setSelectedProject(project)}
                    >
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
                          target.onerror = null;
                          target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23374151" width="400" height="300"/%3E%3Ctext fill="%239CA3AF" font-family="sans-serif" font-size="18" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EImage unavailable%3C/text%3E%3C/svg%3E'
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-60" />
                      
                      {/* Click to zoom overlay */}
                      <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                        <div className="p-2.5 bg-white/95 backdrop-blur-md rounded-full shadow-lg text-gray-900 transform scale-90 group-hover:scale-100 transition-transform duration-300 flex items-center gap-1.5 px-3.5">
                          <ZoomIn size={16} className="text-amber-600" />
                          <span className="text-xs font-bold font-sans">Details</span>
                        </div>
                      </div>

                      {/* Project Type Badge */}
                      <div className={`absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-white text-xs font-bold font-mono tracking-wide shadow-md ${getTypeClass(project.type)}`}>
                        <Icon size={12} />
                        <span>{project.type.charAt(0).toUpperCase() + project.type.slice(1)}</span>
                      </div>

                      {/* Action Buttons with Spring Feedback */}
                      <div className="absolute top-3 right-3 flex gap-2 z-20">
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
                            className={`p-2 rounded-full bg-white/95 backdrop-blur-md text-gray-800 shadow-sm border border-gray-100 transition-all duration-300 ${project.demoUrl === '#' ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md hover:text-amber-600 hover:scale-110'}`}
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
                            className={`p-2 rounded-full bg-white/95 backdrop-blur-md text-gray-800 shadow-sm border border-gray-100 transition-all duration-300 ${project.githubUrl === '#' ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md hover:text-amber-600 hover:scale-110'}`}
                            whileHover={project.githubUrl !== '#' ? { scale: 1.15 } : {}}
                            whileTap={project.githubUrl !== '#' ? { scale: 0.92 } : {}}
                          >
                            <GithubIcon size={15} />
                          </motion.button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="px-2 pb-2">
                    <h3 className="font-display text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors duration-300 leading-snug tracking-tight">
                      {project.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Technologies Chips */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies.slice(0, isMobile ? 3 : project.technologies.length).map((tech, techIndex) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: techIndex * 0.05 }}
                          className="font-mono px-2.5 py-1 bg-gray-50 border border-gray-200/70 text-gray-700 text-[11px] font-medium rounded-lg shadow-sm hover:border-amber-300 hover:bg-amber-50/60 hover:text-amber-700 transition-colors"
                        >
                          {tech}
                        </motion.span>
                      ))}
                      {isMobile && project.technologies.length > 3 && (
                        <span className="font-mono px-2.5 py-1 bg-gray-50 border border-gray-200/70 text-gray-500 text-[11px] font-medium rounded-lg shadow-sm">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Key Highlights */}
                    <div className="space-y-2 pt-2 border-t border-gray-100">
                      <h4 className="font-mono text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        Key Highlights
                      </h4>
                      <div className="space-y-1.5">
                        {project.highlights.slice(0, 3).map((highlight, highlightIndex) => (
                          <div
                            key={highlightIndex}
                            className="flex items-center font-sans text-xs text-gray-700"
                          >
                            <div className="w-3.5 h-3.5 rounded-full bg-gray-50 border border-gray-200/50 flex items-center justify-center mr-2 flex-shrink-0 group-hover:scale-110 transition-transform">
                              <div className={`w-1.5 h-1.5 rounded-full ${getColorClass(project.color)}`} />
                            </div>
                            <span className="line-clamp-1">{highlight}</span>
                          </div>
                        ))}
                        {project.highlights.length > 3 && (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-amber-600 hover:text-amber-700 pl-5 pt-0.5 cursor-pointer"
                          >
                            +{project.highlights.length - 3} more features in Details →
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                </TiltCard>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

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
                    {selectedProject.fullDescription ?? selectedProject.description}
                  </p>

                  <div>
                    <h4 className="font-mono text-[10px] sm:text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {(selectedProject.fullTechnologies ?? selectedProject.technologies).map((tech) => (
                        <span key={tech} className="font-mono px-2 py-0.5 md:py-1 bg-neutral-800 text-amber-300 text-[10px] sm:text-xs rounded-md border border-neutral-700">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-[10px] sm:text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">
                      Key Highlights ({selectedProject.highlights.length})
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
