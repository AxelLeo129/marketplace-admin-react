import AdaptableCard from "@/components/shared/AdaptableCard"
import ProductTable from "./components/ProductTable"
import { injectReducer, useAppDispatch } from "@/store"
import reducer, { getCategories } from "./store"
import ProductTableTools from "./components/ProductTableTools"
import { useEffect } from "react"

injectReducer('productList', reducer)

/** Example purpose only */
const ProductList = () => {
    const dispatch = useAppDispatch()
    useEffect(() => {
        fetchData()
    }, [])
    const fetchData = () => {
        dispatch(getCategories())
    }
    return (
        <AdaptableCard className="h-full" bodyClass="h-full">
            <div className="lg:flex items-center justify-between mb-4">
                <h3 className="mb-4 lg:mb-0">Productos</h3>
                <ProductTableTools />
            </div>
            <ProductTable />
        </AdaptableCard>
    )
}

export default ProductList
