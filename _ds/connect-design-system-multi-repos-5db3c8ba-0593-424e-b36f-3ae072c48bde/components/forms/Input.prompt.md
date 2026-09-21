Outlined text field with a floating notched label — the standard CONNECT input. Use for all single-line text entry.

```jsx
<Input label="Email address" type="email" />
<Input label="Password" type="password" error helperText="Password is required" />
```

Props: `label`, `error`, `helperText`, plus all native input attributes (`type`, `value`, `onChange`, `disabled`, `placeholder`…). Border is greyMedium, greyDark on focus, red on error.
