/**
 * RT-MONITOR widget: three labeled progress rows — CPU Load, Memory,
 * Storage — each with a small icon, live value, and a horizontal bar with a
 * glowing tip. Live data from the panel snapshot (cpuBusy / memory / swap as
 * the storage stand-in since the host exposes no filesystem-usage slice).
 */
import type { LeftWidgetHooks } from '../../widgets/types.ts'
import css from './RtMonitorWidget.module.css'

/** Glowing horizontal progress bar. */
function Gauge({ ratio }: { ratio: number }) {
  const pct = Math.min(100, Math.max(0, Math.round(ratio * 100)))
  return (
    <div className={css.gaugeTrack} aria-hidden="true">
      <div className={css.gaugeFill} style={{ width: `${pct}%` }} />
    </div>
  )
}

/** One labeled monitor row. */
function MonitorRow({ icon, label, value, ratio }: { icon: string; label: string; value: string; ratio: number }) {
  return (
    <div className={css.row}>
      <div className={css.rowHead}>
        <span className={css.rowIcon}>{icon}</span>
        <span className={css.rowLabel}>{label}</span>
        <span className={css.rowValue}>{value}</span>
      </div>
      <Gauge ratio={ratio} />
    </div>
  )
}

/** Average per-core busy percentage. */
function avgBusy(busy: readonly number[]): number {
  if (busy.length === 0) return 0
  return busy.reduce((sum, value) => sum + value, 0) / busy.length
}

/** RT-MONITOR widget: CPU Load / Memory / Storage live rows. */
export function RtMonitorWidget({ usePanel }: LeftWidgetHooks) {
  const panel = usePanel(s => s)
  const cpuRatio = avgBusy(panel.cpuBusy) / 100
  const memRatio = panel.memoryTotalGiB > 0 ? panel.memoryUsedGiB / panel.memoryTotalGiB : 0
  const swapRatio = panel.swapTotalGiB > 0 ? panel.swapUsedGiB / panel.swapTotalGiB : 0
  // Storage row reuses the swap series (no dedicated usage slice on the host).
  const storageRatio = swapRatio

  return (
    <div className={css.monitor}>
      <MonitorRow
        icon="⚡"
        label="CPU LOAD"
        value={`${Math.round(cpuRatio * 100)}%`}
        ratio={cpuRatio}
      />
      <MonitorRow
        icon="▤"
        label="MEMORY"
        value={`${panel.memoryUsedGiB.toFixed(1)}/${panel.memoryTotalGiB.toFixed(1)} GiB`}
        ratio={memRatio}
      />
      <MonitorRow
        icon="◫"
        label="STORAGE"
        value={`${panel.swapUsedGiB.toFixed(1)}/${panel.swapTotalGiB.toFixed(1)} GiB`}
        ratio={storageRatio}
      />
      <div className={css.foot}>
        <span className={css.footKey}>LOADAVG</span>
        <span className={css.footValue}>{panel.loadavg.map(value => value.toFixed(2)).join(' ')}</span>
      </div>
    </div>
  )
}
