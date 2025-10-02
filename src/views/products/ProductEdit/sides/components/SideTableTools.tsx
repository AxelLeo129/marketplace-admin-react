import Button from '@/components/ui/Button'
import { HiPlusCircle } from 'react-icons/hi'
//import ProductTableSearch from './ProductTableSearch'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '@/constants/pages.constant'
import useAuth from '@/utils/hooks/useAuth'

const SideTableTools = ({ setSideViewMode }: any) => {
    const { user } = useAuth()
    const canCreate = user?.pages?.some(page => page.name === PRODUCTS && (page.resources.all === 'all' || page.resources.create === true));
    return (
        <div className="flex flex-col lg:flex-row lg:items-center">
            {/* <ProductTableSearch /> */}
            {canCreate && (
                <Button className="block lg:inline-block md:mb-0 mb-4 ml-2" block variant="solid" size="sm" icon={<HiPlusCircle />} onClick={() => setSideViewMode('create')}>
                    Agregar Acompañante
                </Button>
            )}
        </div>
    )
}

export default SideTableTools
