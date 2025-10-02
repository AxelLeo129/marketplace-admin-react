import ApiService from './ApiService'
import type {
    SignInCredential,
    SignUpCredential,
    ForgotPassword,
    ResetPassword,
    SignUpResponse,
    SignInResponseYoiKorean,
} from '@/@types/auth'

export async function apiSignIn(data: SignInCredential) {
    return ApiService.fetchData<SignInResponseYoiKorean>({
        url: '/auth/login',
        method: 'post',
        data,
    })
}

export async function apiSignUp(data: SignUpCredential) {
    return ApiService.fetchData<SignUpResponse>({
        url: '/sign-up',
        method: 'post',
        data,
    })
}

export async function apiSignOut() {
    return ApiService.fetchData({
        url: '/sign-out',
        method: 'post',
    })
}

export async function apiForgotPassword(data: ForgotPassword) {
    return ApiService.fetchData({
        url: '/auth/recovery-password',
        method: 'post',
        data,
    })
}

export async function apiResetPassword(data: ResetPassword, jwt: string) {
    return ApiService.fetchData({
        url: '/auth/reset-password',
        method: 'post',
        data,
        headers: {
            'Authorization': 'Bearer ' + jwt
          }
    })
}
