---
name: motion-rules
description: Rules for interface animation - what to animate, durations, spring values, easing, order, interruption and reduced motion. Use when writing or reviewing any UI transition, hover or press state, menu, dialog, toast, list change, drag, loader or page change in React, Vue, CSS or Motion.
---

# Motion rules

Follow these while writing UI code. They are defaults: a reason beats a rule, a habit does not.

## 1. Decide whether it should move

Give motion one of these jobs, or leave it out:

- **Feedback:** the control felt the press.
- **Continuity:** this thing became that thing, or came from there.
- **Attention:** one change the person must not miss.

Do not animate what people do dozens of times an hour from the keyboard (command menus, list navigation, tab
switching by shortcut). Do not fade in every section on scroll. Never delay content that is ready.

## 2. Animate only cheap properties

- Use `transform` and `opacity`. `clip-path` is fine on small areas; `filter: blur()` only small and brief.
- Never animate `width`, `height`, `top`, `left` or `margin`. For layout changes measure before and after, then play
  the difference with a transform (FLIP).
- Name the properties: `transition: transform 160ms, opacity 160ms`, never `transition: all`.
- Stop loops when the element is off screen or the tab is hidden.

## 3. Durations

| What | Time |
|---|---|
| Press, toggle, hover | 100 to 160 ms |
| Tooltip, dropdown, small popover | 140 to 200 ms |
| Dialog, sheet, drawer | 220 to 350 ms |
| Large or full-page change | 300 to 500 ms |

Leaving is faster than arriving, about two thirds of the time. If it feels slow, it is.

## 4. Easing

- Arriving: ease-out, `cubic-bezier(0.22, 1, 0.36, 1)`.
- Moving from one place to another on screen: ease-in-out, `cubic-bezier(0.65, 0, 0.35, 1)`.
- `linear` only for things that really are constant: spinners, marquees, progress.
- Never ease-in for something the person is waiting for: it starts slowest exactly when they look.

## 5. Springs

Use a spring for anything a hand can move or interrupt. It keeps its speed when the target changes.

| Use | stiffness | damping | mass | Feel |
|---|---|---|---|---|
| Press feedback | 700 | 30 | 1 | instant, tiny overshoot |
| Most UI movement | 420 | 30 | 1 | decisive, small overshoot |
| Large surfaces, camera | 200 | 26 | 1 | no visible wobble |
| Playful, liquid | 260 | 12 | 1 | two or three wobbles |
| Reduced motion | 300 | 40 | 1 | no overshoot |

These go straight into Motion: `transition={{ type: 'spring', stiffness: 420, damping: 30, mass: 1 }}`.
Overshoot position and scale, never opacity or colour. A serious product (banking, health) uses the first three rows.

## 6. Where things come from

- A popover grows from its trigger: set `transform-origin` to that side. A dialog may come from the centre.
- Start scale at 0.95 or above, with opacity. Nothing in the real world appears from scale 0.
- Going forward and going back move in opposite directions.
- Press: scale to 0.97 on pointer down, not on click.

## 7. Several things at once

- One element leads. Others follow 20 to 50 ms apart, and the whole group finishes within 400 ms.
- Related things share one curve. Unrelated things stay still.

## 8. Interruption

- The person can reverse, close or drag at any frame. Start from where the element is now, with its speed.
- Use transitions or springs for this. CSS keyframes restart from zero.
- While dragging, follow the pointer one to one. On release, hand its speed to the spring; let a quick flick dismiss
  even when the distance is short. Past a limit, resist instead of stopping dead.

## 9. Reduced motion

`prefers-reduced-motion: reduce` means less movement, not a broken page:

```css
@media (prefers-reduced-motion: reduce) {
  .panel { transition: opacity 120ms linear; transform: none; }
}
```

- Replace travel, scale, parallax and spin with a short fade or an instant change.
- Every state must still be readable: the check still appears, the error still shows.
- In JavaScript read `matchMedia('(prefers-reduced-motion: reduce)')` and listen for changes.

## 10. Check before you finish

1. Click it fast five times. Does it ever jump or queue up?
2. Slow it to 10% in the browser's Animations panel. Does each part come from the right place?
3. Use only the keyboard. Is focus visible and never lost in a closing element?
4. Turn reduced motion on. Is anything missing?
5. Record with the CPU slowed four times. Any long frames?
