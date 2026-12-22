import { forwardRef } from 'react'
import classNames from 'classnames'
import type { HTMLAttributes } from 'react'
import type { TypeAttributes } from '../@types/common'

/**
 * Contenedor con scroll nativo del navegador.
 * Reemplaza a react-custom-scrollbars-2 (sin mantenimiento e incompatible con React 19).
 */
export interface ScrollbarProps extends HTMLAttributes<HTMLDivElement> {
    /** Dirección del contenido (ltr o rtl) */
    direction?: TypeAttributes.Direction
    /** Oculta la barra hasta que el cursor pasa por encima */
    autoHide?: boolean
}

export type ScrollbarRef = HTMLDivElement

const ScrollBar = forwardRef<ScrollbarRef, ScrollbarProps>((props, ref) => {
    const { direction = 'ltr', autoHide = false, className, ...rest } = props

    return (
        <div
            ref={ref}
            dir={direction}
            className={classNames(
                'scrollbar h-full w-full overflow-auto',
                autoHide && 'scrollbar-auto-hide',
                className
            )}
            {...rest}
        />
    )
})

ScrollBar.displayName = 'ScrollBar'

export default ScrollBar
