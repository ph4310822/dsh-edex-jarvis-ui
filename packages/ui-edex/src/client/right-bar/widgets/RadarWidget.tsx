/**
 * RADAR widget — the FEATURED widget replacing the WORLD VIEW globe: a
 * circular scan disc with a dashed outer ring, thin concentric rings, a
 * crosshair, diagonal radial guide lines, and the CORE ACTIVE core module
 * ringed by square status indicators, with a rotating conic sweep.
 *
 * Pivot note (Animation Verification B): the sweep is a full-size square
 * overlay div inside the square disc, so `transform-origin: center` is the
 * disc's own center — correct for a symmetric bounding box. The SVG rings
 * are static; only the sweep overlay rotates.
 */
import type { CSSProperties } from 'react'
import type { RightWidgetHooks } from '../../widgets/types.ts'
import css from './RadarWidget.module.css'

/** Radial guide angles (degrees, clockwise from top). */
const GUIDES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]

/** Square status indicators ringed around the CORE ACTIVE module. */
const CORE_STATUS = [0, 60, 120, 180, 240, 300]

/** Point on a circle of the given radius around the disc center. */
function point(deg: number, radius: number): { x: number; y: number } {
  const rad = (deg - 90) * (Math.PI / 180)
  return { x: 50 + radius * Math.cos(rad), y: 50 + radius * Math.sin(rad) }
}

/** Static radar rings + crosshair + guides + core module. */
function RadarFace() {
  return (
    <svg className={css.face} viewBox="0 0 100 100" aria-hidden="true">
      {/* Dashed outer ring */}
      <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 2.4" opacity="0.75" />
      {/* Concentric rings */}
      <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.5" />
      <circle cx="50" cy="50" r="23" fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.45" />
      <circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
      {/* Crosshair axes */}
      <line x1="50" y1="2" x2="50" y2="98" stroke="currentColor" strokeWidth="0.35" opacity="0.55" />
      <line x1="2" y1="50" x2="98" y2="50" stroke="currentColor" strokeWidth="0.35" opacity="0.55" />
      {/* Diagonal radial guides */}
      {GUIDES.filter(deg => deg % 90 !== 0).map(deg => {
        const { x, y } = point(deg, 42)
        return <line key={deg} x1="50" y1="50" x2={x.toFixed(1)} y2={y.toFixed(1)} stroke="currentColor" strokeWidth="0.25" opacity="0.3" />
      })}
      {/* Outer tick marks */}
      {GUIDES.map(deg => {
        const inner = point(deg, 43)
        const outer = point(deg, 47.5)
        return <line key={deg} x1={inner.x.toFixed(1)} y1={inner.y.toFixed(1)} x2={outer.x.toFixed(1)} y2={outer.y.toFixed(1)} stroke="currentColor" strokeWidth="0.6" opacity="0.7" />
      })}
      {/* Core module ring + status squares */}
      <circle cx="50" cy="50" r="6.5" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.9" />
      {CORE_STATUS.map(deg => {
        const { x, y } = point(deg, 8.5)
        return <rect key={deg} x={(x - 1.2).toFixed(2)} y={(y - 1.2).toFixed(2)} width="2.4" height="2.4" fill="currentColor" opacity="0.85" />
      })}
      <text x="50" y="51.5" textAnchor="middle" fontSize="4.2" fill="currentColor" letterSpacing="1">CORE ACTIVE</text>
    </svg>
  )
}

/** RADAR widget: scan disc + rotating sweep + core status. */
export function RadarWidget({ useNetwork, color }: RightWidgetHooks) {
  const network = useNetwork(s => s)
  const ping = network.network.pingMs === null ? '—' : `${network.network.pingMs.toFixed(0)}ms`
  return (
    <div className={css.radar} data-testid="edex-radar">
      <div className={css.disc} style={{ '--radar-accent': color } as CSSProperties}>
        <RadarFace />
        <div className={css.sweep} aria-hidden="true" />
      </div>
      <div className={css.foot}>
        <span className={css.footKey}>SIGNAL</span>
        <span className={css.footValue}>{ping}</span>
        <span className={css.footKey}>SECTOR</span>
        <span className={css.footValue}>GRID-07</span>
      </div>
    </div>
  )
}