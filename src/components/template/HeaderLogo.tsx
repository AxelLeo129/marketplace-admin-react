import Logo from '@/components/template/Logo'
import { useAppSelector } from '@/store'
import appConfig from '@/configs/app.config'

const HeaderLogo = () => {
    const mode = useAppSelector((state) => state.theme.mode)

    return <Logo mode={mode} className="hidden md:block" to={appConfig.authenticatedEntryPath} />
}

export default HeaderLogo
