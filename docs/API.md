# Component API

`<vermilion-matrix>` exposes `mode` (multi or solo) and a defensive array `value` of the selected channel IDs (a Scene, b Perimeter, c Reference). The initial state is multi with a selected. Multi supports zero or more. Solo always keeps exactly one; switching to solo keeps the last activated channel if still selected, otherwise the first active channel, otherwise a. Switching back to multi keeps the solo channel without reviving old routes. Programmatic assignments ignore unknown IDs and do not emit. User mode and route changes emit exactly one composed, bubbling `vermilion-route-change` event with `detail:{mode, channels, reason}`. Reason is mode or route.

`<vermilion-pan>` exposes an integer `value` of -100 to 100, with zero centered. Its real gain math is cosine/sine over a quarter turn. Native changes emit `vermilion-pan-change`, with value, left and right gains. The precision of these event numbers is not rounded to the visible three-decimal display. No routing or audio hardware is connected.

`<vermilion-cue>` exposes integer `value` 0–8 and emits `vermilion-cue-change` with `detail.value` on native add, undo or reset. Programming the value changes the display silently.
