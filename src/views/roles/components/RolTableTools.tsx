import Button from '@/components/ui/Button'
import { HiPlusCircle } from 'react-icons/hi'
import RolTableSearch from './RolTableSearch'
import { Link } from 'react-router-dom'
import { ROLES } from '@/constants/pages.constant'
import useAuth from '@/utils/hooks/useAuth'

const RolTableTools = () => {
    const { user } = useAuth()
    const canCreate = user?.pages?.some(page => page.name === ROLES && (page.resources.all === 'all' || page.resources.create === true));
    return (
        <div className="flex flex-col lg:flex-row lg:items-center">
            <RolTableSearch />
            {canCreate && (
                <Link
                    className="block lg:inline-block md:mb-0 mb-4 ml-2"
                    to="/roles/rol-new"
                >
                    {/* <Button block variant="solid" size="sm" icon={<HiPlusCircle />}>
                    Agregar Rol
                </Button> */}
                </Link>
            )}
        </div>
    )
}

export default RolTableTools
