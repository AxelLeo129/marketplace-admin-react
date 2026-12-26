export type AppConfig = {
    apiPrefix: string
    apiUrl: string
    authenticatedEntryPath: string
    unAuthenticatedEntryPath: string
    resetPasswordEntryPath: string
    tourPath: string
    locale: string
}

const appConfig: AppConfig = {
    apiPrefix: import.meta.env.VITE_API_URL,
    // Prefijo de las rutas de la API. En el servidor nginx recibe /api y lo quita;
    // en local (Flask directo) se deja VITE_API_PATH vacío en .env.local
    apiUrl: `${import.meta.env.VITE_API_URL}${import.meta.env.VITE_API_PATH ?? '/api'}`,
    authenticatedEntryPath: '/home',
    unAuthenticatedEntryPath: '/sign-in',
    resetPasswordEntryPath: '/reset-password',
    tourPath: '/',
    locale: 'en',
}

export default appConfig
