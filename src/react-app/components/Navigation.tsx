import { Mail, Menu, X } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Custom SVG icons for social links (brand icons removed from lucide-react)
const LinkedinIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const GithubIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
)

const FacebookIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const InstagramIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
  </svg>
)

const WhatsappIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

interface NavigationProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

export default function Navigation({ activeSection, setActiveSection }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navContainerRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  })

  const navigationItems = [
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certs' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' }
  ]

  useLayoutEffect(() => {
    const updatePill = () => {
      const container = navContainerRef.current
      const activeEl = itemRefs.current[activeSection]
      if (!container || !activeEl) return
      setPillStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        opacity: 1,
      })
    }
    updatePill()
  }, [activeSection])

  useEffect(() => {
    const handleResize = () => {
      const activeEl = itemRefs.current[activeSection]
      if (!activeEl) return
      setPillStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        opacity: 1,
      })
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [activeSection])

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      const navOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - navOffset
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100/80 shadow-sm transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex items-center justify-between">
        {/* Logo Brandmark */}
        <button 
          onClick={() => scrollToSection('hero')}
          className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none cursor-pointer"
          aria-label="Scroll to top"
        >
          <div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-amber-500/10 border border-amber-500/25 shadow-sm p-1 group-hover:border-amber-500/50 group-hover:bg-amber-500/15 group-hover:shadow-[0_0_18px_rgba(245,158,11,0.25)] transition-all duration-300">
            <img 
              src="/logo-small.webp" 
              alt="Irfan Shekh Logo" 
              width="44" 
              height="44" 
              loading="eager"
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-gray-900 group-hover:text-amber-600 transition-colors leading-tight">
              Irfan<span className="text-amber-500">.</span>dev
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-gray-500 font-semibold leading-tight">
              Full-Stack & AI
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links with GPU Sliding Pill */}
        <div
          ref={navContainerRef}
          className="hidden md:flex items-center space-x-1 p-1 bg-gray-100/90 rounded-full border border-gray-200/60 shadow-inner backdrop-blur-sm relative"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-white shadow-[0_2px_10px_rgba(245,158,11,0.12)] border border-amber-500/25 transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: pillStyle.width,
              transform: `translate3d(${pillStyle.left}px, 0, 0)`,
              opacity: pillStyle.opacity,
            }}
          />
          {navigationItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el
                }}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-1.5 rounded-full font-semibold text-sm transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-amber-700 font-bold'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                aria-label={`Navigate to ${item.label} section`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="relative z-10">{item.label}</span>
              </button>
            )
          })}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-xl bg-gray-100/90 text-gray-700 hover:bg-gray-200 hover:text-gray-900 active:scale-95 transition-all duration-200 cursor-pointer"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center space-x-1.5">
          <a
            href="mailto:irfanshaikh110805@gmail.com"
            aria-label="Email Irfan Shekh"
            className="p-2.5 rounded-full text-gray-500 hover:text-amber-600 hover:bg-amber-50 hover:shadow-sm hover:scale-110 active:scale-95 transition-all duration-200"
          >
            <Mail size={18} />
          </a>
          
          <a
            href="https://www.linkedin.com/in/irfan-shekh-380461392?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit LinkedIn Profile"
            className="p-2.5 rounded-full text-gray-500 hover:text-amber-600 hover:bg-amber-50 hover:shadow-sm hover:scale-110 active:scale-95 transition-all duration-200"
          >
            <LinkedinIcon size={18} />
          </a>
          
          <a
            href="https://github.com/irfanshaikh110805-glitch"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub Profile"
            className="p-2.5 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-100 hover:shadow-sm hover:scale-110 active:scale-95 transition-all duration-200"
          >
            <GithubIcon size={18} />
          </a>

          <a
            href="https://www.facebook.com/irfan.shaikh.870227"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Facebook Profile"
            className="p-2.5 rounded-full text-gray-500 hover:text-amber-600 hover:bg-amber-50 hover:shadow-sm hover:scale-110 active:scale-95 transition-all duration-200"
          >
            <FacebookIcon size={18} />
          </a>

          <a
            href="https://www.instagram.com/dark_rider170?igsh=dWhha2FqeHlqNHky"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Instagram Profile"
            className="p-2.5 rounded-full text-gray-500 hover:text-amber-600 hover:bg-amber-50 hover:shadow-sm hover:scale-110 active:scale-95 transition-all duration-200"
          >
            <InstagramIcon size={18} />
          </a>

          <a
            href="https://wa.me/919964264412?text=Hi%20Irfan!%20%F0%9F%91%8B%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20a%20project%20%2F%20opportunity."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Connect on WhatsApp"
            className="p-2.5 rounded-full text-gray-500 hover:text-amber-600 hover:bg-amber-50 hover:shadow-sm hover:scale-110 active:scale-95 transition-all duration-200"
          >
            <WhatsappIcon size={18} />
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg relative z-50 transition-all duration-300"
        >
          <div className="px-6 py-4 space-y-3 relative z-50" style={{ pointerEvents: 'auto' }}>
            {/* Mobile Navigation Links */}
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setActiveSection(item.id);
                      setIsMobileMenuOpen(false);
                      
                      setTimeout(() => {
                        const element = document.getElementById(item.id);
                        if (element) {
                          const yOffset = -80;
                          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
                          window.scrollTo({ top: y, behavior: 'smooth' });
                        }
                      }, 100);
                    }}
                    className={`block w-full text-left px-4 py-3 rounded-xl font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                    style={{ touchAction: 'manipulation', pointerEvents: 'auto' }}
                  >
                    {item.label}
                  </button>
                </div>
              )
            })}

            {/* Mobile Social Links */}
            <div className="flex flex-wrap justify-center gap-3 pt-4 border-t border-gray-200">
              <a
                href="mailto:irfanshaikh110805@gmail.com"
                aria-label="Email Irfan Shekh"
                className="p-3 rounded-full bg-gray-100 text-gray-600 hover:text-amber-600 hover:bg-amber-50 active:scale-95 transition-all"
              >
                <Mail size={20} />
              </a>
              
              <a
                href="https://www.linkedin.com/in/irfan-shekh-380461392?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn Profile"
                className="p-3 rounded-full bg-gray-100 text-gray-600 hover:text-amber-600 hover:bg-amber-50 active:scale-95 transition-all"
              >
                <LinkedinIcon size={20} />
              </a>
              
              <a
                href="https://github.com/irfanshaikh110805-glitch"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub Profile"
                className="p-3 rounded-full bg-gray-100 text-gray-700 hover:text-gray-900 hover:bg-gray-200 active:scale-95 transition-all"
              >
                <GithubIcon size={20} />
              </a>

              <a
                href="https://www.facebook.com/irfan.shaikh.870227"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Facebook Profile"
                className="p-3 rounded-full bg-gray-100 text-gray-700 hover:text-amber-600 hover:bg-amber-50 active:scale-95 transition-all"
              >
                <FacebookIcon size={20} />
              </a>

              <a
                href="https://www.instagram.com/dark_rider170?igsh=dWhha2FqeHlqNHky"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Instagram Profile"
                className="p-3 rounded-full bg-gray-100 text-gray-700 hover:text-amber-600 hover:bg-amber-50 active:scale-95 transition-all"
              >
                <InstagramIcon size={20} />
              </a>

              <a
                href="https://wa.me/919964264412?text=Hi%20Irfan!%20%F0%9F%91%8B%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20a%20project%20%2F%20opportunity."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect on WhatsApp"
                className="p-3 rounded-full bg-gray-100 text-gray-700 hover:text-amber-600 hover:bg-amber-50 active:scale-95 transition-all"
              >
                <WhatsappIcon size={20} />
              </a>
            </div>

          </div>
        </div>
      )}
    </nav>
  )
}
