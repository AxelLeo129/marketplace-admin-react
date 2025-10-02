import AdaptableCard from "@/components/shared/AdaptableCard"
import BannerTable from "./components/BannerTable"
import { injectReducer, useAppDispatch } from "@/store"
import reducer, { getStores, useAppSelector } from "./store"
import BannerTableTools from "./components/BannerTableTools"
import { useEffect } from "react"

injectReducer('bannerList', reducer)

/** Example purpose only */
const BannerList = () => {
    const dispatch = useAppDispatch()
    useEffect(() => {
        fetchData()
    }, [])
    const fetchData = () => {
        dispatch(getStores())
    }
    return (
        <AdaptableCard className="h-full" bodyClass="h-full">
            <div className="lg:flex items-center justify-between mb-4">
                <h3 className="mb-4 lg:mb-0">Banners</h3>
                <BannerTableTools />
            </div>
            <BannerTable />
        </AdaptableCard>
    )
}

export default BannerList
