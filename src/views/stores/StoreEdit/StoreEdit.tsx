import { useEffect, useState } from 'react'
import Loading from '@/components/shared/Loading'
import DoubleSidedImage from '@/components/shared/DoubleSidedImage'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import reducer, {
    getStore,
    updateStore,
    deleteStore,
    useAppSelector,
    useAppDispatch,
    getCatalogsByStore,
} from './store'
import { injectReducer } from '@/store'
import { useLocation, useNavigate } from 'react-router-dom'

import StoresForm, {
    FormModel,
    SetSubmitting,
    OnDeleteCallback,
} from '@/views/stores/StoresForm'
import isEmpty from 'lodash/isEmpty'
import { get, pick, toLower } from 'lodash'
import Tabs from '@/components/ui/Tabs'
import TabList from '@/components/ui/Tabs/TabList'
import TabNav from '@/components/ui/Tabs/TabNav'
import { HiOutlineCog, HiOutlineShoppingBag, HiOutlineViewGrid } from 'react-icons/hi'
import TabContent from '@/components/ui/Tabs/TabContent'
import CatalogList from '@/views/catalogs/CatalogsList'
import CatalogNew from '@/views/catalogs/CatalogsNew'
import CatalogEdit from '@/views/catalogs/CatalogsEdit'

injectReducer('storeEdit', reducer)

const StoreEdit = () => {
    const dispatch = useAppDispatch()
    const location = useLocation()
    const navigate = useNavigate()
    const [viewModeCatalogs, setViewModeCatalogs] = useState<'list' | 'create' | 'edit'>('list')
    const [selectedCatalog, setSelectedCatalog] = useState(null)
    const [selectedCategory, setSelectedCategory] = useState(null)

    const storeData = useAppSelector(
        (state) => state.storeEdit.data.storeData
    )
    const loading = useAppSelector(
        (state) => state.storeEdit.data.loading
    )

    const fetchData = (data: { _id: string }) => {
        dispatch(getStore(data))
        dispatch(getCatalogsByStore({ store_id: data._id, pageIndex: 1, pageSize: 10 }))
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        setSubmitting(true)
        const success = await updateStore(get(values, '_id') || '', pick(values, 'name', 'address', 'latitude', 'longitude', 'image_url', 'rating', 'delivery_time_minutes', 'average_price_per_person', 'enabled'))
        setSubmitting(false)
        if (success) {
            popNotification('Actualizado')
        }
    }

    const handleDiscard = () => {
        navigate('/stores')
    }

    const handleDelete = async (setDialogOpen: OnDeleteCallback) => {
        setDialogOpen(false)
        const success = await deleteStore({ id: storeData._id })
        if (success) {
            popNotification('Eliminada')
        }
    }

    const popNotification = (keyword: string) => {
        toast.push(
            <Notification
                title={`${keyword} con éxito`}
                type="success"
                duration={2500}
            >
                Tienda {toLower(keyword)} con éxito
            </Notification>,
            {
                placement: 'top-center',
            }
        )
        navigate('/stores')
    }

    useEffect(() => {
        const path = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        )
        const requestParam = { _id: path }
        fetchData(requestParam)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname])

    const handleEditCatalog = (catalog: any) => {
        setSelectedCatalog(catalog)
        setViewModeCatalogs('edit')
    }

    const handleEditCategory = (category: any) => {
        setSelectedCatalog(category)
    }

    const reloadCatalogs = () => {
        setViewModeCatalogs('list')
        const storeId = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        );
        dispatch(getCatalogsByStore({ store_id: storeId, pageIndex: 1, pageSize: 10 }));
    };

    return (
        <>
            <Loading loading={loading}>
                {!isEmpty(storeData) && (
                    <>
                        <Tabs defaultValue="store">
                            <TabList>
                                <TabNav value="store" icon={<HiOutlineCog />}>
                                    Información
                                </TabNav>
                                <TabNav value="catalogs" icon={<HiOutlineShoppingBag />}>
                                    Catálogos
                                </TabNav>
                            </TabList>
                            <div className="p-4">
                                <TabContent value="store">
                                    <StoresForm
                                        type="edit"
                                        initialData={storeData}
                                        onFormSubmit={handleFormSubmit}
                                        onDiscard={handleDiscard}
                                        onDelete={handleDelete}
                                    />
                                </TabContent>
                                <TabContent value="catalogs">
                                    {viewModeCatalogs === 'list' ? (
                                        <CatalogList
                                            onAddCatalog={() => {
                                                setSelectedCatalog(null)
                                                setViewModeCatalogs('create')
                                            }}
                                            onEditCatalog={handleEditCatalog}
                                            setViewMode={setViewModeCatalogs}
                                        />
                                    ) : (viewModeCatalogs === 'create' ? (
                                        <CatalogNew
                                            onSuccess={() => { setViewModeCatalogs('list'); reloadCatalogs(); }}
                                            onDiscard={() => { setViewModeCatalogs('list'); }}
                                        />
                                    ) : (
                                        <CatalogEdit
                                            onSuccess={() => { setViewModeCatalogs('list'); reloadCatalogs(); }}
                                            onDiscard={() => { setViewModeCatalogs('list'); }}
                                        />
                                    ))}
                                </TabContent>
                            </div>
                        </Tabs>
                    </>
                )}
            </Loading>
            {!loading && isEmpty(storeData) && (
                <div className="h-full flex flex-col items-center justify-center">
                    <DoubleSidedImage
                        src="/img/others/img-2.png"
                        darkModeSrc="/img/others/img-2-dark.png"
                        alt="No se encontró ningúna tienda!"
                    />
                    <h3 className="mt-8">No se encontró ningúna tienda!</h3>
                </div>
            )}
        </>
    )
}

export default StoreEdit
