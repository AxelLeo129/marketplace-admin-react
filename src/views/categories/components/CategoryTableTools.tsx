import Button from '@/components/ui/Button'
import { HiPlusCircle } from 'react-icons/hi'
import CategoryTableSearch from './CategoryTableSearch'
import { Link } from 'react-router-dom'
import useAuth from '@/utils/hooks/useAuth'
import { CATEGORIES } from '@/constants/pages.constant'

const CategoryTableTools = () => {
    const { user } = useAuth()
    const canCreate = user?.pages?.some(page => page.name === CATEGORIES && (page.resources.all === 'all' || page.resources.create === true));
    return (
        <div className="flex flex-col lg:flex-row lg:items-center">
            <CategoryTableSearch />
            {canCreate && (
                <Link
                    className="block lg:inline-block md:mb-0 mb-4 ml-2"
                    to="/categories/category-new"
                >
                    <Button block variant="solid" size="sm" icon={<HiPlusCircle />}>
                        Agregar Categoría
                    </Button>
                </Link>
            )}
        </div>
    )
}

export default CategoryTableTools
