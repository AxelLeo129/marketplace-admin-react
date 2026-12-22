export type SignInCredential = {
    email: string
    password: string
    app: string
}

export type SignInResponse = {
    token: string
    user: {
        userName: string
        authority: string[]
        avatar: string
        email: string
    }
}

export type SignInResponseYoiKorean = {
    access_token: string
    expires?: number
    user?: { needs_password_reset?: boolean }
}

export type SignUpResponse = SignInResponse

export type SignUpCredential = {
    userName: string
    email: string
    password: string
}

export type ForgotPassword = {
    email: string
}

export type ResetPassword = {
    password: string,
    repeat_password: string
}
