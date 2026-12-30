import classNames from 'classnames'
import { Link } from 'react-router-dom'
import { APP_NAME } from '@/constants/app.constant'
import type { CommonProps } from '@/@types/common'

interface LogoProps extends CommonProps {
    type?: 'full' | 'streamline'
    mode?: 'light' | 'dark'
    imgClass?: string
    logoWidth?: number | string
    logoHeight?: number | string
    /** Si se indica, el logo es un enlace a esta ruta */
    to?: string
}

const LOGO_SRC_PATH = '/img/logo/'

const Logo = (props: LogoProps) => {
    const {
        type = 'full',
        mode = 'light',
        className,
        imgClass,
        style,
        logoWidth = 'auto',
        logoHeight = 'auto',
        to,
    } = props

    const img = (
        <img
            className={imgClass}
            src={`${LOGO_SRC_PATH}sit-logo-${mode}-${type}.png`}
            alt={`${APP_NAME} logo`}
        />
    )

    return (
        <div
            className={classNames('logo', className)}
            style={{
                ...style,
                ...{ width: logoWidth, height: logoHeight },
            }}
        >
            {to ? <Link to={to}>{img}</Link> : img}
        </div>
    )
}

export default Logo
