import OrderBoardSearch from './OrderBoardSearch'

const OrderBoardTools = ({storesOfUser}: any) => {
    return (
        <div className="flex flex-col lg:flex-row lg:items-center">
            <OrderBoardSearch storesOfUser={storesOfUser} />
        </div>
    )
}

export default OrderBoardTools
