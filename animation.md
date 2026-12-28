# Animation Bible

The single source of truth for motion on this site. Every new animation follows this document. If something here is wrong or missing, change the document first, then the code.

Principles and token values are adapted from [transitions.dev](https://github.com/Jakubantalik/transitions.dev). We follow its patterns; we do not copy or redistribute its library.

## 1. Principles

1. **Motion explains something.** It shows what arrived, what is clickable, what changed or where you are. If it does none of these, leave it out.
2. **Morph, don't swap.** Move one element from state to state (the nav underline slides, the hamburger becomes a cross) instead of hiding one and showing another.
3. **Calm and quick.** Things settle softly. No bounce, no spin, no motion that makes the reader wait.
4. **One system.** Use the tokens below. No one-off durations or curves.
5. **Content first.** The page must be complete and readable with JavaScript off and with reduced motion on.

## 2. Where it lives

| File | Contains |
| --- | --- |
| `motion.css` | Tokens, transitions, hover, press and reduced-motion rules |
| `motion.js` | Scroll reveal, header state, nav underline, timeline fill |

Both are linked just before `</body>` on every page, so they override page styles. A new page needs:

```html
<link rel="stylesheet" href="motion.css">
<script src="motion.js"></script>
```

## 3. Tokens

### Duration

| Token | Value | Use |
| --- | --- | --- |
| `--duration-micro` | 80ms | Press down |
| `--duration-quick` | 150ms | Press release, closing |
| `--duration-fast` | 250ms | Colour changes, menu open |
| `--duration-medium` | 350ms | Icon nudges, header shadow |
| `--duration-slow` | 400ms | Card hover, nav underline |
| `--duration-very-slow` | 500ms | Image zoom, 3D tiles, slider step |
| `--duration-reveal` | 700ms | Scroll reveal only (ours, not from transitions.dev) |
| `--duration-stagger` | 80ms | Gap between items arriving together (transitions.dev uses 40ms for text lines; cards need more) |

### Easing

| Curve | Use |
| --- | --- |
| `--ease-smooth-out: cubic-bezier(0.22, 1, 0.36, 1)` | Everything that responds to the user or enters the screen |
| `linear` | Only continuous loops (the "Built with code" slider) |

The slider arrows use a cubic ease-out in JavaScript, because they move the loop's clock and not a CSS property.

### Distance, scale, blur, depth

| Token | Value | Use |
| --- | --- | --- |
| `--distance-micro` | 4px | Arrow nudge |
| `--distance-base` | 8px | Menu drop |
| `--distance-large` | 30px | Scroll reveal travel |
| `--lift` | -6px | Card hover |
| `--scale-medium` | 0.97 | Press |
| image zoom | 1.04 | Project image hover |
| `--blur-medium` | 3px | Scroll reveal |
| `--shadow-raised` | `0 18px 36px rgba(11,11,11,.1)` | Hovered card |

## 4. Patterns

### Scroll reveal
Fades up 30px while a 3px blur clears. Plays **once**. Siblings that appear together are staggered by 80ms, up to four steps (320ms).

- Add the selector to the `REVEAL` list in `motion.js`. Do not write a second observer.
- The hidden state is applied by JavaScript only, and removed when the animation ends.
- Reveal a whole component (the slider), not the pieces inside it.
- Case study pages use their existing `.reveal` class, with the same duration and curve.
- Never reveal the header or the hero. The hero has its own load animation.

### Section headings
Eyebrow, heading, then the underline, which draws from left to right.

### Cards (projects, writing, approach, case study cards)
Lift by `--lift` and gain `--shadow-raised` over `--duration-slow`. Project cards also zoom the image to 1.04, and the shadow sits on the image.

### Buttons
Scale to 0.97 in 80ms, release in 150ms. Use the `scale` property so it does not fight an existing `transform`.

### Links with arrows
Wrap the arrow in `<span class="link-arrow">`. It moves 4px on hover.

### Header and navigation
- A soft shadow appears after 8px of scroll.
- One underline slides between nav links to show the current section. New sections go in the `map` object in `motion.js`.

### Timeline
A coral line fills in step with scrolling; each dot grows in with its entry. This is the only scroll-linked effect. Do not add parallax or scroll-jacking.

### Built with code slider
Loops at 45px per second, pauses on hover and keyboard focus, and steps one card per arrow press. Its code lives inside the section in `index.html`.

## 5. Page structure

Sections are separated by **background tone and space, never by divider lines**. Alternate `#ffffff` and `#f5f5f5`:

Hero (white) → Projects (white) → Built with code (grey) → Experience (white) → Writing (grey) → What makes me different (white) → Footer (grey)

Theme colours stay: ink `#0b0b0b`, accent `#ff6b6b`, grey `#f5f5f5`.

## 6. Accessibility

- Every animation needs a `prefers-reduced-motion: reduce` rule. State changes (colour, shadow) may stay; movement must stop.
- Put hover effects inside `@media (hover: hover) and (pointer: fine)` so they do not stick on touch screens.
- Never hide information behind hover only.
- Anything that moves on its own must pause on hover and focus.

## 7. Performance

- Animate `transform`, `translate`, `scale`, `opacity` and, for reveals only, a small `filter: blur`. Do not animate `width`, `height`, `top`, `left` or `margin`.
- Name the properties. Never `transition: all`.
- Scroll handlers are passive and run at most once per frame.
- No animation libraries for anything CSS can do.

## 8. Checklist for a new animation

- [ ] It explains something (principle 1)
- [ ] Uses the tokens and the shared curve
- [ ] Reuses a pattern above, or adds one to this document
- [ ] Works with reduced motion, without JavaScript, on touch and by keyboard
- [ ] Checked on phone, tablet and desktop widths

## 9. Older motion not yet on these tokens

These predate this document. Move them onto the tokens when you next touch them, and do not copy their timings.

- Home page preloader, hero entrance and page-change curtain (from the original template)
- Hamburger to cross (`mobile-nav.css`, 250ms `ease`)
- Case study title underline, back link and stat hover (inline styles)
