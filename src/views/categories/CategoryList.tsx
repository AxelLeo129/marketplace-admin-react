import AdaptableCard from "@/components/shared/AdaptableCard"
import CategoryTable from "./components/CategoryTable"
import { injectReducer } from "@/store"
import reducer from "./store"
import CategoryTableTools from "./components/CategoryTableTools"

injectReducer('categoryList', reducer)

/** Example purpose only */
const CategoryList = () => {
    return (
        <AdaptableCard className="h-full" bodyClass="h-full">
            <div className="lg:flex items-center justify-between mb-4">
                <h3 className="mb-4 lg:mb-0">Categorías</h3>
                <CategoryTableTools />
            </div>
            <CategoryTable />
        </AdaptableCard>
    )
}

export default CategoryList
