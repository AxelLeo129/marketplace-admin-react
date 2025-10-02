import Button from '@/components/ui/Button'
import { HiPlusCircle } from 'react-icons/hi'
import UserTableSearch from './UserTableSearch'
import { Link } from 'react-router-dom'
import { USERS } from '@/constants/pages.constant'
import useAuth from '@/utils/hooks/useAuth'

const UserTableTools = () => {
    const { user } = useAuth()
    const canCreate = user?.pages?.some(page => page.name === USERS && (page.resources.all === 'all' || page.resources.create === true));
    return (
        <div className="flex flex-col lg:flex-row lg:items-center">
            <UserTableSearch />
            {canCreate && (
                <Link
                    className="block lg:inline-block md:mb-0 mb-4 ml-2"
                    to="/users/user-new"
                >
                    <Button block variant="solid" size="sm" icon={<HiPlusCircle />}>
                        Agregar Usuario
                    </Button>
                </Link>
            )}
        </div>
    )
}

export default UserTableTools
