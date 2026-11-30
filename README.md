# MELOSA Real Estate — Clean Code / Layered Frontend

MELOSA is a static, framework-free frontend that opens in English and supports Arabic. No build step, npm install, or new runtime dependencies are required.

## Run locally

Extract the ZIP and open `index.html` in a normal browser. Alternatively, from the project directory run:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000/`. Upload the complete project directory to static hosting and retain relative paths. Google Fonts load in the background, with system fonts available immediately.

## Project layers

```text
MELOSA-Clean-Code/
├── index.html                     # Presentation / semantic page markup
├── assets/                        # Logo, texture, optimized responsive images
├── styles/                        # Design system, layout, components, motion
│   ├── 01-foundation.css          # Tokens, reset, shared components
│   ├── 02-navigation.css         # Header, nav, mobile menu base
│   ├── 03-sections.css           # Landing page sections and footer
│   ├── 04-motion-base.css        # Base scroll indicator motion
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
│   ├── ui/                        # Mobile menu, scroll, dialogs
│   └── layout/                    # Shared bilingual geometry calculations
└── tests/                         # Asset integrity and static validation
```

### Dependency boundaries

The HTML contains the canonical English copy. `scripts/content/translations.js` holds the Arabic translations and captures the English markup on startup. `core/state.js` owns the shared language and common DOM references. Localization applies translated text and direction, transitions coordinate the fade, and `layout/geometry.js` reserves common dimensions starting with the first language switch. Deferred classic scripts use a single `window.MELOSA` namespace and run in dependency order. The site can also open directly from a local file.

### Maintaining the design

Preserve the order of the numbered CSS files in `index.html` to keep cascade and media-query precedence. When changing the responsive hero image, keep the preload candidates and sizes in sync with the hero markup. Section photos use native lazy loading, and the mobile menu requests its photo the first time it opens.

### Validation

Run `python tests/check-project.py` to check asset hashes, local file references, and the English/LTR default. The script also checks JavaScript syntax when Node.js is installed.

### Existing launch requirements (unchanged)

- Enquiry dialog is UI-only until a real delivery endpoint is configured. It does not claim messages were sent.
- Privacy and terms still need approved legal copy.
- Replace the approximate logo with the official asset when available.
- Architecture images are illustrative generated visuals, not actual developments. The 3840px versions are upscaled, not native 4K.
- Corporate copy and external font behavior require final publication review.
