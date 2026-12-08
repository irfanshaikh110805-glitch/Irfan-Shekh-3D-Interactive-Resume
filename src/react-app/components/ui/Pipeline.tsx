import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  Award,
  Brain,
  Briefcase,
  Check,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  MessageSquare,
  Rocket,
  Search,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react'

export type PipelineIconName =
  | 'zap'
  | 'search'
  | 'sparkles'
  | 'message'
  | 'database'
  | 'graduation'
  | 'code'
  | 'brain'
  | 'rocket'
  | 'layers'
  | 'cpu'
  | 'check'
  | 'terminal'
  | 'award'
  | 'briefcase'

export interface PipelineNode {
  id: string
  title: string
  description?: string
  status?: string
  icon?: PipelineIconName | React.ReactNode
  duration?: number
  // Optional metadata for rich interactive inspection
  period?: string
  organization?: string
  details?: string
  tags?: string[]
  stageLabel?: string
}

export interface PipelineHandle {
  run: () => void
  play: () => void
  pause: () => void
}

export interface PipelineProps {
  nodes: PipelineNode[]
  edges: [string, string][]
  direction?: 'auto' | 'horizontal' | 'vertical'
  theme?: 'auto' | 'light' | 'dark'
  accentColor?: string
  nodeColor?: string
  textColor?: string
  nodeWidth?: number
  height?: number
  radius?: number
  speed?: number
  pace?: number
  rest?: number
  autoplay?: boolean
  loop?: boolean
  beam?: boolean
  grid?: boolean
  interactive?: boolean
  selectedId?: string | null
  onNodeSelect?: (node: PipelineNode) => void
  onNodeComplete?: (id: string) => void
  className?: string
  style?: React.CSSProperties
}

type NodeState = 'idle' | 'running' | 'done'
type EdgeState = 'idle' | 'flowing' | 'done'

interface PositionedNode {
  node: PipelineNode
  x: number
  y: number
  width: number
  height: number
  layer: number
}

interface PositionedEdge {
  key: string
  from: string
  to: string
  d: string
  lengthEstimate: number
}

const BUILTIN_ICONS: Record<PipelineIconName, React.ComponentType<{ size?: number; className?: string }>> = {
  zap: Zap,
  search: Search,
  sparkles: Sparkles,
  message: MessageSquare,
  database: Database,
  graduation: GraduationCap,
  code: Code2,
  brain: Brain,
  rocket: Rocket,
  layers: Layers,
  cpu: Cpu,
  check: Check,
  terminal: Terminal,
  award: Award,
  briefcase: Briefcase,
}

function renderNodeIcon(icon?: PipelineIconName | React.ReactNode) {
  if (!icon) return <Zap size={16} />
  if (typeof icon === 'string' && icon in BUILTIN_ICONS) {
    const IconComp = BUILTIN_ICONS[icon as PipelineIconName]
    return <IconComp size={16} />
  }
  return icon
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '').trim()
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16)
    const g = parseInt(clean[1] + clean[1], 16)
    const b = parseInt(clean[2] + clean[2], 16)
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `rgba(${r}, ${g}, ${b}, ${alpha})`
    }
  } else if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16)
    const g = parseInt(clean.slice(2, 4), 16)
    const b = parseInt(clean.slice(4, 6), 16)
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `rgba(${r}, ${g}, ${b}, ${alpha})`
    }
  }
  return `rgba(245, 158, 11, ${alpha})`
}

function buildRoundedOrthogonalPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  orientation: 'horizontal' | 'vertical'
): { d: string; lengthEstimate: number } {
  const dx = x2 - x1
  const dy = y2 - y1

  if (orientation === 'horizontal') {
    if (Math.abs(dy) < 2) {
      return {
        d: `M ${x1} ${y1} L ${x2} ${y2}`,
        lengthEstimate: Math.abs(dx),
      }
    }
    const midX = x1 + dx * 0.5
    const r = Math.min(14, Math.abs(dx) * 0.25, Math.abs(dy) * 0.45)
    const signY = dy > 0 ? 1 : -1
    const signX = dx >= 0 ? 1 : -1
    const d = [
      `M ${x1} ${y1}`,
      `L ${midX - r * signX} ${y1}`,
      `Q ${midX} ${y1} ${midX} ${y1 + r * signY}`,
      `L ${midX} ${y2 - r * signY}`,
      `Q ${midX} ${y2} ${midX + r * signX} ${y2}`,
      `L ${x2} ${y2}`,
    ].join(' ')
    return { d, lengthEstimate: Math.abs(dx) + Math.abs(dy) }
  }

  // Vertical orientation
  if (Math.abs(dx) < 2) {
    return {
      d: `M ${x1} ${y1} L ${x2} ${y2}`,
      lengthEstimate: Math.abs(dy),
    }
  }
  const midY = y1 + dy * 0.5
  const r = Math.min(14, Math.abs(dy) * 0.25, Math.abs(dx) * 0.45)
  const signX = dx > 0 ? 1 : -1
  const signY = dy >= 0 ? 1 : -1
  const d = [
    `M ${x1} ${y1}`,
    `L ${x1} ${midY - r * signY}`,
    `Q ${x1} ${midY} ${x1 + r * signX} ${midY}`,
    `L ${x2 - r * signX} ${midY}`,
    `Q ${x2} ${midY} ${x2} ${midY + r * signY}`,
    `L ${x2} ${y2}`,
  ].join(' ')
  return { d, lengthEstimate: Math.abs(dx) + Math.abs(dy) }
}

const Pipeline = forwardRef<PipelineHandle, PipelineProps>(function Pipeline(
  {
    nodes,
    edges,
    direction = 'auto',
    theme = 'auto',
    accentColor = '#f59e0b',
    nodeColor,
    textColor,
    nodeWidth = 200,
    height,
    radius = 14,
    speed = 1,
    pace = 1,
    rest = 2200,
    autoplay = true,
    loop = true,
    beam = true,
    grid = false,
    interactive = true,
    selectedId = null,
    onNodeSelect,
    onNodeComplete,
    className = '',
    style,
  },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerWidth, setContainerWidth] = useState<number>(880)
  const [inView, setInView] = useState<boolean>(false)
  const [isPlaying, setIsPlaying] = useState<boolean>(autoplay)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [resolvedAutoDark, setResolvedAutoDark] = useState<boolean>(false)

  const [nodeStates, setNodeStates] = useState<Record<string, NodeState>>({})
  const [edgeStates, setEdgeStates] = useState<Record<string, EdgeState>>({})

  const timersRef = useRef<number[]>([])
  const nodeStatesRef = useRef<Record<string, NodeState>>({})
  const edgeStatesRef = useRef<Record<string, EdgeState>>({})
  const isPlayingRef = useRef<boolean>(isPlaying)
  const hasStartedOnceRef = useRef<boolean>(false)
  const runGenerationRef = useRef<number>(0)

  isPlayingRef.current = isPlaying

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id)
    }
    timersRef.current = []
  }, [])

  // Build adjacency & layers
  const graph = useMemo(() => {
    const nodeMap = new Map<string, PipelineNode>()
    for (const n of nodes) nodeMap.set(n.id, n)

    const incoming = new Map<string, string[]>()
    const outgoing = new Map<string, string[]>()
    for (const n of nodes) {
      incoming.set(n.id, [])
      outgoing.set(n.id, [])
    }
    const validEdges: [string, string][] = []
    for (const [from, to] of edges) {
      if (nodeMap.has(from) && nodeMap.has(to) && from !== to) {
        validEdges.push([from, to])
        outgoing.get(from)!.push(to)
        incoming.get(to)!.push(from)
      }
    }

    // Topological layer calculation (longest path from roots)
    const layers = new Map<string, number>()
    const inDeg = new Map<string, number>()
    for (const n of nodes) {
      inDeg.set(n.id, incoming.get(n.id)!.length)
      layers.set(n.id, 0)
    }

    const queue: string[] = []
    for (const n of nodes) {
      if ((inDeg.get(n.id) ?? 0) === 0) queue.push(n.id)
    }

    while (queue.length > 0) {
      const curr = queue.shift()!
      const currLayer = layers.get(curr) ?? 0
      for (const next of outgoing.get(curr) ?? []) {
        layers.set(next, Math.max(layers.get(next) ?? 0, currLayer + 1))
        const rem = (inDeg.get(next) ?? 1) - 1
        inDeg.set(next, rem)
        if (rem === 0) queue.push(next)
      }
    }

    let maxLayer = 0
    const layerBuckets = new Map<number, PipelineNode[]>()
    for (const n of nodes) {
      const l = layers.get(n.id) ?? 0
      if (l > maxLayer) maxLayer = l
      if (!layerBuckets.has(l)) layerBuckets.set(l, [])
      layerBuckets.get(l)!.push(n)
    }

    // Precompute upstream and downstream sets for interactive highlighting
    const upstream = new Map<string, Set<string>>()
    const downstream = new Map<string, Set<string>>()

    for (const n of nodes) {
      const up = new Set<string>()
      const stackUp = [...(incoming.get(n.id) ?? [])]
      while (stackUp.length > 0) {
        const cur = stackUp.pop()!
        if (!up.has(cur)) {
          up.add(cur)
          stackUp.push(...(incoming.get(cur) ?? []))
        }
      }
      upstream.set(n.id, up)

      const down = new Set<string>()
      const stackDown = [...(outgoing.get(n.id) ?? [])]
      while (stackDown.length > 0) {
        const cur = stackDown.pop()!
        if (!down.has(cur)) {
          down.add(cur)
          stackDown.push(...(outgoing.get(cur) ?? []))
        }
      }
      downstream.set(n.id, down)
    }

    return {
      nodeMap,
      incoming,
      outgoing,
      validEdges,
      layers,
      layerBuckets,
      layerCount: maxLayer + 1,
      upstream,
      downstream,
    }
  }, [nodes, edges])

  // Observe container size
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setContainerWidth(el.clientWidth)
      }
    }
    updateWidth()
    const ro = new ResizeObserver(() => updateWidth())
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Auto theme detection
  useEffect(() => {
    if (theme !== 'auto') return
    const checkDark = () => {
      const isDocDark = document.documentElement.classList.contains('dark')
      setResolvedAutoDark(isDocDark)
    }
    checkDark()
  }, [theme])

  const isDark = theme === 'dark' || (theme === 'auto' && resolvedAutoDark)

  // Observe visibility for autoplay
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Determine layout orientation & coordinates
  const layout = useMemo(() => {
    const padX = 24
    const padY = 24
    const colGap = 48
    const rowGap = 24
    const nodeHeight = 76

    const minColWidth = 152
    const minNeededForHorizontal =
      padX * 2 +
      graph.layerCount * minColWidth +
      Math.max(0, graph.layerCount - 1) * 32

    const orientation: 'horizontal' | 'vertical' =
      direction === 'auto'
        ? containerWidth >= minNeededForHorizontal
          ? 'horizontal'
          : 'vertical'
        : direction

    const positionedNodes: PositionedNode[] = []
    const posMap = new Map<string, PositionedNode>()

    if (orientation === 'horizontal') {
      const availableForNodes = Math.max(
        320,
        containerWidth - padX * 2 - Math.max(0, graph.layerCount - 1) * colGap
      )
      const effectiveNodeWidth = Math.min(
        nodeWidth,
        Math.max(minColWidth, Math.floor(availableForNodes / Math.max(1, graph.layerCount)))
      )

      let maxNodesInLayer = 1
      for (let l = 0; l < graph.layerCount; l++) {
        const bucket = graph.layerBuckets.get(l) ?? []
        if (bucket.length > maxNodesInLayer) maxNodesInLayer = bucket.length
      }

      const contentWidth =
        graph.layerCount * effectiveNodeWidth + Math.max(0, graph.layerCount - 1) * colGap
      const startX = Math.max(padX, (containerWidth - contentWidth) / 2)
      const contentHeight = maxNodesInLayer * nodeHeight + Math.max(0, maxNodesInLayer - 1) * rowGap
      const totalHeight = Math.max(height ?? 0, contentHeight + padY * 2)
      const baseTopY = (totalHeight - contentHeight) / 2

      for (let l = 0; l < graph.layerCount; l++) {
        const bucket = graph.layerBuckets.get(l) ?? []
        const layerHeight = bucket.length * nodeHeight + Math.max(0, bucket.length - 1) * rowGap
        const layerStartY = baseTopY + (contentHeight - layerHeight) / 2
        const x = startX + l * (effectiveNodeWidth + colGap)

        bucket.forEach((n, idx) => {
          const y = layerStartY + idx * (nodeHeight + rowGap)
          const p: PositionedNode = {
            node: n,
            x,
            y,
            width: effectiveNodeWidth,
            height: nodeHeight,
            layer: l,
          }
          positionedNodes.push(p)
          posMap.set(n.id, p)
        })
      }

      const positionedEdges: PositionedEdge[] = graph.validEdges.map(([from, to]) => {
        const src = posMap.get(from)!
        const dst = posMap.get(to)!
        const { d, lengthEstimate } = buildRoundedOrthogonalPath(
          src.x + src.width,
          src.y + src.height / 2,
          dst.x,
          dst.y + dst.height / 2,
          'horizontal'
        )
        return {
          key: `${from}->${to}`,
          from,
          to,
          d,
          lengthEstimate,
        }
      })

      return {
        orientation,
        width: Math.max(containerWidth, contentWidth + padX * 2),
        height: totalHeight,
        nodes: positionedNodes,
        edges: positionedEdges,
      }
    }

    // Vertical layout (compact parallel tiles in narrow containers)
    const vPadX = 16
    const vPadY = 20
    const vRowGap = 42
    const vColGap = 12
    let currentY = vPadY

    for (let l = 0; l < graph.layerCount; l++) {
      const bucket = graph.layerBuckets.get(l) ?? []
      const count = Math.max(1, bucket.length)
      const maxTileWidth = Math.min(340, containerWidth - vPadX * 2)
      const tileWidth =
        count === 1
          ? Math.min(Math.max(nodeWidth, 250), maxTileWidth)
          : Math.max(132, Math.floor((containerWidth - vPadX * 2 - (count - 1) * vColGap) / count))
      const rowWidth = count * tileWidth + Math.max(0, count - 1) * vColGap
      const rowStartX = Math.max(vPadX, (containerWidth - rowWidth) / 2)

      bucket.forEach((n, idx) => {
        const x = rowStartX + idx * (tileWidth + vColGap)
        const p: PositionedNode = {
          node: n,
          x,
          y: currentY,
          width: tileWidth,
          height: nodeHeight,
          layer: l,
        }
        positionedNodes.push(p)
        posMap.set(n.id, p)
      })

      currentY += nodeHeight + (l < graph.layerCount - 1 ? vRowGap : 0)
    }

    const totalHeight = Math.max(height ?? 0, currentY + vPadY)
    const positionedEdges: PositionedEdge[] = graph.validEdges.map(([from, to]) => {
      const src = posMap.get(from)!
      const dst = posMap.get(to)!
      const { d, lengthEstimate } = buildRoundedOrthogonalPath(
        src.x + src.width / 2,
        src.y + src.height,
        dst.x + dst.width / 2,
        dst.y,
        'vertical'
      )
      return {
        key: `${from}->${to}`,
        from,
        to,
        d,
        lengthEstimate,
      }
    })

    return {
      orientation,
      width: containerWidth,
      height: totalHeight,
      nodes: positionedNodes,
      edges: positionedEdges,
    }
  }, [graph, containerWidth, direction, nodeWidth, height])

  const setNodeState = useCallback((id: string, state: NodeState) => {
    nodeStatesRef.current = { ...nodeStatesRef.current, [id]: state }
    setNodeStates(nodeStatesRef.current)
  }, [])

  const setEdgeState = useCallback((key: string, state: EdgeState) => {
    edgeStatesRef.current = { ...edgeStatesRef.current, [key]: state }
    setEdgeStates(edgeStatesRef.current)
  }, [])

  const runPipeline = useCallback(() => {
    clearAllTimers()
    const gen = ++runGenerationRef.current
    hasStartedOnceRef.current = true

    const initNodes: Record<string, NodeState> = {}
    for (const n of nodes) initNodes[n.id] = 'idle'
    const initEdges: Record<string, EdgeState> = {}
    for (const [from, to] of graph.validEdges) initEdges[`${from}->${to}`] = 'idle'

    nodeStatesRef.current = initNodes
    edgeStatesRef.current = initEdges
    setNodeStates(initNodes)
    setEdgeStates(initEdges)

    const edgeTravelMs = Math.max(180, Math.round(520 / Math.max(0.2, speed)))

    const checkAllDone = () => {
      if (runGenerationRef.current !== gen) return
      const allDone = nodes.every((n) => nodeStatesRef.current[n.id] === 'done')
      if (allDone && loop && isPlayingRef.current) {
        const t = window.setTimeout(() => {
          if (runGenerationRef.current === gen && isPlayingRef.current) {
            runPipeline()
          }
        }, Math.max(400, rest))
        timersRef.current.push(t)
      }
    }

    const startNode = (id: string) => {
      if (runGenerationRef.current !== gen) return
      if (nodeStatesRef.current[id] !== 'idle') return
      const node = graph.nodeMap.get(id)
      if (!node) return

      setNodeState(id, 'running')
      const stepDuration = Math.max(250, Math.round((node.duration ?? 1100) * Math.max(0.2, pace)))

      const completeTimer = window.setTimeout(() => {
        if (runGenerationRef.current !== gen) return
        setNodeState(id, 'done')
        onNodeComplete?.(id)

        const targets = graph.outgoing.get(id) ?? []
        if (targets.length === 0) {
          checkAllDone()
          return
        }

        for (const targetId of targets) {
          const edgeKey = `${id}->${targetId}`
          setEdgeState(edgeKey, 'flowing')

          const edgeTimer = window.setTimeout(() => {
            if (runGenerationRef.current !== gen) return
            setEdgeState(edgeKey, 'done')

            // Start target only when all incoming edges have arrived
            const parents = graph.incoming.get(targetId) ?? []
            const allParentsArrived = parents.every(
              (p) => edgeStatesRef.current[`${p}->${targetId}`] === 'done'
            )
            if (allParentsArrived) {
              startNode(targetId)
            }
          }, edgeTravelMs)
          timersRef.current.push(edgeTimer)
        }

        checkAllDone()
      }, stepDuration)
      timersRef.current.push(completeTimer)
    }

    const roots = nodes.filter((n) => (graph.incoming.get(n.id)?.length ?? 0) === 0)
    if (roots.length === 0) return

    const kickoff = window.setTimeout(() => {
      if (runGenerationRef.current !== gen) return
      for (const root of roots) {
        startNode(root.id)
      }
    }, 120)
    timersRef.current.push(kickoff)
  }, [clearAllTimers, nodes, graph, speed, pace, loop, rest, onNodeComplete, setNodeState, setEdgeState])

  useImperativeHandle(
    ref,
    () => ({
      run: () => {
        setIsPlaying(true)
        isPlayingRef.current = true
        runPipeline()
      },
      play: () => {
        setIsPlaying(true)
        isPlayingRef.current = true
        runPipeline()
      },
      pause: () => {
        setIsPlaying(false)
        isPlayingRef.current = false
        clearAllTimers()
      },
    }),
    [runPipeline, clearAllTimers]
  )

  // Trigger autoplay when visible
  useEffect(() => {
    if (!autoplay) return
    if (inView && isPlaying) {
      runPipeline()
      return () => clearAllTimers()
    } else if (!inView) {
      clearAllTimers()
    }
  }, [autoplay, inView, isPlaying, runPipeline, clearAllTimers])

  // Hover lineage highlighting
  const activeHighlight = useMemo(() => {
    if (!interactive || !hoveredId) return null
    const set = new Set<string>([hoveredId])
    graph.upstream.get(hoveredId)?.forEach((id) => set.add(id))
    graph.downstream.get(hoveredId)?.forEach((id) => set.add(id))
    return set
  }, [interactive, hoveredId, graph])

  const resolvedNodeBg = nodeColor ?? (isDark ? '#161409' : '#ffffff')
  const resolvedTextColor = textColor ?? (isDark ? '#E7E7EA' : '#111827')
  const mutedTextColor = isDark ? '#9ca3af' : '#6b7280'
  const baseEdgeColor = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(17,24,39,0.12)'
  const baseBorderColor = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(229,231,235,0.95)'
  const edgeTravelSec = Math.max(0.18, 0.52 / Math.max(0.2, speed))

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden select-none ${className}`}
      style={{
        minHeight: layout.height,
        ...style,
      }}
    >
      {/* Keyframes for border beam */}
      <style>{`
        @keyframes pipeline-beam-spin {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
      `}</style>

      {/* Optional subtle dot grid */}
      {grid && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(${
              isDark ? 'rgba(255,255,255,0.09)' : 'rgba(245,158,11,0.18)'
            } 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
          }}
        />
      )}

      <div
        className="relative mx-auto"
        style={{ width: layout.width, height: layout.height }}
      >
        {/* SVG Edges Layer */}
        <svg
          width={layout.width}
          height={layout.height}
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          {layout.edges.map((edge) => {
            const state = edgeStates[edge.key] ?? 'idle'
            const isHighlighted =
              activeHighlight !== null &&
              activeHighlight.has(edge.from) &&
              activeHighlight.has(edge.to)
            const isDimmed = activeHighlight !== null && !isHighlighted
            const dashLen = Math.max(1, Math.ceil(edge.lengthEstimate) + 24)
            const showAccent = state === 'flowing' || state === 'done' || isHighlighted

            return (
              <g
                key={edge.key}
                style={{
                  opacity: isDimmed ? 0.22 : 1,
                  transition: 'opacity 200ms ease',
                }}
              >
                {/* Track */}
                <path
                  d={edge.d}
                  fill="none"
                  stroke={baseEdgeColor}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Data flow stroke */}
                <path
                  d={edge.d}
                  fill="none"
                  stroke={isHighlighted ? accentColor : hexToRgba(accentColor, state === 'done' ? 0.85 : 1)}
                  strokeWidth={isHighlighted ? 2.6 : 2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={dashLen}
                  strokeDashoffset={showAccent ? 0 : dashLen}
                  style={{
                    transition:
                      state === 'flowing'
                        ? `stroke-dashoffset ${edgeTravelSec}s cubic-bezier(0.22, 1, 0.36, 1)`
                        : state === 'idle' && !isHighlighted
                        ? 'stroke-dashoffset 150ms ease'
                        : 'stroke-dashoffset 220ms ease',
                    filter:
                      state === 'flowing' || isHighlighted
                        ? `drop-shadow(0 0 6px ${hexToRgba(accentColor, 0.45)})`
                        : 'none',
                  }}
                />
              </g>
            )
          })}
        </svg>

        {/* Nodes Layer */}
        {layout.nodes.map(({ node, x, y, width, height: nodeH }) => {
          const state = nodeStates[node.id] ?? 'idle'
          const isRunning = state === 'running'
          const isDone = state === 'done'
          const isSelected = selectedId === node.id
          const isHighlighted = activeHighlight !== null && activeHighlight.has(node.id)
          const isDimmed = activeHighlight !== null && !isHighlighted

          const subText =
            isRunning
              ? 'Running'
              : isDone && node.status
              ? node.status
              : node.description ?? node.status ?? ''

          return (
            <div
              key={node.id}
              role={onNodeSelect ? 'button' : undefined}
              tabIndex={onNodeSelect ? 0 : undefined}
              onClick={() => onNodeSelect?.(node)}
              onKeyDown={(e) => {
                if (onNodeSelect && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault()
                  onNodeSelect(node)
                }
              }}
              onMouseEnter={() => interactive && setHoveredId(node.id)}
              onMouseLeave={() => interactive && setHoveredId(null)}
              className={`absolute transition-all duration-200 ${
                onNodeSelect ? 'cursor-pointer' : 'cursor-default'
              }`}
              style={{
                left: x,
                top: y,
                width,
                height: nodeH,
                borderRadius: radius,
                opacity: isDimmed ? 0.35 : 1,
                transform: isHighlighted || isSelected ? 'translateY(-2px)' : 'translateY(0px)',
              }}
            >
              {/* Animated Beam around border when running */}
              {isRunning && beam && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[2px] z-0 overflow-hidden"
                  style={{ borderRadius: radius + 2 }}
                >
                  <div
                    className="absolute left-1/2 top-1/2 w-[260%] aspect-square"
                    style={{
                      background: `conic-gradient(from 0deg, transparent 0deg, transparent 250deg, ${hexToRgba(
                        accentColor,
                        0.45
                      )} 300deg, ${accentColor} 345deg, transparent 360deg)`,
                      animation: 'pipeline-beam-spin 1.4s linear infinite',
                    }}
                  />
                </div>
              )}

              {/* Card Body */}
              <div
                className="relative z-10 flex h-full w-full items-center gap-3 px-3.5 py-2.5"
                style={{
                  backgroundColor: resolvedNodeBg,
                  borderRadius: radius,
                  border: `1.5px solid ${
                    isSelected || isHighlighted
                      ? accentColor
                      : isRunning && !beam
                      ? accentColor
                      : isRunning
                      ? hexToRgba(accentColor, 0.35)
                      : isDone
                      ? hexToRgba(accentColor, 0.45)
                      : baseBorderColor
                  }`,
                  boxShadow: isRunning
                    ? `0 8px 24px -6px ${hexToRgba(accentColor, 0.32)}, 0 2px 8px rgba(0,0,0,0.04)`
                    : isSelected || isHighlighted
                    ? `0 10px 24px -8px ${hexToRgba(accentColor, 0.28)}, 0 2px 6px rgba(0,0,0,0.05)`
                    : isDark
                    ? '0 4px 16px rgba(0,0,0,0.35)'
                    : '-3px -3px 10px rgba(255,255,255,0.95), 4px 6px 14px rgba(0,0,0,0.05)',
                }}
              >
                {/* Icon Box */}
                <div className="relative shrink-0">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-200"
                    style={{
                      backgroundColor:
                        isRunning || isSelected || isHighlighted
                          ? hexToRgba(accentColor, isDark ? 0.22 : 0.14)
                          : isDark
                          ? 'rgba(255,255,255,0.06)'
                          : 'rgba(249,250,251,1)',
                      border: `1px solid ${
                        isRunning || isDone || isSelected
                          ? hexToRgba(accentColor, 0.3)
                          : isDark
                          ? 'rgba(255,255,255,0.08)'
                          : 'rgba(229,231,235,0.9)'
                      }`,
                      color:
                        isRunning || isDone || isSelected || isHighlighted
                          ? accentColor
                          : isDark
                          ? '#d1d5db'
                          : '#4b5563',
                    }}
                  >
                    {renderNodeIcon(node.icon)}
                  </div>

                  {/* Status Badge */}
                  {isDone && (
                    <span
                      className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm ring-2"
                      style={{ ['--tw-ring-color' as string]: resolvedNodeBg }}
                    >
                      <Check size={10} strokeWidth={3} />
                    </span>
                  )}
                  {isRunning && (
                    <span
                      className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full animate-ping"
                      style={{ backgroundColor: accentColor }}
                    />
                  )}
                </div>

                {/* Text */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <p
                      className="truncate text-[13px] font-display font-bold leading-tight"
                      style={{ color: resolvedTextColor }}
                      title={node.title}
                    >
                      {node.title}
                    </p>
                  </div>
                  {subText && (
                    <p
                      className="mt-0.5 truncate text-[11.5px] font-sans leading-snug transition-colors duration-200"
                      style={{
                        color: isRunning
                          ? accentColor
                          : isDone
                          ? resolvedTextColor
                          : mutedTextColor,
                        opacity: isDone ? 0.78 : 1,
                        fontWeight: isRunning ? 600 : 400,
                      }}
                      title={subText}
                    >
                      {subText}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
})

export default Pipeline
