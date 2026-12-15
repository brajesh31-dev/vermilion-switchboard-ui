# Vermilion Switchboard architecture

The three independent modules draw panels locally and expose native controls and composed events. The root gallery imports the same modules as the standalone demos. There is no audio graph behind the example schematic.

~~~mermaid
flowchart LR
  Mode[Choose routing mode] --> Routes[Normalize selected routes]
  Multi[Native checkboxes] --> Routes
  Solo[Native radios] --> Routes
  Routes --> State[Commit exact active routes immediately]
  State --> Art[Relay travel and contact flare, or reduced-motion snap]
  Pan[Native pan range] --> Gain[Calculate equal-power left/right values]
  Cue[Count or undo] --> History[Maintain bounded cue state]
~~~

Switching to solo normalizes route state; pan and cue tools do not mutate it. The host can read or wire these independent values into an application. Device permission, real-time signals and audio playback are the host's responsibility.
