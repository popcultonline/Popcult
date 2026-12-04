# December 2026: red-tag specials

Lydia's December brief lists pop, blind box, squish, DIY craft kits, and anime figures, with red-tag sales and no fixed discount. Customer copy uses “Pop figures”, “Blind boxes”, “Squishies”, “DIY craft kits”, and “Anime figures”. No exact prices, savings percentages, online shopping, gift wrapping, availability promises, or holiday opening hours are added. Red tags identify selected items; visitors find prices and selection in store.

## Reverting and scheduling

`data/season.ts` controls the presentation. Default mode uses the Eastern calendar:
- December 1–25, 2026: Christmas design and December specials.
- December 26–31: December specials remain; the tree and Christmas wording are removed.
- January 1, 2027 onward: regular design returns. No automatic annual recurrence.

Set server environment variable `POPCULT_THEME=classic` and restart/redeploy for immediate rollback. `christmas` and `december` are manual previews that deliberately bypass the date schedule; remove the override for automatic scheduling. Date transitions are evaluated on fresh requests; an already-open page changes on refresh/navigation.

November source files, assets, and campaign date logic remain untouched. `design-archive/november-2026/site-before-christmas.tar.gz` preserves app, components, data, lib, November assets and documentation before these edits. `base-commit.txt` records the original Git revision. Extract the archive into a separate temporary directory for comparison or selective restoration; do not blindly extract over later work. Bringing back the November look does not authorize reactivating expired offers.

Holiday components and CSS are separate: `components/holiday/`, `app/holiday.css`, and `public/holiday/`. The stylesheet is scoped to the seasonal body attribute. Regular components remain available, with only layout/home selection wiring changed. Server request-time rendering prevents refresh flashes and keeps date decisions out of static builds.

## Sources

- Design research: https://studio.swiperjs.com/templates/christmas-gift-guide (editorial gift-guide composition) and https://contra.com/p/RYobPcMo-velvet-christmas-gifts-and-holiday-website-design (holiday palette / gift focus). Reference only; no template code or imagery copied.
- Tree and gift SVGs: https://github.com/twitter/twemoji/tree/master/assets/svg (1f384.svg, 1f381.svg). CC BY 4.0; downloaded unchanged, source license in public/holiday/LICENSE-GRAPHICS, attribution visible in campaign.
- Berkshire Swash uses the existing locally stored font and OFL license in public/seasonal.

Local review only; no deployment performed.

December refinement: locally hosted Nunito (https://github.com/google/fonts/tree/main/ofl/nunito; OFL license at public/holiday/Nunito-OFL.txt) replaces Arial for seasonal body/navigation/button text. A CSS Santa hat decorates only the header logo in Christmas mode; the original logo asset is unchanged. Repeated ribbon, eyebrow, tag caption, and extra CTA were removed.

Padoru artwork: user-supplied `fate-nero-claudius.png`, copied unchanged to `public/holiday/padoru.png`; not part of the Twemoji license. Visible only in Christmas mode, in a shared layered scene on mobile and desktop, alongside the tree, tag, gift, and stars. Motion loops gently and is disabled under prefers-reduced-motion.
