# Flex navbar

Build a classic horizontal navigation bar with **Flexbox**. The HTML is finished; only `styles.css` needs work.

## Visual spec

| Part | Requirement |
|---|---|
| Navbar | Full width, height `64px`, background `#111827`, horizontal padding `24px` |
| Layout | One row, everything **vertically centred** |
| Logo | Far left, white, bold, `20px`, no underline |
| Links | Placed right after the logo with a `32px` gap, spaced `8px` apart, no bullets |
| Each link | Colour `#d1d5db`, `8px 12px` padding, `6px` radius, no underline |
| Link hover | Background `#1f2937`, text white |
| Active link (`.active`) | Background `#2563eb`, text white |
| "Sign up" button | Pushed to the **far right**, background `#22c55e`, text `#052e16`, `8px 16px` padding, `6px` radius, bold |
| Below `480px` wide | Hide the "Sign up" button and shrink link padding to `8px` |

## Acceptance checklist

- [ ] Logo, links and button are on one row
- [ ] All items are vertically centred in the 64px bar
- [ ] The button sits at the far right when you resize the window
- [ ] No bullets, no underlines, no default list margins
- [ ] Hover and active styles work
- [ ] At 480px or narrower the button disappears
