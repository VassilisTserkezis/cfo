import React from 'react'

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode
}

/** Toggle switch — grey track, thumb turns primary blue when on. */
export function Switch(props: SwitchProps): JSX.Element
