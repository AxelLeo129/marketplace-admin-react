import Button from '@/components/ui/Button'
import { HiPlusCircle } from 'react-icons/hi'
import StoreTableSearch from './StoreTableSearch'
import { Link } from 'react-router-dom'
import { STORES } from '@/constants/pages.constant'
import useAuth from '@/utils/hooks/useAuth'

const StoreTableTools = () => {
    const { user } = useAuth()
    const canCreate = user?.pages?.some(page => page.name === STORES && (page.resources.all === 'all' || page.resources.create === true));
    return (
        <div className="flex flex-col lg:flex-row lg:items-center">
            <StoreTableSearch />
            {canCreate && (
                <Link
                    className="block lg:inline-block md:mb-0 mb-4 ml-2"
                    to="/stores/store-new"
                >
                    <Button block variant="solid" size="sm" icon={<HiPlusCircle />}>
                        Agregar Tiendas
                    </Button>
                </Link>
            )}
        </div>
    )
}

export default StoreTableTools
