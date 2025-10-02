import { useEffect, useState } from 'react'
import Loading from '@/components/shared/Loading'
import DoubleSidedImage from '@/components/shared/DoubleSidedImage'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import reducer, {
    getProduct,
    updateProduct,
    deleteProduct,
    useAppSelector,
    useAppDispatch,
} from './store'
import { injectReducer } from '@/store'
import { useLocation, useNavigate } from 'react-router-dom'

import ProductsForm, {
    FormModel,
    SetSubmitting,
    OnDeleteCallback,
} from '@/views/products/ProductsForm'
import isEmpty from 'lodash/isEmpty'
import { get, pick, toLower } from 'lodash'
import Tabs from '@/components/ui/Tabs'
import TabList from '@/components/ui/Tabs/TabList'
import TabNav from '@/components/ui/Tabs/TabNav'
import { HiOutlineCog, HiOutlineShoppingBag } from 'react-icons/hi'
import TabContent from '@/components/ui/Tabs/TabContent'
import SidesList from './sides/SideList'

injectReducer('productEdit', reducer)

const ProductEdit = () => {
    const dispatch = useAppDispatch()
    const location = useLocation()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('product')

    const productData = useAppSelector(
        (state) => state.productEdit.data.productData
    )
    const loading = useAppSelector(
        (state) => state.productEdit.data.loading
    )

    const fetchData = (data: { _id: string }) => {
        dispatch(getProduct(data))
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        try {
            const formData = get(values, 'formData', {})
            const current_category_id = get(values, 'current_category_id', '')
            setSubmitting(true)
            const success = await updateProduct(get(formData, '_id') || '', {...pick(formData, 'name', 'description', 'price', 'has_offer', 'sale_price', 'is_new', 'thumbnail', 'enabled', 'category_id'), current_category_id})
            setSubmitting(false)
            if (success) {
                popNotification('Actualizado')
            }
        } catch (error) {
            setSubmitting(false)
            toast.push(
                <Notification
                    title={'Error al crear tienda'}
                    type="danger"
                    duration={2500}
                >{get(error, 'response.data.error')}</Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }

    const handleDiscard = () => {
        navigate('/products')
    }

    const handleDelete = async (id: string, setDialogOpen: OnDeleteCallback) => {
        setDialogOpen(false)
        const success = await deleteProduct({ id })
        if (success) {
            popNotification('Eliminado')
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
        navigate('/products')
    }

    useEffect(() => {
        const path = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        )
        const requestParam = { _id: path }
        fetchData(requestParam)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname])

    return (
        <>
            <Loading loading={loading}>
                {!isEmpty(productData) && (
                    <>
                        <Tabs value={activeTab} onChange={(val) => setActiveTab(val)}>
                            <TabList>
                                <TabNav value="product" icon={<HiOutlineCog />}>
                                    Información
                                </TabNav>
                                <TabNav value="sides" icon={<HiOutlineShoppingBag />}>
                                    Acompañantes
                                </TabNav>
                            </TabList>
                            <div className="p-4">
                                <TabContent value="product">
                                    <ProductsForm
                                        type="edit"
                                        initialData={productData}
                                        onFormSubmit={handleFormSubmit}
                                        onDiscard={handleDiscard}
                                        onDelete={handleDelete}
                                    />
                                </TabContent>
                                <TabContent value="sides">
                                    <SidesList
                                        initialSides={productData.sides || []}
                                        onAfterSave={() => {
                                            fetchData({ _id: get(productData, '_id') || '' })
                                            setActiveTab('sides')
                                        }}
                                    />
                                </TabContent>
                            </div>
                        </Tabs>
                    </>
                )}
            </Loading>
            {!loading && isEmpty(productData) && (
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

export default ProductEdit
