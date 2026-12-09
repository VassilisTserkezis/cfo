import React from 'react'

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /** Label shown above the field. */
  label?: string
  /** Error state. */
  error?: boolean
  /** Helper / error message. */
  helperText?: string
  /** <option> elements. */
  children?: React.ReactNode
}

/** Outlined dropdown select matching CONNECT form fields. */
export function Select(props: SelectProps): JSX.Element
