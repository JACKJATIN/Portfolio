# Iso Rack

Inspired by a landing page posted by Saboor (@uisabor) on X. A white page over a faint square grid, like the sheet an engineer draws on. Bold black grotesk headlines sit on the left with a short grey line and a red-orange button; beside them stands a small set of isometric hardware drawn in fine grey hairlines: racks with vents and drive bays, a desk unit with sleds that slide out, a storage shelf, all joined by dotted wires. Small red-orange lights blink on the fronts and red dots travel along the wires. Lower down, the same drawings shrink into feature icons set in hairline cells, and specs are set in a mono face. Red-orange is the only colour on the page. The mood is precise, clean, engineered and quietly confident.

Use it for: infrastructure and hosting, backup and storage, networking and edge hardware, render farms, lab and clinic IT, smart devices with a physical box, any product whose story is "these machines, joined like this". Avoid it for: food, fashion and lifestyle brands that need photography up front, playful consumer apps, dark moody launches, anything without a physical or architectural idea to draw.

## How to use this file

Give this file, `tokens.css` and `components.css` to your AI coding tool and say:

> Build [your page] in the Iso Rack style. Follow DESIGN.md exactly. Use the tokens in tokens.css and the classes in components.css; don't invent new colors, fonts, radii or shadows. Draw hardware as isometric line drawings with the recipe in DESIGN.md.

`demo.html` (a landing page), `pricing.html`, `blog.html` and `signup.html` are complete example pages built only with the kit, for an invented backup service for clinics and small labs called Copyhold, in Halifax, West Yorkshire: a unit in the back office called the Keep, a vault in Leeds and a cartridge on an unplugged shelf in Exeter.

## Fonts

All free on Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=Hubot+Sans:wght@400;500;600;800&family=Reddit+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

| Role | Font | Use |
|---|---|---|
| Headlines | Hubot Sans 800 | Hero, h1, h2, big figures and prices. Tight tracking (-0.035em), line height 0.94. A second phrase in the same headline can turn grey with `.ir-ghost`. |
| Body | Hubot Sans 400 to 600 | Paragraphs at 16 to 19px, 600 for small titles, table cells and buttons. |
| Specs and labels | Reddit Mono 400 to 600 | Eyebrows, form labels, spec values, times, dimensions, drawing callouts and captions. 11 to 12px, uppercase, tracked 0.06em. Anything a technician would read off a label. |

## Color

| Token | Hex | Use |
|---|---|---|
| `--ir-paper` | #FFFFFF | The page and every card. |
| `--ir-grid-line` | #EEF0F2 | The 32px square grid behind the whole page. |
| `--ir-panel` | #F7F8F9 | Table heads, photo frames, quiet panels. |
| `--ir-ink` | #0E0F11 | Headlines, black buttons, the strong hairline on featured boxes. |
| `--ir-muted` | #5F656C | Body copy in leads and cells; `--ir-text` (#26292E) for long reading. |
| `--ir-ghost` | #8A9097 | The grey second phrase of a headline. |
| `--ir-rule` | #DDE0E4 | Every hairline: cells, tables, inputs, dividers. |
| `--ir-draw` | #7C8289 | Drawing outlines. `--ir-draw-soft` for detail lines, `--ir-draw-dark` for small dark parts. |
| `--ir-face-top` / `--ir-face-front` / `--ir-face-side` | #FFFFFF / #FBFBFC / #F1F2F4 | The three faces of every drawn box, lightest on top. |
| `--ir-signal` | #EF4B1C | The only colour: lit LEDs, travelling data dots, the main button, the active slider, one marker per section. |
| `--ir-signal-wash` | #FDEFE9 | Focus rings and the tint behind a selected row. |

Photos are always greyscale through `--ir-photo-filter`, so the signal stays the only colour. Never add a second accent, a gradient or a tinted background.

## Type scale

| Token | Size | Use |
|---|---|---|
| `--ir-text-hero` | 46 to 92px | The landing headline only, two lines that don't wrap (`.ir-hero-title--wide`). |
| `--ir-text-h1` | 42 to 80px | Page titles and the closing panel. |
| `--ir-text-h2` | 32 to 52px | Section titles. |
| `--ir-text-figure` | 40 to 68px | Prices, sizes and clock readouts. |
| `--ir-text-h3` | 21px | Card and plan titles. |
| `--ir-text-lead` | 19px | The paragraph beside a section title. |
| `--ir-text-body` | 16px | Body; articles read at 18px. |
| `--ir-text-mono` / `--ir-text-micro` | 12 / 11px | Labels, specs, callouts. |

## Shape and space

- Radius is 3px on buttons and inputs, 0 on cells, tables and cards. Nothing is pill-shaped except the LEDs.
- Cells sit in one hairline grid (`.ir-cells`): a 1px gap over a `--ir-rule` background, so the lines are shared and never doubled.
- No shadows on cards. `--ir-shadow-pop` only for the open phone menu.
- Spacing is a 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 scale. Sections are 64 to 104px apart (`--ir-section`); the content is 1280px wide, articles 680px.
- The grid background is part of the look: keep it on every page, and keep cards white so they lift off it.

## Components (in components.css)

- **Page and nav**: `.ir` on `<body>` (white plus grid), `.ir-wrap`, `.ir-nav` with `.ir-nav__links`, `.ir-nav__end`, `.ir-menu-btn` (below 1080px the links drop down; `.ir-nav__more` holds the sign-in and main links inside the phone menu), `.ir-logo` with `.ir-logo-art`.
- **Type**: `.ir-hero-title` (+ `--wide`), `.ir-h1`, `.ir-h2`, `.ir-h3`, `.ir-ghost`, `.ir-lead`, `.ir-label` (+ `--ink`), `.ir-num` (a boxed mono number, `--signal` filled), `.ir-index` (number + label + short line, the eyebrow on every section), `.ir-figure`, `.ir-link`, `.ir-dot--blink`.
- **Buttons**: `.ir-btn` with `--signal` (the one red button per screen), `--line` (black outline), `--ghost`, sizes `--sm` / `--lg`, and `--block`.
- **Hero**: `.ir-hero`, `.ir-hero__grid` (copy left, drawing right), `__copy`, `__line` (the short grey rule), `__actions`, `__status` (a blinking mono status line), `__art`; `.ir-specs` / `.ir-spec` for the four-figure strip under it.
- **Drawings**: `.ir-pic` wraps an SVG and its HTML callouts; `.ir-callout` (+ `--left`, `--up`) is a boxed mono label placed in percent, its edge on the point where the leader ends; `.ir-dimtag` labels a dimension line; `.ir-legend` replaces callout names on phones. Inside the SVG: `.ir-art` (+ `--fixed` with `--w`), `.ir-face--top/--front/--side`, `.ir-d` (detail line), `.ir-recess`, `.ir-hole`, `.ir-port`, `.ir-led` (lit, blinks) and `.ir-led-off`, `.ir-floor` (dashed footprint), `.ir-wire` (dotted connector), `.ir-node`, `.ir-packet` (a travelling dot), `.ir-guide`, `.ir-dim`, `.ir-leader`, `.ir-anchor`, `.ir-arrow`.
- **Cells**: `.ir-cells` (3 across, `--2`, `--4`), `.ir-cell` with `__top` (label + mono value), `__art`, `__title`, `__text`, `__foot`; `.is-on` adds a red top edge. `.ir-kv` is a spec list of mono pairs.
- **Interactive**: `.ir-night` with `.ir-clock`, `.ir-rail` and `.ir-range` (a slider with a square red thumb); `.ir-calc` (form + output + drawing); `.ir-seg` (segmented radios), `.ir-chip[aria-pressed]`, `.ir-switch`, `.ir-stepper`.
- **Data**: `.ir-table` in `.ir-table-wrap`, `.ir-state` (+ `--warn`), `.ir-tick` (+ `--no`).
- **Photo**: `.ir-photo` with `__frame` (4:3, `--wide` 16:9, `--tall` 4:5) and a mono `figcaption` holding the credit.
- **Pricing**: `.ir-plans`, `.ir-plan` (+ `--featured`, red top edge and ink border), `__art`, `__price`, `.ir-ticks`, `.ir-addon`, `.ir-total`.
- **Article**: `.ir-article`, `.ir-quote` (red left rule), `.ir-fig` with `__art` and caption, `.ir-byline`, `.ir-initials`, `.ir-aside`, `.ir-box`.
- **Forms**: `.ir-form`, `.ir-field`, `.ir-row2`, `.ir-input`, `.ir-select`, `.ir-textarea`, `.ir-hint`, `.ir-check`, `.ir-choices` / `.ir-choice` (big radio tiles with `__body`, `__name`), `.ir-inline-form`, `.ir-done` (the in-page confirmation).
- **Closing and footer**: `.ir-close` (copy + drawing in an ink-bordered box), `.ir-footer` with `__grid`, a giant `__mark` wordmark and `__base`.
- **Motion**: `.ir-reveal` fades up on scroll, `.ir-rise` (`--2`, `--3`) rises on load, `.ir-blink` blinks LEDs. Under `prefers-reduced-motion` packets hide, LEDs stay lit and nothing moves; call `svg.pauseAnimations()` too.

## Drawing isometric hardware

The drawings are the point of this style, so draw them carefully and never use clip-art or icon fonts.

1. **Project with true 30 degree isometric.** A point `(x, y, z)` in the object's own units goes to screen `X = (x - y) * cos 30`, `Y = (x + y) * 0.5 - z`. Use `x` for width, `y` for depth (towards the viewer) and `z` for height. Every box then has three visible faces: top, front (`y` = its depth) and side (`x` = its width).
2. **Fill faces by tone, not colour**: top `--ir-face-top`, front `--ir-face-front`, side `--ir-face-side`, all stroked with `--ir-draw` at 1px. Every shape inside `.ir-art` gets `vector-effect: non-scaling-stroke` from components.css, so every hairline stays 1px whatever the drawing's size.
3. **Draw face detail flat, then map it.** Put vents, bays and ports in a `<g>` whose transform lays a flat 2D drawing onto the face: top face `matrix(0.866 0.5 -0.866 0.5 ox oy)`, front face `matrix(0.866 0.5 0 1 ox oy)`, side face `matrix(0.866 -0.5 0 1 ox oy)`, where `(ox, oy)` is the projected corner where that face starts. Inside, draw in the face's own units: rows of slots (`.ir-d`) for vents, `.ir-recess` rectangles for bays, `.ir-port` for sockets, small circles for screws.
4. **Real detail, evenly spaced**: a rack has a patch panel, a switch with port pairs, servers with drive bays, blanking plates and a vented door; a desk unit has drive sleds with a light each; a shelf has cartridge slots. Keep detail lines lighter (`--ir-draw-soft`) than outlines.
5. **Lights**: lit LEDs are small `.ir-led` circles in `--ir-signal` with a staggered `--d` delay so they don't blink together; spare bays get `.ir-led-off`.
6. **Floor and wires**: each object stands on a dashed `.ir-floor` footprint a little larger than itself. Wires run on the floor plane in straight isometric segments (along x or y only) as dotted `.ir-wire` paths, with an `.ir-node` ring at each end. Give each wire an `id`, then add one or two `.ir-packet` circles that travel it with `<animateMotion><mpath href="#wire-id"/></animateMotion>` and negative `begin` values so they start spread out.
7. **Label like a technical drawing**: a leader line from a small `.ir-anchor` ring on the object to a boxed `.ir-callout` (number + name + one mono line), placed in percent of the drawing's box. End each leader with a short straight run into the middle of the box side (or straight up into the bottom of an `--up` box), so the line meets the box and never runs past it. One dimension line (`.ir-dim` with ticks and an `.ir-dimtag`) per scene is enough.
8. **Exploded views** lift parts straight up along z, with dotted `.ir-guide` lines from the base corners, and number the parts top to bottom.

Keep scenes small: three to five objects in a hero, one object per card. The grey line work and white faces should always outweigh the red.

## Pages in this kit

- `demo.html`, **Landing**: hero with the four-object scene and callouts, a spec strip, an interactive night timeline (slider and Tuesday/Sunday switch), three hardware cells, six feature cells with small drawings, a sizing calculator whose drawing fills its bays, a vault section with a greyscale photo and a switch, a filterable restore-drill table, an FAQ, a closing panel and the footer.
- `pricing.html`, **Pricing**: monthly or yearly switch, three plans each with its own drawing, an exploded view of the unit with a parts table, a comparison table, a bill builder with steppers and a running total, billing questions and a closing panel.
- `blog.html`, **Blog post**: title and byline, a wide greyscale photo, the article with a pull quote, a numbered list and a drawn figure, a sticky aside with contents and facts, a newsletter form and three read-next cells.
- `signup.html`, **Sign up**: four numbered fieldsets (practice, unit, install, contact) with radio tiles that carry drawings, a sticky summary whose drawing and price follow the form, an in-page confirmation, and a sign-in form with its own confirmation.

## Page recipe

1. Nav: logo with its small drawn mark, three or four links, a text sign-in and one red button.
2. Hero: eyebrow, two-line headline (second line can turn grey), one lead paragraph, the short grey line, a red button and a line button, then a mono status line with a blinking dot. The drawing takes the right 55%, bleeds past the container only into the free margin (never past the viewport) and carries three or four callouts. A spec strip of four figures follows.
3. Every section opens with `.ir-head`: an `.ir-index` eyebrow (`02` boxed + label + line) and an h2 on the left, a lead on the right.
4. Alternate drawn cells, one interactive section (a slider, a calculator or a switch), a table and an FAQ. Use a photo at most once or twice, greyscale, framed, with its credit in the caption.
5. Close with `.ir-close`: an h1 call to act, two buttons and a drawing, then the footer with the giant wordmark.

**Pricing recipe**: switch above three `.ir-plan` cells, each with a drawing of what that plan gets, the middle one `--featured`. Then what's inside, a comparison `.ir-table` with `.ir-tick` marks, add-ons with steppers feeding an `.ir-total`, and billing questions.

**Article recipe**: a two-column title block (title left, lead and byline right), a wide `.ir-photo`, then `.ir-article` beside a sticky `.ir-aside`. Break the text with one `.ir-quote`, one numbered list and one `.ir-fig` drawing. End with a newsletter box and three read-next `.ir-cell` links.

**Sign-up recipe**: numbered fieldsets with a hairline above each, `.ir-choices` tiles for any choice with a picture, a sticky summary card whose drawing changes with the choice, `reportValidity()` on submit, then `.ir-done` repeating what was entered.

## Don'ts

- Don't add a second colour, a gradient, a glow or a dark section. Red-orange is for lights, dots and the main button only.
- Don't use oblique, perspective or flat front-on drawings: every drawing is 30 degree isometric, built from boxes.
- Don't vary stroke widths or use filled black shapes in drawings, and don't draw people, hands or animals.
- Don't put text over a drawing or a photo; labels sit in boxed callouts with leader lines.
- Don't use pill buttons, rounded cards or drop shadows on cards.
- Don't fill the hero with a dashboard or a screenshot: the drawing is the picture.
- Don't use colour photos; keep `--ir-photo-filter` on every photo and credit it in its caption.
- Don't use em dashes in copy.
