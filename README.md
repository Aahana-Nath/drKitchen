# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Spice personality quiz

The homepage [quiz popup](./app/components/TheQuizPopup.vue) opens after 2.5 seconds
once per browser tab/session. Its floating button always lets visitors reopen it,
including their in-progress question or completed result. Closing a pending selection
cancels it. Restart clears answers and scores and returns to question one.
The public share link (`https://www.drkitchen.com/?spice-quiz=1`) opens it immediately.
There is no product redirect, checkout integration, coupon, backend, or database.

- Edit names, descriptions, categories, traits, illustrations, questions, answer
  mappings, and weights in [the centralized configuration](./app/data/spiceQuiz.ts).
  Rasoi Royal uses the original mascot assets in `public/popup/1.png` and
  `public/popup/1.webm`. Street Style Maverick, Fresh Flavour Muse, and Masala
  Alchemist use their supplied Cloudinary still images. Their original numbered
  PNG and WebM files remain in place but are not displayed. Internal scoring IDs
  remain unchanged.
- [Scoring](./app/utils/spiceQuizScoring.ts) awards two points for question one
  and one for each remaining question (five total). Ties prefer question one's
  personality, then the most individual answers, then `personalityOrder`.
- [The result component](./app/components/SpiceQuizResult.vue) copies a
  personality-specific quiz link when "Share result" is clicked.
- GA4 events reuse the existing `nuxt-gtag` integration: `spice_quiz_opened`,
  `spice_quiz_started`, `spice_quiz_question_answered`, `spice_quiz_completed`,
  `spice_personality_result`, `spice_quiz_restarted`, and `spice_result_shared`.
  Link-copy events are emitted only after the browser reports success.

Clipboard features require HTTPS (or localhost) and browser support. If copying
fails, the result link is shown for manual copying. No social platform menu opens.
External Cloudinary images require network access.

Run the dependency-free scoring and share-URL tests with Node 22.15+:

```bash
node --experimental-strip-types --test tests/spiceQuiz.test.mjs
```

Tests cover all 256 answer paths, every personality, five-point maximum, partial
scores/reset, tie-break branches, invalid answers, and share text/URL encoding.
Production compilation uses the existing `npm run build`.

### Animated result mascot

Every result has a "Copy & download image" button. It exports a clean result card
as a PNG (including content below the scroll area) and starts a local download.
The exported card omits the close icon, action buttons, sharing controls, and
status messages, and adds "DrKitchen told me I'm a [personality name]!"
The live popup retains its controls.
On HTTPS/localhost, it also attempts to copy the PNG using the image Clipboard API.
If clipboard support or permission is missing, the download still works and the
popup explains the limitation. Image export uses a lazy-loaded `html-to-image`
dependency and a temporary offscreen copy; the mascot is captured as its original
static PNG and spice bowls remain visible rather than their hover packets.
Remote images must allow CORS for browser-side image export. Export failures are
shown explicitly; no backend, upload, or third-party screenshot service is used.

The quiz intro, question cards, results, and sharing controls use a dark
forest-green palette with cream text and gold accents, scoped to the popup.
An understated gold floral ornament repeats behind the content using a local SVG.
The rest of the website keeps its existing theme.
Personality trait bubbles are not displayed; trait data remains in the configuration.
Street Style Maverick also shows a "Your DrKitchen Match" section with Chaat
Masala, Red Chilli, and Cumin (Jeera). Its labels and supplied image URLs are
editable in that personality's `kitchenMatch` configuration. Fresh Flavour Muse
uses the same section with Dhaniya Seeds, Cumin (Jeera), and Fennel.
Masala Alchemist includes Turmeric, Garam Masala, Coriander Seeds, and Elaichi,
using the existing local cardamom image. Its four spices form a row on desktop
and mobile. The mobile result uses a compact layout to fit typical phone screens;
scrolling remains available for unusually short screens, zoom, and error messages.
Rasoi Royal includes Turmeric, Garam Masala, and Kitchen King in the
three-column match grid.
Verified matches (Turmeric, Red Chilli, Garam Masala, Cumin, Kitchen King, and Fennel)
reveal their existing catalogue packet on hover or keyboard focus and link to
their product detail pages. Touch users can tap to navigate. The label-to-product
mapping is `kitchenMatchProductNames` in the quiz configuration. Chaat Masala,
Coriander Seeds, and Elaichi remain unlinked until correct catalogue
entries and detail pages are available; no unrelated product redirects are used.

[AnimatedMascot](./app/components/AnimatedMascot.vue) is used by the Rasoi Royal
quiz result, not the homepage hero. The other three results display their supplied
still images instead.
It displays each result's original transparent PNG
until the supplied VP9 WebM is playing, then displays only the video. The files
are served unchanged; no conversion, recolouring, framing, or movement effects
are applied. Desktop results place the mascot alongside the text; mobile results
stack a smaller mascot above it, without cropping.

The mascot starts the muted inline video immediately when eligible and loops
continuously without controls or a timed image pause between plays.
The video is created only when visible and motion is allowed and uses
`preload="none"`. Going offscreen or hiding the tab cancels the cycle and restores
the image; returning starts playback immediately. Reduced-motion preferences, load errors and
autoplay rejection show the static PNG in the same aspect-ratio-reserved container.
Playback failures are logged in the browser console. WebM alpha playback depends
on browser support; the static image preserves its original transparency.
Right-click and dragging are disabled only on the mascot images and videos, and
the video declares `controlslist="nodownload"`. These discourage casual saving;
they do not prevent access through browser developer tools or hide public URLs.
The supplied WebM was verified playing inside the quiz in installed
Google Chrome. Its corner alpha values are near-transparent, not completely zero,
so any faint edge haze is part of the unmodified source. The integrated browser
test environment rejected this WebM's container; in that environment the PNG
fallback was verified instead.
