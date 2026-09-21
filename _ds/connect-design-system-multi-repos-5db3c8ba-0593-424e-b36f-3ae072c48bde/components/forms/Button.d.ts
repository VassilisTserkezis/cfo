import React from 'react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. contained = primary blue fill, outlined = bordered, text = link-like. */
  variant?: 'contained' | 'outlined' | 'text'
  /** Height/padding preset. */
  size?: 'sm' | 'md' | 'lg'
  /** Muted treatment (grey border/text) — only affects outlined. */
  muted?: boolean
  /** Stretch to container width. */
  fullWidth?: boolean
  /** Icon element rendered before the label. */
  startIcon?: React.ReactNode
  /** Icon element rendered after the label. */
  endIcon?: React.ReactNode
  /** Render as a different element (e.g. 'a' for link buttons). */
  as?: 'button' | 'a'
  children?: React.ReactNode
}

/**
 * Primary interactive control for the CONNECT UI.
 * @startingPoint section="Forms" subtitle="Contained, outlined & text buttons" viewport="700x160"
 */
export function Button(props: ButtonProps): JSX.Element
