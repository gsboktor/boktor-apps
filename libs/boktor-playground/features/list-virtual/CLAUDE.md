# boktor-playground/features/list-virtual

`VirtualList`: a virtualization exercise that shows 1600 items but renders only the rows that fit in the list.

- Each row must be 34 pixels high. The scroll calculation uses this fixed number.
- The row keys are random, so React creates each visible row again on every render.
- The items come from `assets/list_items.json`, not from props.
