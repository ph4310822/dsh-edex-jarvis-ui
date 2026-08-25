/**
 * VITAL SIGNS widget: heart rate + ECG pulse line, activity bar, body
 * temperature, and neural-link status — the reference's left-top card.
 * Bio readouts are sample content (the panel hooks don't expose vitals);
 * the live panel clock drives the HUD timestamp.
 */
import { useEffect, useState } from 'react'
import type { LeftWidgetHooks } from '../../widgets/types.ts'
import css from './VitalsWidget.module.css'

/** Sample ECG waveform (normalized 0..1; a P-QRS-T beat shape). */
const ECG: readonly number[] = [
  0.5, 0.5, 0.5, 0.48, 0.45, 0.42, 0.4, 0.38, 0.36, 0.35, 0.34, 0.33, 0.32,
  0.31, 0.3, 0.29, 0.28, 0.27, 0.26, 0.25, 0.24, 0.23, 0.22, 0.21, 0.2, 0.19,
  0.18, 0.17, 0.16, 0.15, 0.14, 0.13, 0.12, 0.11, 0.1, 0.09, 0.08, 0.07, 0.06,
  0.05, 0.04, 0.03, 0.02, 0.01, 0.0, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06,
  0.08, 0.1, 0.12, 0.14, 0.16, 0.18, 0.2, 0.22, 0.24, 0.26, 0.28, 0.3,
  0.32, 0.34, 0.36, 0.38, 0.4, 0.42, 0.44, 0.46, 0.48, 0.5, 0.52, 0.54,
  0.56, 0.58, 0.6, 0.62, 0.64, 0.66, 0.68, 0.7, 0.72, 0.74, 0.76, 0.78,
  0.8, 0.82, 0.84, 0.86, 0.88, 0.9, 0.92, 0.94, 0.96, 0.98, 1.0, 0.98,
  0.95, 0.92, 0.9, 0.88, 0.86, 0.84, 0.82, 0.8, 0.78, 0.76, 0.74, 0.72,
  0.7, 0.68, 0.66, 0.64, 0.62, 0.6, 0.58, 0.56, 0.54, 0.52, 0.5, 0.48,
  0.46, 0.44, 0.42, 0.4, 0.38, 0.36, 0.34, 0.32, 0.3, 0.28, 0.26, 0.24,
  0.22, 0.2, 0.18, 0.16, 0.14, 0.12, 0.1, 0.08, 0.06, 0.04, 0.02, 0.0,
  0.02, 0.04, 0.06, 0.08, 0.1, 0.12, 0.14, 0.16, 0.18, 0.2, 0.22, 0.24,
  0.26, 0.28, 0.3, 0.32, 0.34, 0.36, 0.38, 0.4, 0.42, 0.44, 0.46, 0.48, 0.5,
]

/** ECG pulse line: a fixed beat shape scrolling left through a clip window. */
function EcgLine() {
  return (
    <svg className={css.ecg} viewBox="0 0 120 36" preserveAspectRatio="none" aria-hidden="true">
      <polyline
        className={css.ecgTrace}
        points={ECG.map((value, index) => `${(index / (ECG.length - 1)) * 120},${34 - value * 30}`).join(' ')}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  )
}

/** Small horizontal activity bar (sample distribution). */
function ActivityBar() {
  const bars = [0.3, 0.55, 0.42, 0.68, 0.5, 0.78, 0.6, 0.85, 0.7, 0.92]
  return (
    <div className={css.activity} aria-hidden="true">
      {bars.map((value, index) => (
        <span key={index} className={css.activityBar} style={{ height: `${Math.round(value * 100)}%` }} />
      ))}
    </div>
  )
}

/** VITAL SIGNS widget: heart rate + ECG, activity, body temp, neural link. */
export function VitalsWidget({ usePanel }: LeftWidgetHooks) {
  const panel = usePanel(s => s)
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => { clearInterval(timer) }
  }, [])
  const pad = (value: number): string => String(value).padStart(2, '0')
  const clock = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`

  return (
    <div className={css.vitals}>
      <div className={css.clock}>{clock}</div>
      <div className={css.hrRow}>
        <span className={css.hrLabel}>HEART RATE</span>
        <span className={css.hrValue}>72 <span className={css.hrUnit}>BPM</span></span>
      </div>
      <EcgLine />
      <ActivityBar />
      <div className={css.facts}>
        <div className={css.fact}><span className={css.factKey}>BODY TEMP</span><span className={css.factValue}>98.6 °F</span></div>
        <div className={css.fact}><span className={css.factKey}>NEURAL LINK</span><span className={css.factOk}>ACTIVE</span></div>
      </div>
      <div className={css.foot}>
        <span className={css.footKey}>TASKS</span><span className={css.footValue}>{panel.tasks}</span>
      </div>
    </div>
  )
}
