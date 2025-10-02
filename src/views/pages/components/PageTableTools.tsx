import Button from '@/components/ui/Button'
import { HiPlusCircle } from 'react-icons/hi'
import PageTableSearch from './PageTableSearch'
import { Link } from 'react-router-dom'
import useAuth from '@/utils/hooks/useAuth'
import { PAGES } from '@/constants/pages.constant'

const PageTableTools = () => {
    const { user } = useAuth()
    const canCreate = user?.pages?.some(page => page.name === PAGES && (page.resources.all === 'all' || page.resources.create === true));
    return (
        <div className="flex flex-col lg:flex-row lg:items-center">
            <PageTableSearch />
            {canCreate && (
                <Link
                    className="block lg:inline-block md:mb-0 mb-4 ml-2"
                    to="/pages/page-new"
                >
                    <Button block variant="solid" size="sm" icon={<HiPlusCircle />}>
                        Agregar Pagina
                    </Button>
                </Link>
            )}
        </div>
    )
}

export default PageTableTools
