import React from 'react'

export interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  placeholder?: string
}

/** Search field with a leading magnifier; tinted fill on focus. */
export function SearchInput(props: SearchInputProps): JSX.Element
