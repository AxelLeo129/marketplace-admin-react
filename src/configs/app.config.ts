export type AppConfig = {
    yoiKoreanPrefix: string
    yoiKoreanAPI: string
    authenticatedEntryPath: string
    unAuthenticatedEntryPath: string
    resetPasswordEntryPath: string
    tourPath: string
    locale: string
}

const appConfig: AppConfig = {
    yoiKoreanPrefix: import.meta.env.VITE_API_URL,
    yoiKoreanAPI: `${import.meta.env.VITE_API_URL}/api`,
    authenticatedEntryPath: '/home',
    unAuthenticatedEntryPath: '/sign-in',
    resetPasswordEntryPath: '/reset-password',
    tourPath: '/',
    locale: 'en',
}

export default appConfig
