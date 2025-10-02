import AdaptableCard from "@/components/shared/AdaptableCard"
import RolTable from "./components/RolTable"
import { injectReducer, useAppDispatch } from "@/store"
import reducer, { getAllPages } from "./store"
import RolTableTools from "./components/RolTableTools"
import { useEffect } from "react"

injectReducer('rolList', reducer)

/** Example purpose only */
const RolList = () => {
    const dispatch = useAppDispatch()
        useEffect(() => {
            fetchData()
        }, [])
        const fetchData = () => {
            dispatch(getAllPages())
        }
    return (
        <AdaptableCard className="h-full" bodyClass="h-full">
            <div className="lg:flex items-center justify-between mb-4">
                <h3 className="mb-4 lg:mb-0">Roles</h3>
                <RolTableTools />
            </div>
            <RolTable />
        </AdaptableCard>
    )
}

export default RolList
