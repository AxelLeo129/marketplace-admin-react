import AdaptableCard from "@/components/shared/AdaptableCard"
import CouponTable from "./components/CouponTable"
import { injectReducer } from "@/store"
import reducer from "./store"
import CouponTableTools from "./components/CouponTableTools"

injectReducer('couponList', reducer)

/** Example purpose only */
const CouponList = () => {
    return (
        <AdaptableCard className="h-full" bodyClass="h-full">
            <div className="lg:flex items-center justify-between mb-4">
                <h3 className="mb-4 lg:mb-0">Cupones</h3>
                <CouponTableTools />
            </div>
            <CouponTable />
        </AdaptableCard>
    )
}

export default CouponList
