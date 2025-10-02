import Button from '@/components/ui/Button'
import { HiPlusCircle } from 'react-icons/hi'
import CouponTableSearch from './CouponTableSearch'
import { Link } from 'react-router-dom'
import { COUPONS } from '@/constants/pages.constant'
import useAuth from '@/utils/hooks/useAuth'

const CouponTableTools = () => {
    const { user } = useAuth()
    const canCreate = user?.pages?.some(page => page.name === COUPONS && (page.resources.all === 'all' || page.resources.create === true));
    return (
        <div className="flex flex-col lg:flex-row lg:items-center">
            <CouponTableSearch />
            {canCreate && (
                <Link
                    className="block lg:inline-block md:mb-0 mb-4 ml-2"
                    to="/coupons/coupon-new"
                >
                    <Button block variant="solid" size="sm" icon={<HiPlusCircle />}>
                        Agregar Cupón
                    </Button>
                </Link>
            )}
        </div>
    )
}

export default CouponTableTools
