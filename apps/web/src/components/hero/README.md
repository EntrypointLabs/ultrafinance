# Hero console mock

The dashboard in the landing hero (`HeroDashboard.tsx` and `pages/`) is a mock of the UltraFinance Platform console in `apps/platform`. It uses sample data, and you can click it: the sidebar switches pages, and the approve, pause and retry buttons change state.

It must match the console. When the console changes, update the mock in the same change. That covers its sidebar sections and items, their order and badges, the org switcher, the Test and Live toggle, the Test mode banner, and each page's headings, cards, tables and copy.

## Where the data comes from

- **Sample data:** `src/content/dashboard.ts`. This is a copy of what the console shows for its sample organization, Halo Markets, in Test mode.
- **Console sources:** the console works its data out inside `apps/platform/src/legacy/controller.js` and draws its sidebar in `apps/platform/src/features/developers/DevelopersPage.jsx`. Neither can be imported into this app, so their data is copied here.
- **Icon paths:** the sidebar icons in `DASHBOARD_ICON_PATHS` are the console's own icon paths, copied.
- **Venue logos:** most come from the site's shared sprite sheet. Four come from `src/content/venueLogos.ts`: Coinbase, Kraken, Uniswap and Jupiter. Those four are copied from `apps/platform/src/domain/logos.ts`.

Do not import from `apps/platform`. Copy what the mock needs into `src/content`, so the mock does not break when console files move.

The mock is drawn with a smaller type scale than the console so it fits the hero stage. Keep the scroll tilt, the hero sizing and the reduced-motion behaviour in `HeroSection.tsx` as they are.
