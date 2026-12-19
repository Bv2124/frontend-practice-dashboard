# Center a div (5 ways)

**Centering** means placing a child in the middle of its parent on both axes. CSS has several ways because layout modes (flex, grid, positioning) each solve it differently.

## Analogy
Centering a picture on a wall: **flex/grid** = ask the wall to do it for you; **absolute** = measure from the corner and subtract half the picture.

## Key points
- **Flex**: `justify-content` is the main axis, `align-items` the cross axis.
- **Grid**: `place-items: center` is a shortcut for `align-items` + `justify-items`.
- **Absolute + transform**: `top/left: 50%` moves the *top-left corner* to the middle, `translate(-50%, -50%)` pulls it back by half its own size. Works with unknown child size.
- **Absolute + inset + margin auto**: needs a **fixed width and height** on the child.
- **Flex + `margin: auto`**: auto margins absorb all free space on both axes inside a flex container.
- The parent needs a **height**, otherwise there is nothing to center in vertically.

## What to say in the interview
"My default is `display: grid; place-items: center` because it is one line. Flexbox is equally fine. I use absolute positioning with transform only for overlays and badges, where the element is taken out of the normal flow."

## Common mistakes
- Forgetting `position: relative` on the parent (the child centers on the page instead).
- Using `margin: 0 auto` and expecting vertical centering (it only does horizontal).
- Parent with `height: auto`.

## Common follow-up questions
- How do you center in the viewport with a fixed modal?
- Difference between `align-items` and `align-content`?
