import { useMemo, useEffect } from 'react'
import { HiOutlineSearch } from 'react-icons/hi'
import { getOrdersRatings, setFilterData, useAppDispatch, useAppSelector } from '../store'
import useAuth from '@/utils/hooks/useAuth'
import Select from '@/components/ui/Select'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

type Store = {
    _id: string
    name: string
}

const OrderRatingsTools = () => {
    const { user } = useAuth()
    const userStores = user?.stores || []
    const dispatch = useAppDispatch()

    const filterData = useAppSelector(
        (state) => state.orderRatingsList.data.filterData
    )
    const storeList = useAppSelector(
        (state) => state.orderRatingsList.data.storeList
    )

    const userStoresList = useMemo(() => {
        if (storeList) {
            return (storeList || []).filter((store: Store) => userStores.includes(store._id));
        }
        return [];
    }, [storeList, userStores]);

    useEffect(() => {
        if (userStoresList.length === 1 && !filterData.store_id) {
            dispatch(setFilterData({ ...filterData, store_id: userStoresList[0]._id }));
        }
    }, [userStoresList, dispatch, filterData]);

    const handleFilterChange = (name: string, value: any) => {
        dispatch(setFilterData({ ...filterData, [name]: value }))
    }

    const handleSearch = () => {
        dispatch(getOrdersRatings({ pageIndex: 1, pageSize: 10, sort: {}, query: '', filterData }))
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
                <label className="block text-sm font-medium mb-1">Tienda</label>
                <Select
                    value={userStoresList.find(store => store._id === filterData.store_id)}
                    onChange={(option: any) => handleFilterChange('store_id', option?._id || '')}
                    options={userStoresList}
                    getOptionLabel={(option: any) => option.name}
                    getOptionValue={(option: any) => option._id}
                    placeholder="Seleccionar tienda"
                    isDisabled={userStores.length === 1}
                />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Rating Desde</label>
                <Input
                    type="number"
                    value={filterData.rating_min}
                    onChange={(e) => handleFilterChange('rating_min', e.target.value)}
                    placeholder="Ej: 1"
                    min="1"
                    max="5"
                />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Rating Hasta</label>
                <Input
                    type="number"
                    value={filterData.rating_max}
                    onChange={(e) => handleFilterChange('rating_max', e.target.value)}
                    placeholder="Ej: 5"
                    min="1"
                    max="5"
                />
            </div>
            <div className="flex items-end">
                <Button
                    variant="solid"
                    onClick={handleSearch}
                    icon={<HiOutlineSearch />}
                    className="w-full"
                >
                    Buscar
                </Button>
            </div>
        </div>
    )
}

export default OrderRatingsTools
