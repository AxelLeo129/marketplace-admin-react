import { PropsWithChildren, useEffect } from 'react'
import { useAppSelector } from '@/store'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'

type AuthorityGuardProps = PropsWithChildren<{
    requiredPage: string
    requiredPermission?: string
}>

const AuthorityGuard = ({ requiredPage, requiredPermission = 'read', children }: AuthorityGuardProps) => {
    const userPages = useAppSelector((state) => state.auth.user.pages) || []

    const page = userPages.find((p) => p.name.toLowerCase() === requiredPage.toLowerCase())

    useEffect(() => {
        if (!page) {
            toast.push(
                <Notification
                    title={'Acceso Denegado'}
                    type="danger"
                    duration={4000}
                >
                    No tienes acceso al recurso: <strong>{requiredPage}</strong>. Comunicate con tu administrador.
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        } else if (page.resources.all !== 'all' && !page.resources[requiredPermission]) {
            toast.push(
                <Notification
                    title={'Acceso Denegado'}
                    type="danger"
                    duration={4000}
                >
                    No tienes acceso de <strong>{requiredPermission}</strong> al recurso: <strong>{requiredPage}</strong>. Comunicate con tu administrador.
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }, [page, requiredPermission, requiredPage])

    if (!page) return null

    const { resources } = page

    if (resources.all === 'all' || resources[requiredPermission]) {
        return <>{children}</>
    }

    return null
}

export default AuthorityGuard
