/**
 * Left bar: a vertical stack of swappable system widgets — VITAL SIGNS
 * (bio HUD), RT-MONITOR (resource gauges), and RT-LOG (event log). The
 * composition lives in the LEFT_WIDGETS registry below: add, remove, or
 * reorder a widget by editing one line (its implementation lives in its own
 * folder under widgets/), and every section shares the same chrome via
 * WidgetSection.
 */
import type { LeftWidgetHooks, LeftWidgetSlot } from '../widgets/types.ts'
import { WidgetSection } from '../widgets/WidgetSection.tsx'
import { VitalsWidget } from './widgets/VitalsWidget.tsx'
import { RtMonitorWidget } from './widgets/RtMonitorWidget.tsx'
import { RtLogWidget } from './widgets/RtLogWidget.tsx'
import css from './LeftBar.module.css'

/** The left panel's widget composition (top to bottom). */
const LEFT_WIDGETS: LeftWidgetSlot[] = [
  { id: 'info', title: 'VITAL SIGNS', Component: VitalsWidget },
  { id: 'cpu', title: 'RT-MONITOR', Component: RtMonitorWidget },
  // Flex-fills the leftover bar height so the log runs into the loadavg
  // footer the widget itself renders.
  { id: 'processes', title: 'RT-LOG', fill: true, Component: RtLogWidget },
]

/** The left column content (rendered inside the eDEX shell's left bar). */
export function LeftBar({ usePanel }: LeftWidgetHooks) {
  return (
    <div className={css.panel} data-testid="edex-left-bar">
      {LEFT_WIDGETS.map(widget => (
        <WidgetSection key={widget.id} slot={widget}>
          <widget.Component usePanel={usePanel} />
        </WidgetSection>
      ))}
    </div>
  )
}