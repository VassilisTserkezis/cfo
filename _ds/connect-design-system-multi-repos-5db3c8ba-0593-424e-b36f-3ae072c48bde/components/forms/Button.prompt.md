Primary action control — use for any button or link-styled action in CONNECT. Default is the contained (primary blue) variant.

```jsx
<Button variant="contained" onClick={save}>Save changes</Button>
<Button variant="outlined">Cancel</Button>
<Button variant="text">Learn more</Button>
<Button variant="outlined" muted size="sm">Edit</Button>
```

Variants: `contained` (primary #006DCC fill, white text), `outlined` (blue border/text), `text` (link-like). Sizes: `sm` (32px), `md` (40px, default), `lg` (48px). `muted` greys an outlined button; `fullWidth` stretches; `startIcon`/`endIcon` slot icons; `as="a"` renders an anchor.
