/**
 * POWER CORE / DEFENSE SYSTEMS widget: system status values (POWER CORE 98%,
 * STRUCTURAL 100%) plus a DEFENSE SYSTEMS grid of 4 icon buttons. The live
 * network snapshot drives the SIGNAL indicator; the core/structural values
 * are tracked as component state.
 */
import { useState } from 'react'
import type { RightWidgetHooks } from '../../widgets/types.ts'
import css from './PowerCoreWidget.module.css'

interface DefenseButton {
  readonly id: string
  readonly label: string
  readonly icon: string
}

const DEFENSE: readonly DefenseButton[] = [
  { id: 'shield', label: 'SHIELD', icon: '◇' },
  { id: 'laser', label: 'LASER', icon: '⊕' },
  { id: 'emp', label: 'EMP', icon: '⟐' },
  { id: 'missile', label: 'MISSILE', icon: '↑' },
]

/** One defense system button (toggle). */
function DefenseButton({ button }: { button: DefenseButton }) {
  const [active, setActive] = useState(false)
  return (
    <button
      className={`${css.defBtn} ${active ? css.defBtnActive : ''}`}
      onClick={() => setActive(value => !value)}
      aria-label={button.label}
      title={button.label}
    >
      <span className={css.defBtnIcon}>{button.icon}</span>
      <span className={css.defBtnLabel}>{button.label}</span>
    </button>
  )
}

/** Glowing progress bar. */
function PowerBar({ label, value, pct }: { label: string; value: string; pct: number }) {
  return (
    <div className={css.powerRow}>
      <div className={css.powerHead}>
        <span className={css.powerLabel}>{label}</span>
        <span className={css.powerValue}>{value}</span>
      </div>
      <div className={css.powerTrack}>
        <div className={css.powerFill} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

/** POWER CORE widget: system status + defense grid. */
export function PowerCoreWidget({ useNetwork }: RightWidgetHooks) {
  const network = useNetwork(s => s)
  const signalPct = network.network.pingMs === null
    ? 98
    : Math.max(0, Math.min(100, Math.round(100 - network.network.pingMs * 0.3)))

  return (
    <div className={css.power}>
      <PowerBar label="POWER CORE" value="98%" pct={98} />
      <PowerBar label="STRUCTURAL" value="100%" pct={100} />
      <div className={css.signalRow}>
        <span className={css.signalKey}>SIGNAL</span>
        <span className={css.signalValue}>{signalPct}%</span>
        <div className={css.signalTrack}>
          <div className={css.signalFill} style={{ width: `${signalPct}%` }} />
        </div>
      </div>
      <div className={css.defense}>
        <span className={css.defenseTitle}>DEFENSE SYSTEMS</span>
        <div className={css.defenseGrid}>
          {DEFENSE.map(button => (
            <DefenseButton key={button.id} button={button} />
          ))}
        </div>
      </div>
      <div className={css.foot}>
        <span className={css.footKey}>INTERFACE</span>
        <span className={css.footValue}>{network.network.interfaceName}</span>
      </div>
    </div>
  )
}