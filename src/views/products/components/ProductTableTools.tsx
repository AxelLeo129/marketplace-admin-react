import Button from '@/components/ui/Button'
import { HiPlusCircle } from 'react-icons/hi'
import ProductTableSearch from './ProductTableSearch'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '@/constants/pages.constant'
import useAuth from '@/utils/hooks/useAuth'

const ProductTableTools = () => {
    const { user } = useAuth()
    const canCreate = user?.pages?.some(page => page.name === PRODUCTS && (page.resources.all === 'all' || page.resources.create === true));
    return (
        <div className="flex flex-col lg:flex-row lg:items-center">
            <ProductTableSearch />
            {canCreate && (
                <Link
                    className="block lg:inline-block md:mb-0 mb-4 ml-2"
                    to="/products/product-new"
                >
                    <Button block variant="solid" size="sm" icon={<HiPlusCircle />}>
                        Agregar Productos
                    </Button>
                </Link>
            )}
        </div>
    )
}

export default ProductTableTools
