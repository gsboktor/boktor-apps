# features/home-page

`HomePage`, and the `TopBar` and `CmdCTA` that the app shows on every route.

- `HomePage` reads `PersonalDetailsContext`. Without `PersonalDetailsProvider`, a hover on a highlighted word shows nothing.
- `detailCards.tsx` maps each `Detail` to its card. To add a card, add a value to `Detail` in `ui/providers`, a card here, and a
  highlighted word in `WorkSummary.tsx`.
- `HomePage` measures its height after the entrance animation. Below 1364 px, the detail card uses this height for its position.

## Known problems

- Nothing uses the exports `BottomBar` and `TopBarItem`. `TopBar` uses `StyledHoverButton` from `ui/components`.
- The first value of the entrance blur has a typing error: `blur(16px`, without the closing bracket.
