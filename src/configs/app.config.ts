export type AppConfig = {
    yoiKoreanPrefix: string
    yoiKoreanAPI: string
    authenticatedEntryPath: string
    unAuthenticatedEntryPath: string
    resetPasswordEntryPath: string
    tourPath: string
    locale: string
    enableMock: boolean,
}

const appConfig: AppConfig = {
    yoiKoreanPrefix: import.meta.env.VITE_API_URL,
    yoiKoreanAPI: `${import.meta.env.VITE_API_URL}/api`,
    authenticatedEntryPath: '/home',
    unAuthenticatedEntryPath: '/sign-in',
    resetPasswordEntryPath: '/reset-password',
    tourPath: '/',
    locale: 'en',
    enableMock: false,
}

export default appConfig
