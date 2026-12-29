# shared/ui/fields

Form inputs with a forwarded ref: `BaseFormField` (text), `BaseNumericInput` (number) and `BaseTextArea` (long text).

- `BaseNumericInput` accepts `validationMessage` and `severity` but does not show them.
- The severity `warning` shows black text, not yellow: the style compares it with `warn`.
- The inputs have no label. Pass `aria-label` in `inputAttr` or `textareaAttr`.
