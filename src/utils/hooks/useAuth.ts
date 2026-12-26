import { apiSignIn, apiSignUp } from '@/services/AuthService'
import {
    setUser,
    signInSuccess,
    signOutSuccess,
    useAppSelector,
    useAppDispatch,
    removeUser,
    /*unSubscribeToken,*/
    subscribeToken,
} from '@/store'
import appConfig from '@/configs/app.config'
import { REDIRECT_URL_KEY } from '@/constants/app.constant'
import { useNavigate } from 'react-router-dom'
import useQuery from './useQuery'
import type { SignInCredential, SignUpCredential } from '@/@types/auth'
import { apiGetUserMyProfile } from '@/services/UsersService'
import { useMemo } from 'react'
import { setupFirebaseNotifications } from '../firebaseConfig'

type Status = 'success' | 'failed'

function useAuth() {
    const dispatch = useAppDispatch()

    const navigate = useNavigate()

    const query = useQuery()

    const { token, signedIn } = useAppSelector((state) => state.auth.session)
    const { user } = useAppSelector((state) => state.auth)

    const authenticated = useMemo(() => !!token && signedIn, [token, signedIn])

    const signIn = async (
        values: SignInCredential
    ): Promise<
        | {
            status: Status
            message: string
        }
        | undefined
    > => {
        try {
            const resp = await apiSignIn(values);
            if (resp.data) {
                const { access_token } = resp.data
                // Contraseña temporal: el login devuelve un token que solo sirve para cambiarla,
                // así que se revisa en la respuesta del login antes de pedir el perfil
                if (resp.data.user?.needs_password_reset) {
                    navigate(appConfig.resetPasswordEntryPath, { state: { token: access_token } })
                    return
                }
                const user: any = (await apiGetUserMyProfile({ access_token })).data;
                dispatch(signInSuccess(access_token))
                if (user) {
                    const { _id } = user.result || {};
                    dispatch(
                        setUser(
                            user || {
                                avatar: '',
                                userName: 'Anonymous',
                                authority: ['USER'],
                                email: '',
                            }
                        )
                    )
                    const token: any = await setupFirebaseNotifications();
                    if (token) {
                        dispatch(subscribeToken({ token, user_id: _id }));
                    }
                }
                const redirectUrl = query.get(REDIRECT_URL_KEY)
                navigate(
                    redirectUrl ? redirectUrl : appConfig.authenticatedEntryPath
                )
                return {
                    status: 'success',
                    message: '',
                }
            }
            // eslint-disable-next-line  @typescript-eslint/no-explicit-any
        } catch (errors: any) {
            return {
                status: 'failed',
                message: errors?.response?.data?.message || errors.toString(),
            }
        }
    }

    const signUp = async (values: SignUpCredential) => {
        try {
            const resp = await apiSignUp(values)
            if (resp.data) {
                const { token } = resp.data
                dispatch(signInSuccess(token))
                if (resp.data.user) {
                    dispatch(
                        setUser(
                            resp.data.user || {
                                avatar: '',
                                userName: 'Anonymous',
                                authority: ['USER'],
                                email: '',
                            }
                        )
                    )
                }
                const redirectUrl = query.get(REDIRECT_URL_KEY)
                navigate(
                    redirectUrl ? redirectUrl : appConfig.authenticatedEntryPath
                )
                return {
                    status: 'success',
                    message: '',
                }
            }
            // eslint-disable-next-line  @typescript-eslint/no-explicit-any
        } catch (errors: any) {
            return {
                status: 'failed',
                message: errors?.response?.data?.message || errors.toString(),
            }
        }
    }

    const handleSignOut = () => {
        dispatch(signOutSuccess())
        //dispatch(unSubscribeToken({ tokens: user.tokens_notifications || [] }))
        dispatch(removeUser())
        navigate(appConfig.unAuthenticatedEntryPath)
    }

    const signOut = async () => {
        //await apiSignOut()
        handleSignOut()
    }

    return {
        authenticated,
        user,
        signIn,
        signUp,
        signOut,
    }
}

export default useAuth
