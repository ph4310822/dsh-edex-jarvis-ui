# Analysis — JARVIS Dashboard

## Reference
`jarvis-dashboard-ui-xqnrnbw1.sites.blink.new-1769625636049.webp` (1400×1050 WebP)

## Theme

| Role | Hex | Notes |
|------|-----|-------|
| Background | `#03040b` | Near-black deep navy canvas |
| Panel/card fill | `#051118` | Very slightly lighter than canvas |
| Primary accent | `#1ac7e2` | Cyan electric blue — icons, active text, borders |
| Secondary accent | `#0b6b7a` | Muted teal-cyan for dimmed elements |
| Text primary | `#d4f7ff` | Bright cyan-white |
| Text secondary | `#5a8993` | Muted teal-gray for labels |
| Semantic success | `#2ee6a6` | Green-cyan |
| Semantic warn | `#f4d35e` | Yellow |
| Semantic error | `#ff5b6b` | Red |
| Semantic info | `#1ac7e2` | Cyan (same as accent) |
| Glow | `#1ac7e2` | Subtle-to-moderate cyan glow |

## Border Language

Cards use **full 1px solid cyan rectangles** (color `#1a6670`) with **0px corner radius** and very subtle HUD corner accent. Cards float with visible gaps over the near-black canvas. Panels (column cells) have no border — they recede into the canvas. 1px low-contrast dividers inside cards. The AWAITING COMMAND pill is a dark rounded capsule with 1px cyan border and soft glow. Active elements get a moderate cyan outer glow.

## Layout

```
┌─────────────────────────────────────────────────────────┐
│  JARVIS     SYSTEM STATUS: OPTIMAL     LOCAL TIME    ⚙ │
├────────────┬──────────────────────────┬─────────────────┤
│  VITAL     │   RADAR / CORE ACTIVE    │  POWER CORE     │
│  SIGNS     │   (circular scan disc)   │  98% / 100%     │
│ 72 BPM     │   ─── concentric rings   │  DEFENSE        │
│ ECG───     │   ─── crosshair          │  □ □ □ □        │
│ Body Temp  │   ─── dashed outer ring  │                 │
│ Neural     │   ─── CORE ACTIVE label  │  RT-LOG         │
│            │                          │  INTEGRITY OK   │
│ RT-MONITOR │   ⌄ AWAITING COMMAND...  │  BIO-SYNC 98.4% │
│ CPU Load   │   (capsule pill + wave)  │  PERIMETER      │
│ Memory     │──────────────────────────│  ACTIVE          │
│ Storage    │  files | preview | TERM  │                 │
├────────────┴──────────────────────────┴─────────────────┤
│            TERMINAL (jarvis --analyze)                   │
└─────────────────────────────────────────────────────────┘
```

## Widget Reconciliation

| Reference widget | eDEX slot | Match | Action |
|-----------------|-----------|-------|--------|
| VITAL SIGNS (heart rate, ECG, temp, neural link) | `info` | partial | Replace with vitals-style card using usePanel hooks |
| RT-MONITOR (CPU/Memory/Storage bars) | `cpu` | HIGH | Replace with 3-row progress bars, same panel data |
| RT-LOG (timestamped log lines) | `processes` | HIGH | Replace with log-style list |
| POWER CORE (98%/100% + defense buttons) | `network-status` | partial | Replace with status values + button grid |
| TERMINAL (`>_ jarvis --analyze`) | `terminal` | HIGH | Restyle with JARVIS prompt |
| RADAR (scan disc, CORE ACTIVE) | `globe` | **FEATURED** | Replace WORLD VIEW globe with circular scan disc |
| UP-LINK (signal encryption badge) | — | none | Not implemented (no counterpart) |

## Key Features
- **Featured widget**: RADAR — circular scan disc with dashed outer ring, 2-3 concentric rings, crosshair, diagonal radial lines, `CORE ACTIVE` core module, subtle cyan glow, rotating sweep animation
- **Top bar**: JARVIS brand + SYSTEM STATUS/OPTIMAL + LOCAL TIME (thin cyan-themed header)
- **Command pill**: AWAITING COMMAND... capsule with mic icon and waveform bars