import Button from '@/components/ui/Button'
import { HiPlusCircle } from 'react-icons/hi'
import CatalogTableSearch from './CatalogTableSearch'
import { Link } from 'react-router-dom'

const CatalogTableTools = ({ onAddCatalog }: any) => {
    return (
        <div className="flex justify-between items-center w-full">
            <CatalogTableSearch />
            <Button
                variant="solid"
                size="sm"
                icon={<HiPlusCircle />}
                onClick={onAddCatalog}
            >
                Agregar Catálogo
            </Button>
        </div>
    )
}

export default CatalogTableTools
