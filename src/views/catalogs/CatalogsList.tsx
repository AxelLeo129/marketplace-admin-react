import AdaptableCard from "@/components/shared/AdaptableCard"
import CatalogTable from "./components/CatalogTable"
import { injectReducer } from "@/store"
import reducer from "./store"
import CatalogTableTools from "./components/CatalogTableTools"

injectReducer('catalogList', reducer)

/** Example purpose only */
const CatalogList = ({ onAddCatalog,  onEditCatalog, setViewMode }: any) => {
    return (
        <AdaptableCard className="h-full" bodyClass="h-full">
            <div className="lg:flex items-center justify-between mb-4">
                <CatalogTableTools onAddCatalog={onAddCatalog} />
            </div>
            <CatalogTable onEdit={onEditCatalog} setViewMode={setViewMode} />
        </AdaptableCard>
    )
}

export default CatalogList