import React from 'react'

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode
}

/** Radio button — pair with a shared `name`. Blue when selected. */
export function Radio(props: RadioProps): JSX.Element
