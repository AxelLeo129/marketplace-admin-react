import AdaptableCard from "@/components/shared/AdaptableCard"
import PageTable from "./components/PageTable"
import { injectReducer } from "@/store"
import reducer from "./store"
import PageTableTools from "./components/PageTableTools"

injectReducer('pageList', reducer)

export const apps = [
    {
        value: {
            _id: "67a1e8d44ad3d40257933636",
            name: "web"
        },
        label: "Web App"
    },
    {
        value: {
            _id: "67a1e8d44ad3d40257933637",
            name: "mobile"
        },
        label: "App"
    },
    {
        value: {
            _id: "67a1e8d44ad3d40257933637",
            name: "app"
        },
        label: "App"
    }
]

/** Example purpose only */
const PageList = () => {
    return (
        <AdaptableCard className="h-full" bodyClass="h-full">
            <div className="lg:flex items-center justify-between mb-4">
                <h3 className="mb-4 lg:mb-0">Páginas</h3>
                <PageTableTools />
            </div>
            <PageTable />
        </AdaptableCard>
    )
}

export default PageList
