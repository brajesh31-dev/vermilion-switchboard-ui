![Vermilion Switchboard title plate with original three-route relay schematic](docs/hero.svg)

# Vermilion Switchboard UI

A 1970s-style control desk in three independent browser components. Multi routing can connect several channels, while solo routes exactly one. The pan trim displays equal-power left/right gains without playing audio, and the cue counter tracks up to eight marks with undo and reset.

| Control | Standalone source | Independent package identity |
| --- | --- | --- |
| Signal matrix | [Demo](signal-matrix/index.html) | `@brajesh31-dev/vermilion-switchboard-ui-signal-matrix` |
| Pan trim | [Demo](pan-trim/index.html) | `@brajesh31-dev/vermilion-switchboard-ui-pan-trim` |
| Cue counter | [Demo](cue-counter/index.html) | `@brajesh31-dev/vermilion-switchboard-ui-cue-counter` |

Serve the checkout with `python3 -m http.server 8080`, then open `http://localhost:8080/`. Switch between native checkboxes and a native solo radio group. Route selection commits immediately; the contact movement and bus flare follow it and settle. Reduced motion keeps the routing logic without the transient effects.

```html
<script type="module" src="./signal-matrix/signal-matrix.js"></script>
<vermilion-matrix></vermilion-matrix>
```

Each component can be packed from this checkout without a registry (e.g. `npm pack ./signal-matrix`). Package names are identities, not claims of publication. [API](docs/API.md) · [Verification](docs/VERIFICATION.md) · [Accessibility](ACCESSIBILITY.md) · [Integration index](llms.txt).

Original schematics and code by Brajesh Kumar, under the [MIT License](LICENSE).
