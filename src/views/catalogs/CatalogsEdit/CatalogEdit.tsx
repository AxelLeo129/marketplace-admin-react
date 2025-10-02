import { useEffect, useState } from 'react'
import Loading from '@/components/shared/Loading'
import DoubleSidedImage from '@/components/shared/DoubleSidedImage'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import reducer, {
    getCatalog,
    updateCatalog,
    deleteCatalog,
    useAppSelector as useAppSelectorEdit,
    useAppDispatch,
} from './store'
import { injectReducer } from '@/store'
import { useLocation } from 'react-router-dom'

import CatalogForm, {
    FormModel,
    SetSubmitting,
    OnDeleteCallback,
} from '@/views/catalogs/CatalogsForm'
import isEmpty from 'lodash/isEmpty'
import { get, pick, toLower } from 'lodash'
import { useAppSelector } from '../store'
import Tabs from '@/components/ui/Tabs'
import TabList from '@/components/ui/Tabs/TabList'
import TabNav from '@/components/ui/Tabs/TabNav'
import { HiOutlineCog, HiOutlineViewGrid } from 'react-icons/hi'
import TabContent from '@/components/ui/Tabs/TabContent'
import ProductsList from './ProductsList'

injectReducer('catalogEdit', reducer)

const CatalogEdit = ({
    onSuccess,
    onDiscard,
}: {
    onSuccess: () => void
    onDiscard: () => void
}) => {
    const dispatch = useAppDispatch()
    const location = useLocation()
    
    const getStoreId = () => {
        const storeId = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        )
        return storeId;
    }
    const catalogData = useAppSelectorEdit(
        (state) => state.catalogEdit.data.catalogData
    )

    const selectedCatalog = useAppSelector(
        (state) => state.catalogList.data.selectedCatalog
    )

    const loading = useAppSelectorEdit(
        (state) => state.catalogEdit.data.loading
    )

    const fetchData = (data: { _id: string, store_id: string }) => {
        const storeId = getStoreId()
        dispatch(getCatalog({ ...data, store_id: storeId }))
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        const storeId = getStoreId()
        try {
            setSubmitting(true)
            const success = await updateCatalog(get(values, '_id') || '', storeId, pick(values, 'name', 'availability', 'products', 'enabled'))
            setSubmitting(false)
            if (success) {
                popNotification('Actualizado')
                onSuccess()
            }
        } catch (error) {
            setSubmitting(false)
            toast.push(
                <Notification
                    title={'Error al actualizar catálogo'}
                    type="danger"
                    duration={2500}
                >{get(error, 'message')}</Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }

    const handleDelete = async (setDialogOpen: OnDeleteCallback) => {
        setDialogOpen(false)
        const storeId = getStoreId()
        const success = await deleteCatalog({ id: catalogData._id, store_id: storeId })
        if (success) {
            popNotification('Eliminado')
            onSuccess()
        }
    }

    const popNotification = (keyword: string) => {
        toast.push(
            <Notification
                title={`${keyword} con éxito`}
                type="success"
                duration={2500}
            >
                Catálogo {toLower(keyword)} con éxito
            </Notification>,
            {
                placement: 'top-center',
            }
        )
    }

    useEffect(() => {
        const storeId = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        )
        const params = { _id: (selectedCatalog || ''), store_id: storeId }
        fetchData(params)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname])

    const [activeTab, setActiveTab] = useState('products');

    return (
        <>
            <Loading loading={loading}>
                {!isEmpty(catalogData) && (
                    <>
                        <Tabs variant='pill' value={activeTab} onChange={(val) => setActiveTab(val)}>
                            <TabList>
                                <TabNav value="catalog" icon={<HiOutlineCog />}>
                                    Información Catálogo
                                </TabNav>
                                <TabNav value="products" icon={<HiOutlineViewGrid />}>
                                    Productos
                                </TabNav>
                            </TabList>
                            <div className="p-4">
                                <TabContent value="catalog">
                                    <CatalogForm
                                        type="edit"
                                        initialData={catalogData}
                                        onFormSubmit={handleFormSubmit}
                                        onDiscard={onDiscard}
                                        onDelete={handleDelete}
                                    />
                                </TabContent>
                                <TabContent value="products">
                                    <ProductsList
                                        catalogId={catalogData._id || ''}
                                        storeId={getStoreId()}
                                        initialProducts={catalogData.products || []}
                                        onProductsChange={() => {
                                            fetchData({ _id: catalogData._id || '', store_id: getStoreId() })
                                        }}
                                    />
                                </TabContent>
                            </div>
                        </Tabs>
                    </>
                )}
            </Loading>
            {!loading && isEmpty(catalogData) && (
                <div className="h-full flex flex-col items-center justify-center">
                    <DoubleSidedImage
                        src="/img/others/img-2.png"
                        darkModeSrc="/img/others/img-2-dark.png"
                        alt="No se encontró ningún catálogo!"
                    />
                    <h3 className="mt-8">No se encontró ningún catálogo!</h3>
                </div>
            )}
        </>
    )
}

export default CatalogEdit
