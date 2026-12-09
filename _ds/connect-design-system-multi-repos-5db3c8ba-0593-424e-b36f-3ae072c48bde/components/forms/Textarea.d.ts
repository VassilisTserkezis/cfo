import React from 'react'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: boolean
  helperText?: string
}

/** Outlined multiline text field. */
export function Textarea(props: TextareaProps): JSX.Element
