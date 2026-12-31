import type { ComponentPropsWithoutRef } from 'react'

type ContainerProps = ComponentPropsWithoutRef<'div'> & {
  width?: 'reading' | 'wide'
}

export function Container({ width = 'wide', className = '', ...props }: ContainerProps) {
  return <div className={`layout-container layout-container--${width} ${className}`.trim()} {...props} />
}
