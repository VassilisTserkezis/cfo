import React from 'react'

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Floating label text. */
  label?: string
  /** Error state — red border + red helper text. */
  error?: boolean
  /** Helper / error message shown beneath the field. */
  helperText?: string
}

/**
 * Outlined text input with a floating label, matching the CONNECT MUI form fields.
 * @startingPoint section="Forms" subtitle="Outlined text field with floating label" viewport="700x120"
 */
export function Input(props: InputProps): JSX.Element
