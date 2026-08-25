/**
 * RT-LOG widget: a timestamped system event log (the reference's right-mid
 * card). Rows carry a severity tag and a message; the newest entries are
 * prepended. Sample JARVIS-flavored events — the processes hook provides the
 * live panel data, and the log synthesizes a rolling event stream around it.
 */
import { useEffect, useState } from 'react'
import type { LeftWidgetHooks } from '../../widgets/types.ts'
import css from './RtLogWidget.module.css'

interface LogLine {
  readonly time: string
  readonly tag: 'SYS' | 'BIO' | 'DEF' | 'NET'
  readonly text: string
}

const SEED: readonly LogLine[] = [
  { time: '09:41:12', tag: 'SYS', text: 'SYSTEM INTEGRITY CHECK COMPLETE' },
  { time: '09:41:05', tag: 'BIO', text: 'BIO-SYNC STABLE AT 98.4%' },
  { time: '09:40:58', tag: 'DEF', text: 'DEFENSE PERIMETER ACTIVE' },
  { time: '09:40:47', tag: 'NET', text: 'UP-LINK SECURED · STAR-SAT-4' },
]

const ROTATIONS: readonly { tag: LogLine['tag']; text: string }[] = [
  { tag: 'SYS', text: 'CORE TEMPERATURE NOMINAL' },
  { tag: 'SYS', text: 'SUBSYSTEM SCAN PASSED' },
  { tag: 'BIO', text: 'NEURAL LINK SYNCED' },
  { tag: 'DEF', text: 'SHIELD GRID CHARGED 100%' },
  { tag: 'NET', text: 'LATENCY 12MS · PACKET LOSS 0%' },
  { tag: 'SYS', text: 'REACTOR OUTPUT STABLE' },
  { tag: 'BIO', text: 'VITALS WITHIN RANGE' },
  { tag: 'DEF', text: 'PERIMETER SCAN CLEAR' },
]

function nowText(): string {
  const now = new Date()
  const pad = (value: number): string => String(value).padStart(2, '0')
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
}

/** RT-LOG widget: rolling timestamped system log. */
export function RtLogWidget(_props: LeftWidgetHooks) {
  const [lines, setLines] = useState<LogLine[]>(() => [...SEED])
  const [tick, setTick] = useState(0)

  // Append a rotating event every ~4s, keep the last 8 rows.
  useEffect(() => {
    const timer = setInterval(() => {
      const item = ROTATIONS[Math.floor(Math.random() * ROTATIONS.length)] as { tag: LogLine['tag']; text: string }
      setLines(prev => [...prev.slice(-7), { time: nowText(), tag: item.tag, text: item.text }])
      setTick(value => value + 1)
    }, 4000)
    return () => { clearInterval(timer) }
  }, [])

  return (
    <div className={css.log} data-testid="edex-rt-log">
      {lines.map((line, index) => (
        <div key={`${tick}-${index}`} className={css.line} data-tag={line.tag}>
          <span className={css.time}>{line.time}</span>
          <span className={css.tag}>{line.tag}</span>
          <span className={css.text}>{line.text}</span>
        </div>
      ))}
    </div>
  )
}
