import { Link } from 'react-router-dom'
import Card from '@/components/ui/Card'
import navigationConfig from '@/configs/navigation.config'
import navigationIcon from '@/configs/navigation-icon.config'
import { protectedRoutes } from '@/configs/routes.config'
import { useAppSelector } from '@/store'

/**
 * Accesos rápidos a las secciones del menú que el rol del usuario puede leer.
 * Usa la misma regla que AuthorityGuard: la página debe estar en el rol con permiso "read".
 */
const QuickLinks = () => {
    const userPages = useAppSelector((state) => state.auth.user.pages) || []

    const canRead = (pageName: string) => {
        const page = userPages.find((p) => p.name.toLowerCase() === pageName.toLowerCase())
        return !!page && (page.resources.all === 'all' || !!page.resources.read)
    }

    const links = navigationConfig.filter((nav) => {
        const route = protectedRoutes.find((r) => r.path === nav.path)
        if (!route || route.meta?.allUsers) return false // /home no se enlaza a sí misma
        return canRead(route.meta?.pageName || route.key)
    })

    if (links.length === 0) return null

    return (
        <Card header="Accesos rápidos">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {links.map((nav) => (
                    <Link
                        key={nav.key}
                        to={nav.path}
                        className="flex flex-col items-center gap-2 p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-primary hover:text-primary text-center"
                    >
                        <span className="text-2xl">{navigationIcon[nav.icon]}</span>
                        <span className="text-sm font-semibold">{nav.title}</span>
                    </Link>
                ))}
            </div>
        </Card>
    )
}

export default QuickLinks
