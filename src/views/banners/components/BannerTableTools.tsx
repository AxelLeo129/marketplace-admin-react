import Button from '@/components/ui/Button'
import { HiPlusCircle } from 'react-icons/hi'
import BannerTableSearch from './BannerTableSearch'
import { Link } from 'react-router-dom'
import useAuth from '@/utils/hooks/useAuth'
import { BANNERS } from '@/constants/pages.constant'

const BannerTableTools = () => {
    const { user } = useAuth()
    const canCreate = user?.pages?.some(page => page.name === BANNERS && (page.resources.all === 'all' || page.resources.create === true));
    return (
        <div className="flex flex-col lg:flex-row lg:items-center">
            <BannerTableSearch />
            {canCreate && (
                <Link
                    className="block lg:inline-block md:mb-0 mb-4 ml-2"
                    to="/banners/banner-new"
                >
                    <Button block variant="solid" size="sm" icon={<HiPlusCircle />}>
                        Agregar Banner
                    </Button>
                </Link>
            )}
        </div>
    )
}

export default BannerTableTools
