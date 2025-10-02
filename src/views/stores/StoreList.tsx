import AdaptableCard from "@/components/shared/AdaptableCard"
import StoreTable from "./components/StoreTable"
import { injectReducer, useAppDispatch } from "@/store"
import reducer, { getProducts } from "./store"
import StoreTableTools from "./components/StoreTableTools"
import { useEffect } from "react"

injectReducer('storeList', reducer)

/** Example purpose only */
const StoreList = () => {
    const dispatch = useAppDispatch()
    useEffect(() => {
        fetchData()
    }, [])
    const fetchData = () => {
        dispatch(getProducts({}))
    }
    return (
        <AdaptableCard className="h-full" bodyClass="h-full">
            <div className="lg:flex items-center justify-between mb-4">
                <h3 className="mb-4 lg:mb-0">Tiendas</h3>
                <StoreTableTools />
            </div>
            <StoreTable />
        </AdaptableCard>
    )
}

export default StoreList
