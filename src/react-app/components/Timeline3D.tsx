import { useCallback, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Brain,
  Code2,
  Database,
  GitBranch,
  GraduationCap,
  Pause,
  Play,
  Rocket,
  RotateCcw,
} from 'lucide-react'
import Pipeline, { type PipelineHandle, type PipelineNode } from '@/react-app/components/ui/Pipeline'

const CAREER_NODES: PipelineNode[] = [
  {
    id: 'bca-start',
    title: 'Started BCA',
    fullTitle: 'Started BCA — Smt. Kumudben Darbar College',
    description: 'Smt. Kumudben Darbar College',
    status: 'CS, DSA & AI Core · 2023',
    icon: 'graduation',
    duration: 950,
    stageLabel: 'Stage 01 · Foundation',
    period: '2023',
    organization: 'Smt. Kumudben Darbar College · RCUB, Vijayapura',
    details:
      'Began Bachelor of Computer Applications at RCUB, Vijayapura. Focused on core CS: Data Structures, DBMS, Web Technologies, Software Engineering, OOP, and AI fundamentals.',
    tags: ['Data Structures', 'DBMS', 'OOP', 'Web Technologies', 'AI Fundamentals'],
  },
  {
    id: 'skdc-intern',
    title: 'Full-Stack Intern',
    fullTitle: 'Full-Stack Development Intern — Smt. Kumudben Darbar College',
    description: 'SKDC Academic Lab',
    status: 'Flask & MySQL · -30% Load',
    icon: 'code',
    duration: 1050,
    stageLabel: 'Stage 02 · Web Engineering',
    period: 'Jan 2024 – May 2024',
    organization: 'Smt. Kumudben Darbar College',
    details:
      'Academic internship building responsive web modules with HTML5, CSS3, JavaScript & Flask. Implemented MySQL DB integration, designed RESTful API endpoints, and reduced load time by 30% through code refactoring.',
    tags: ['HTML5 & CSS3', 'JavaScript', 'Python Flask', 'MySQL', 'REST APIs'],
  },
  {
    id: 'mtd-intern',
    title: 'Java Full Stack',
    fullTitle: 'Java Full Stack Intern — MTD, Mysuru',
    description: 'MTD, Mysuru',
    status: 'React · Spring Boot · Mongo',
    icon: 'database',
    duration: 1150,
    stageLabel: 'Stage 03A · Enterprise Stack',
    period: 'Jan 2026 – Feb 2026',
    organization: 'MTD, Mysuru',
    details:
      'Completed a full-stack development internship building applications with ReactJS, Spring Boot, and MongoDB under expert mentorship from MTD.',
    tags: ['React.js', 'Spring Boot', 'Java', 'MongoDB'],
  },
  {
    id: 'skillcraft-intern',
    title: 'ML Engineering',
    fullTitle: 'Machine Learning Intern — SkillCraft Technology',
    description: 'SkillCraft Technology',
    status: 'Classification & Eval',
    icon: 'brain',
    duration: 1150,
    stageLabel: 'Stage 03B · Applied AI/ML',
    period: 'Jun 2026 – Jul 2026',
    organization: 'SkillCraft Technology',
    details:
      'Developed ML models for classification tasks and participated in data preprocessing, feature engineering, and model evaluation workflows.',
    tags: ['Classification', 'Data Preprocessing', 'Feature Engineering', 'Model Evaluation'],
  },
  {
    id: 'bca-graduate',
    title: 'BCA Graduate',
    fullTitle: 'BCA Graduate — Industry-Ready Professional',
    description: 'Industry-Ready Engineer',
    status: '9+ Projects · 3 Internships',
    icon: 'rocket',
    duration: 1200,
    stageLabel: 'Stage 04 · Production Ready',
    period: '2023 – 2026',
    organization: 'RCUB Belagavi · 12 Certifications',
    details:
      'Completed Bachelor of Computer Applications with 9+ deployed production projects, 3 internships, 12 certifications, and expertise in AI/ML, full-stack development, and scalable cloud deployments.',
    tags: ['9+ Deployed Projects', '3 Internships', '12 Certifications', 'AI/ML & Cloud'],
  },
]

const CAREER_EDGES: [string, string][] = [
  ['bca-start', 'skdc-intern'],
  ['skdc-intern', 'mtd-intern'],
  ['skdc-intern', 'skillcraft-intern'],
  ['mtd-intern', 'bca-graduate'],
  ['skillcraft-intern', 'bca-graduate'],
]

const DETAIL_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'bca-start': GraduationCap,
  'skdc-intern': Code2,
  'mtd-intern': Database,
  'skillcraft-intern': Brain,
  'bca-graduate': Rocket,
}

export default function Timeline3D() {
  const pipelineRef = useRef<PipelineHandle>(null)
  const [selectedId, setSelectedId] = useState<string>('bca-graduate')
  const [isPaused, setIsPaused] = useState<boolean>(false)
  const [completedCount, setCompletedCount] = useState<number>(0)
  const [lastCompletedTitle, setLastCompletedTitle] = useState<string | null>(null)

  const selectedNode = useMemo(
    () => CAREER_NODES.find((n) => n.id === selectedId) ?? CAREER_NODES[0],
    [selectedId]
  )

  const SelectedIcon = DETAIL_ICONS[selectedNode.id] ?? Rocket

  const handleNodeSelect = useCallback((node: PipelineNode) => {
    setSelectedId(node.id)
  }, [])

  const handleNodeComplete = useCallback((id: string) => {
    const matched = CAREER_NODES.find((n) => n.id === id)
    if (matched) {
      setLastCompletedTitle(matched.title)
    }
    setCompletedCount((prev) => {
      if (id === 'bca-start') return 1
      return Math.min(CAREER_NODES.length, prev + 1)
    })
  }, [])

  const handleTogglePlay = () => {
    if (isPaused) {
      pipelineRef.current?.play()
      setIsPaused(false)
    } else {
      pipelineRef.current?.pause()
      setIsPaused(true)
    }
  }

  const handleReplay = () => {
    setIsPaused(false)
    setCompletedCount(0)
    setLastCompletedTitle(null)
    pipelineRef.current?.run()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className="relative w-full max-w-6xl mx-auto py-12 px-2 sm:px-4 mt-10"
    >
      {/* Section Header */}
      <div className="text-center mb-10 md:mb-12">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-700 border border-amber-200/60 mb-3 uppercase tracking-wider font-mono">
          <GitBranch size={14} className="text-amber-500" />
          Milestones & Evolution
        </span>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 tracking-tight">
          Education & Career{' '}
          <span className="bg-gradient-to-r from-amber-600 to-yellow-500 bg-clip-text text-transparent">
            Journey
          </span>
        </h3>
        <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
          An interactive progression pipeline from Computer Science fundamentals through full-stack and machine learning internships to production engineering.
        </p>
      </div>

      {/* Pipeline Workspace Card (opaque bg-white keeps canvas clean over background effects) */}
      <div className="bg-white rounded-3xl border border-gray-200/80 shadow-[-4px_-4px_14px_rgba(255,255,255,1),6px_10px_28px_rgba(0,0,0,0.06)] overflow-hidden">
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-gray-100 bg-gray-50/90">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              {!isPaused && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              )}
              <span
                className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                  isPaused ? 'bg-gray-400' : 'bg-amber-500'
                }`}
              />
            </span>
            <span className="font-mono text-xs font-semibold text-gray-700 tracking-tight">
              career_pipeline.dag
            </span>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono bg-amber-50 text-amber-700 border border-amber-200/60">
              {completedCount === CAREER_NODES.length
                ? '5/5 stages complete'
                : lastCompletedTitle
                ? `${completedCount}/5 · ${lastCompletedTitle}`
                : 'initializing…'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline text-xs text-gray-500 mr-2">
              Hover to trace lineage · Click node to inspect
            </span>
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-gray-200 text-gray-700 hover:border-amber-300 hover:text-amber-700 shadow-sm transition-colors cursor-pointer"
              aria-label={isPaused ? 'Play pipeline animation' : 'Pause pipeline animation'}
            >
              {isPaused ? <Play size={13} /> : <Pause size={13} />}
              <span>{isPaused ? 'Play' : 'Pause'}</span>
            </button>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-500 text-white hover:bg-amber-600 shadow-sm shadow-amber-500/20 transition-colors cursor-pointer"
              aria-label="Replay pipeline run"
            >
              <RotateCcw size={13} />
              <span>Replay</span>
            </button>
          </div>
        </div>

        {/* Interactive Pipeline Graph */}
        <div className="bg-gradient-to-b from-gray-50/70 to-white px-2 sm:px-4 py-4 sm:py-6">
          <Pipeline
            ref={pipelineRef}
            nodes={CAREER_NODES}
            edges={CAREER_EDGES}
            direction="auto"
            theme="light"
            accentColor="#f59e0b"
            nodeColor="#ffffff"
            textColor="#111827"
            nodeWidth={210}
            height={250}
            radius={14}
            speed={1}
            pace={1}
            rest={2200}
            autoplay={true}
            loop={true}
            beam={true}
            grid={true}
            interactive={true}
            selectedId={selectedId}
            onNodeSelect={handleNodeSelect}
            onNodeComplete={handleNodeComplete}
          />
        </div>

        {/* Stage Selector Pills + Detailed Milestone Inspector */}
        <div className="border-t border-gray-100 bg-white px-4 sm:px-6 py-5">
          {/* Quick Stage Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-5">
            {CAREER_NODES.map((node, index) => {
              const isActive = node.id === selectedNode.id
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white border-amber-500 shadow-md shadow-amber-500/20'
                      : 'bg-gray-50/80 text-gray-700 border-gray-200/80 hover:bg-amber-50/70 hover:border-amber-200 hover:text-amber-800'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-gray-500 border border-gray-200/70'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span>{node.title}</span>
                </button>
              )
            })}
          </div>

          {/* Selected Milestone Card */}
          <div className="rounded-2xl bg-gradient-to-br from-amber-50/50 via-white to-gray-50/60 border border-amber-200/50 p-4 sm:p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-500 text-white shadow-md shadow-amber-500/25 shrink-0">
                  <SelectedIcon size={22} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                      {selectedNode.stageLabel}
                    </span>
                    <span className="text-gray-300">•</span>
                    <span className="text-xs font-medium text-gray-600">
                      {selectedNode.organization}
                    </span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-display font-bold text-gray-900">
                    {selectedNode.fullTitle ?? selectedNode.title}
                  </h4>
                </div>
              </div>

              <span className="inline-flex items-center self-start px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-amber-500/10 text-amber-800 border border-amber-300/60 whitespace-nowrap shrink-0">
                {selectedNode.period}
              </span>
            </div>

            <p className="mt-3.5 text-sm sm:text-base text-gray-600 leading-relaxed">
              {selectedNode.details}
            </p>

            {selectedNode.tags && selectedNode.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedNode.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-white text-gray-700 border border-gray-200/80 shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
