import AdaptableCard from "@/components/shared/AdaptableCard"
import { injectReducer } from "@/store"
import reducer, { getStores, useAppDispatch } from "./store"
import OrderRatingsTable from "./components/OrderRatingsTable"
import OrderRatingsTools from "./components/OrderRatingsTools"
import { useEffect } from "react"

injectReducer('orderRatingsList', reducer)

const OrderRatings = () => {
    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(getStores())
    }, [dispatch])

    return (
        <AdaptableCard className="h-full" bodyClass="h-full">
            <div className="lg:flex items-center justify-between mb-4">
                <h3 className="mb-4 lg:mb-0">Ratings</h3>
                <OrderRatingsTools />
            </div>
            <OrderRatingsTable />
        </AdaptableCard >
    )
}

export default OrderRatings
