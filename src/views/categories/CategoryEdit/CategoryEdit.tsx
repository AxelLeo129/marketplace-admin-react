import { useEffect } from 'react'
import Loading from '@/components/shared/Loading'
import DoubleSidedImage from '@/components/shared/DoubleSidedImage'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import reducer, {
    getCategory,
    updateCategory,
    deleteCategory,
    useAppSelector as useAppSelectorEdit,
    useAppDispatch,
} from './store'
import { injectReducer } from '@/store'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAppSelector } from '../store'

import CategoryForm, {
    FormModel,
    SetSubmitting,
    OnDeleteCallback,
} from '@/views/categories/CategoriesForm'
import isEmpty from 'lodash/isEmpty'
import { get, pick, toLower } from 'lodash'

injectReducer('categoryEdit', reducer)

const CategoryEdit = () => {
    const getStoreId = () => {
        const storeId = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        )
        return storeId;
    }

    const dispatch = useAppDispatch()
    const location = useLocation()
    const navigate = useNavigate()
    const categoryData = useAppSelectorEdit(
        (state) => state.categoryEdit.data.categoryData
    )

    const selectedCategory = useAppSelector(
        (state) => state.categoryList.data.selectedCategory
    )

    const loading = useAppSelectorEdit(
        (state) => state.categoryEdit.data.loading
    )

    const fetchData = (data: { _id: string }) => {
        dispatch(getCategory(data))
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        const storeId = getStoreId()
        try {
            setSubmitting(true)
            const success = await updateCategory(get(values, '_id') || '', storeId, pick(values, 'order', 'name'))
            setSubmitting(false)
            if (success) {
                popNotification('Actualizada')
            }
        } catch (error) {
            setSubmitting(false)
            toast.push(
                <Notification
                    title={'Error al actualizar categoría'}
                    type="danger"
                    duration={2500}
                >{get(error, 'message')}</Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }

    const handleDiscard = () => {
        navigate('/categories')
    }

    const handleDelete = async (setDialogOpen: OnDeleteCallback) => {
        setDialogOpen(false)
        const storeId = getStoreId()
        const success = await deleteCategory({ id: categoryData._id, store_id: storeId })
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
                Categoría {toLower(keyword)} con éxito
            </Notification>,
            {
                placement: 'top-center',
            }
        )
        navigate('/categories')
    }

    useEffect(() => {
        const path = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        )
        const rquestParam = { _id: path }
        fetchData(rquestParam)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname])

    return (
        <>
            <Loading loading={loading}>
                {!isEmpty(categoryData) && (
                    <>
                        <CategoryForm
                            type="edit"
                            initialData={categoryData}
                            onFormSubmit={handleFormSubmit}
                            onDiscard={handleDiscard}
                            onDelete={handleDelete}
                        />
                    </>
                )}
            </Loading>
            {!loading && isEmpty(categoryData) && (
                <div className="h-full flex flex-col items-center justify-center">
                    <DoubleSidedImage
                        src="/img/others/img-2.png"
                        darkModeSrc="/img/others/img-2-dark.png"
                        alt="No se encontró ningúna categoría!"
                    />
                    <h3 className="mt-8">No se encontró ningúna categoría!</h3>
                </div>
            )}
        </>
    )
}

export default CategoryEdit
