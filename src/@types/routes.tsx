import type { JSX } from 'react'
import { LayoutType } from './theme'
import type { LazyExoticComponent, ReactNode } from 'react'

export interface Meta {
    pageContainerType?: 'default' | 'gutterless' | 'contained'
    header?: string | ReactNode
    headerContainer?: boolean
    extraHeader?: LazyExoticComponent<() => JSX.Element>
    footer?: boolean
    layout?: LayoutType
    permissions?: string[]
    pageName?: string
    requiredPermission?: string
    /** Cualquier usuario con sesión puede entrar (no se busca la página en su rol) */
    allUsers?: boolean
}

export type Route = {
    key: string
    path: string
    component: LazyExoticComponent<<T extends Meta>(props: T) => JSX.Element>
    authority: string[]
    meta?: Meta
}

export type Routes = Route[]
