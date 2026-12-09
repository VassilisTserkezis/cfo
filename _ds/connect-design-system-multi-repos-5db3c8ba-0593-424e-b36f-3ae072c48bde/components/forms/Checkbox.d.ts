import React from 'react'

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Text label shown next to the box. */
  label?: React.ReactNode
}

/** Checkbox — greyMedium border unchecked, primary blue fill when checked. */
export function Checkbox(props: CheckboxProps): JSX.Element
