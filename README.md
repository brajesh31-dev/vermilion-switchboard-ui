![Vermilion Switchboard title plate with original three-route relay schematic](docs/hero.svg)

# Vermilion Switchboard UI

A 1970s-style control desk in three independent browser components. Multi routing can connect several channels, while solo routes exactly one. The pan trim displays equal-power left/right gains without playing audio, and the cue counter tracks up to eight marks with undo and reset.

[Live gallery](https://brajesh31-dev.github.io/vermilion-switchboard-ui/) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](ACCESSIBILITY.md) · [Release guide](RELEASE.md)

## Contents

- [Controls](#controls)
- [Quickstart](#quickstart)
- [Install from GitHub Packages](#install-from-github-packages)
- [Artwork notice](NOTICE)

## Controls

| Control | Standalone source | Independent package identity |
| --- | --- | --- |
| Signal matrix | [Demo](signal-matrix/index.html) | `@brajesh31-dev/vermilion-switchboard-ui-signal-matrix` |
| Pan trim | [Demo](pan-trim/index.html) | `@brajesh31-dev/vermilion-switchboard-ui-pan-trim` |
| Cue counter | [Demo](cue-counter/index.html) | `@brajesh31-dev/vermilion-switchboard-ui-cue-counter` |

## Quickstart

Serve the checkout with `python3 -m http.server 8080`, then open `http://localhost:8080/`. Switch between native checkboxes and a native solo radio group. Route selection commits immediately; the contact movement and bus flare follow it and settle. Reduced motion keeps the routing logic without the transient effects.

```html
<script type="module" src="./signal-matrix/signal-matrix.js"></script>
<vermilion-matrix></vermilion-matrix>
```

Each component can be packed from this checkout without a registry (e.g. `npm pack ./signal-matrix`). Local packing does not prove registry availability. [API](docs/API.md) · [Verification](docs/VERIFICATION.md) · [Accessibility](ACCESSIBILITY.md) · [Integration index](llms.txt).

## Install from GitHub Packages

Authenticate the `@brajesh31-dev` scope for the GitHub registry. Install a single browser module:

~~~sh
npm install @brajesh31-dev/vermilion-switchboard-ui-signal-matrix
npm install @brajesh31-dev/vermilion-switchboard-ui-pan-trim
npm install @brajesh31-dev/vermilion-switchboard-ui-cue-counter
~~~

The `@brajesh31-dev/vermilion-switchboard-ui` umbrella registers all three. Import on the client. Public npm is not the GitHub registry.

Original schematics and code by Brajesh Kumar, under the [MIT License](LICENSE).
