import AdaptableCard from "@/components/shared/AdaptableCard"
import UserTable from "./components/UserTable"
import { injectReducer } from "@/store"
import { getStores, useAppDispatch } from "./store"
import reducer from "./store"
import UserTableTools from "./components/UserTableTools"
import { useEffect } from "react"

injectReducer('userList', reducer)

/** Example purpose only */
const UserList = () => {
    const dispatch = useAppDispatch()
    useEffect(() => {
        fetchData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    const fetchData = () => {
        dispatch(getStores())
    }
    return (
        <AdaptableCard className="h-full" bodyClass="h-full">
            <div className="lg:flex items-center justify-between mb-4">
                <h3 className="mb-4 lg:mb-0">Usuarios</h3>
                <UserTableTools />
            </div>
            <UserTable />
        </AdaptableCard>
    )
}

export default UserList
