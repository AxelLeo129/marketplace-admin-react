import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '@/utils/hooks/useAuth'
import appConfig from '@/configs/app.config'
import { REDIRECT_URL_KEY } from '@/constants/app.constant'

const ProtectedRoute = () => {
    const { authenticated } = useAuth()
    const location = useLocation()
    const navigate = useNavigate()

    const [shouldRedirect, setShouldRedirect] = useState(false)

    useEffect(() => {
        if (!authenticated) {
            setShouldRedirect(true)
        }
    }, [authenticated])

    if (shouldRedirect) {
        return <Navigate replace to={`${appConfig.unAuthenticatedEntryPath}?${REDIRECT_URL_KEY}=${location.pathname}`} />
    }

    return <Outlet />
}

export default ProtectedRoute
