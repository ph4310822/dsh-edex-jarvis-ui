/**
 * Right bar: a vertical stack of swappable network widgets — power/defense
 * status, the featured RADAR scan disc, and traffic charts. The composition
 * lives in the RIGHT_WIDGETS registry below: add, remove, or reorder a
 * widget by editing one line (its implementation lives in its own folder
 * under widgets/), and every section shares the same chrome via
 * WidgetSection.
 */
import type { RightWidgetHooks, RightWidgetSlot } from '../widgets/types.ts'
import { WidgetSection } from '../widgets/WidgetSection.tsx'
import { RadarWidget } from './widgets/RadarWidget.tsx'
import { PowerCoreWidget } from './widgets/PowerCoreWidget.tsx'
import { TrafficWidget } from './widgets/TrafficWidget.tsx'
import css from './RightBar.module.css'

/** The right panel's widget composition (top to bottom). */
const RIGHT_WIDGETS: RightWidgetSlot[] = [
  { id: 'network-status', title: 'POWER CORE', Component: PowerCoreWidget },
  // The featured widget (the reference's radar scan disc) replaces the
  // WORLD VIEW globe slot; compact padding keeps the square disc full.
  { id: 'globe', title: 'RADAR', compact: true, Component: RadarWidget },
  // Flex-fills the bar's leftover height (screen − bottom panel − other sections).
  { id: 'traffic', title: 'TRAFFIC', fill: true, Component: TrafficWidget },
]

/** The right column content (rendered inside the eDEX shell's right bar). */
export function RightBar({ useNetwork, color }: RightWidgetHooks) {
  return (
    <div className={css.panel} data-testid="edex-right-bar">
      {RIGHT_WIDGETS.map(widget => (
        <WidgetSection key={widget.id} slot={widget}>
          <widget.Component useNetwork={useNetwork} color={color} />
        </WidgetSection>
      ))}
    </div>
  )
}