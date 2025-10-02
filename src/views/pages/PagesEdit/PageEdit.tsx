import { useEffect } from 'react'
import Loading from '@/components/shared/Loading'
import DoubleSidedImage from '@/components/shared/DoubleSidedImage'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import reducer, {
    getPage,
    updatePage,
    deletePage,
    useAppSelector,
    useAppDispatch,
} from './store'
import { injectReducer } from '@/store'
import { useLocation, useNavigate } from 'react-router-dom'

import PageForm, {
    FormModel,
    SetSubmitting,
    OnDeleteCallback,
} from '@/views/pages/PagesForm'
import isEmpty from 'lodash/isEmpty'
import { get, omit, pick, toLower } from 'lodash'

injectReducer('pageEdit', reducer)

const PageEdit = () => {
    const dispatch = useAppDispatch()

    const location = useLocation()
    const navigate = useNavigate()

    const pageData = useAppSelector(
        (state) => state.pageEdit.data.pageData
    )
    const loading = useAppSelector(
        (state) => state.pageEdit.data.loading
    )

    const fetchData = (data: { _id: string }) => {
        dispatch(getPage(data))
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        setSubmitting(true)
        const success = await updatePage(get(values, '_id') || '', pick(values, 'name', 'pattern', 'app') )
        setSubmitting(false)
        if (success) {
            popNotification('Actualizado')
        }
    }

    const handleDiscard = () => {
        navigate('/pages')
    }

    const handleDelete = async (setDialogOpen: OnDeleteCallback) => {
        setDialogOpen(false)
        const success = await deletePage({ id: pageData._id })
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
                Usuario {toLower(keyword)} con éxito 
            </Notification>,
            {
                placement: 'top-center',
            }
        )
        navigate('/pages')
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
                {!isEmpty(pageData) && (
                    <>
                        <PageForm
                            type="edit"
                            initialData={pageData}
                            onFormSubmit={handleFormSubmit}
                            onDiscard={handleDiscard}
                            onDelete={handleDelete}
                        />
                    </>
                )}
            </Loading>
            {!loading && isEmpty(pageData) && (
                <div className="h-full flex flex-col items-center justify-center">
                    <DoubleSidedImage
                        src="/img/others/img-2.png"
                        darkModeSrc="/img/others/img-2-dark.png"
                        alt="No se encontró ningúna página!"
                    />
                    <h3 className="mt-8">No se encontró ningúna página!</h3>
                </div>
            )}
        </>
    )
}

export default PageEdit
