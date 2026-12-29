# data-access/store

Jotai atoms for the menu (`showMenuAtom`) and the toasts (`toastsAtom`, `pushToastsAtom`, `removeToastAtom`).

- The state is in memory only. A page reload clears it.
- The caller of `pushToastsAtom` supplies the `id` and the `timestamp`. The atom sorts the toasts by `timestamp`.
- The atoms do not remove a toast after a time. `ToastList` in `ui/components` calls `onDismiss` after 4 seconds.
