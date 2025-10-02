import { useMemo } from 'react'
import {
    setFilterData,
    useAppSelector,
    useAppDispatch,
} from '../store'
import Select from '@/components/ui/Select'

interface OrderBoardSearchProps {
    storesOfUser: string[]
}

const OrderBoardSearch = ({ storesOfUser }: OrderBoardSearchProps) => {
    const dispatch = useAppDispatch()
    const { storeList, filterData } = useAppSelector((state) => state.orderList.data)

    const options = useMemo(() => {
        const storesArray = storeList
            .filter((store) => storesOfUser.includes(store._id))
            .map((store) => ({
                label: store.name,
                value: store._id,
            }))
        return storesArray
    }, [storeList, storesOfUser])

    const handleSelectChange = (selected: { label: string; value: string } | null) => {
        const storeId = selected?.value || '';
        dispatch(setFilterData({ ...filterData, store_id: storeId }));
        if (storeId) {
            localStorage.setItem('selected_store_id', storeId);
        } else {
            localStorage.removeItem('selected_store_id');
        }
    }

    const selectedOption = useMemo(() => {
        return options.find(option => option.value === filterData.store_id)
    }, [options, filterData.store_id])
    return (
        <Select
            className="max-w-md md:w-52 md:mb-0 mb-4"
            placeholder="Seleccionar tienda"
            options={options}
            value={selectedOption || null}
            onChange={handleSelectChange}
            isDisabled={options.length === 1 && storeList.length > 0}
            isClearable={options.length > 1}
        />
    )
}

export default OrderBoardSearch
