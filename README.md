# MELOSA Real Estate — Clean Code / Layered Frontend

Refactor of the approved **MELOSA English Default** release. This is a static, framework-free frontend. The original visual design, content, assets, style rule order, animation timing, RTL/LTR layout, and English-on-load behavior are retained. No build step, npm install, or new runtime dependencies are required.

## Run locally

Extract the ZIP and open `index.html` in a normal browser. Alternatively, from the project directory run:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000/`. Upload the complete project directory to static hosting; retain relative paths. Google Fonts continue to load externally, as in the approved release.

## Project layers

```text
MELOSA-Clean-Code/
├── index.html                     # Presentation / semantic page markup
├── assets/                        # Original logo, texture, responsive images
├── styles/                        # Design system, layout, components, motion
│   ├── 01-foundation.css          # Tokens, reset, shared components
│   ├── 02-navigation.css         # Header, nav, mobile menu base
│   ├── 03-sections.css           # Landing page sections and footer
│   ├── 04-motion-base.css        # Base reveal motion
│   ├── 05-dialogs.css            # Contact and legal dialog presentation
│   ├── 06-rtl-base.css           # Initial Arabic direction rules
│   ├── 07-responsive-base.css    # Breakpoints and base reduced motion
│   ├── 08-typography.css         # Heading clipping safeguards
│   ├── 09-language-control.css   # Language selector styling
│   ├── 10-mobile-navigation.css  # Refined mobile menu styling
│   ├── 11-navigation-geometry.css# Fixed bilingual header geometry
│   ├── 12-rtl-hero.css            # Arabic hero refinements
│   ├── 13-soft-fade.css           # Final opacity-led animation rules
│   └── 14-layout-parity.css       # Final shared bilingual sizing rules
├── scripts/
│   ├── core/                      # Namespace, state, DOM references
│   ├── content/                   # Translation dictionaries
│   ├── features/                  # Localization and language transitions
│   ├── ui/                        # Mobile menu, scroll, reveal, dialogs
│   ├── layout/                    # Shared bilingual geometry calculations
│   └── main.js                    # Initial language application
└── tests/                         # Asset integrity and static validation
```

### Dependency boundaries

The HTML is the presentation layer and the canonical English copy. `scripts/content/translations.js` holds the Arabic translations and captures the original English markup on startup. `core/state.js` owns the shared language and common DOM references. Localization applies translated text and direction, transitions coordinate the existing fade, UI files handle interaction, and `layout/geometry.js` measures both locales and reserves common dimensions. Classic scripts use a single `window.MELOSA` namespace and private closures; they load in dependency order at the end of the document. This preserves direct-file usage without adding module-server requirements.

### Maintaining the design

CSS files are numbered intentionally: preserve their order in `index.html`. Existing cascade overrides and media-query precedence are retained rather than deleting or merging them, because this refactor must not alter the approved appearance. The page markup is retained verbatim outside extracted CSS and JS; this prevents whitespace and inline translation markup changes. The only CSS path adjustment is the texture reference, now relative to `styles/`. Image files are byte-identical to the prior release.

### Validation

Run `python tests/check-project.py` (Node.js is optional for JS syntax checks). Static checks passed: exact HTML markup outside extracted style/script elements, identical CSS rules/declarations and order after normalizing the relocated texture URL, original asset SHA-256 hashes, local file references, English/LTR initial markup, and JS syntax. A fresh visual and interactive Chromium regression test could not be completed because browser navigation was blocked by the execution environment. Pixel-perfect equivalence at runtime is therefore not independently verified in this release.

### Existing launch requirements (unchanged)

- Enquiry dialog is UI-only until a real delivery endpoint is configured. It does not claim messages were sent.
- Privacy and terms still need approved legal copy.
- Replace the approximate logo with the official asset when available.
- Architecture images are illustrative generated visuals, not actual developments. The 3840px versions are upscaled, not native 4K.
- Corporate copy and external font behavior require final publication review.
