type Tone = 'gray' | 'white'

// Full class names so Tailwind's scanner picks them up
const bg: Record<Tone, string> = { gray: 'bg-gray-50', white: 'bg-white' }
const fill: Record<Tone, string> = { gray: 'fill-gray-50', white: 'fill-white' }

const WAVE = 'M0 40 C240 0 480 0 720 40 S1200 80 1440 40'
const WAVE_2X = `${WAVE} S1920 0 2160 40 S2640 80 2880 40`

/**
 * Decorative SVG wave between two sections. `from` = colour of the section
 * above, `to` = colour of the section below. Pure SVG + one CSS transform animation.
 */
export default function SectionDivider({ from, to }: { from: Tone; to: Tone }) {
  return (
    <div aria-hidden="true" className={`section-divider relative h-8 md:h-14 overflow-hidden ${bg[from]}`}>
      {/* soft amber wave drifting sideways */}
      <svg className="divider-drift absolute -top-1 left-0 h-full w-[200%] fill-amber-400/20" viewBox="0 0 2880 80" preserveAspectRatio="none">
        <path d={`${WAVE_2X} L2880 80 L0 80 Z`} />
      </svg>
      {/* solid wave in the next section's colour */}
      <svg className={`absolute inset-0 h-full w-full ${fill[to]}`} viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path d={`${WAVE} L1440 80 L0 80 Z`} />
      </svg>
    </div>
  )
}
