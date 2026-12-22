import type { JSX } from 'react'
import {
    HiOutlineColorSwatch,
    HiOutlineDesktopComputer,
    HiOutlineViewGridAdd,
    HiOutlineHome,
    HiOutlineUsers,
    HiOutlineTag,
    HiOutlineTemplate,
    HiOutlineIdentification,
    HiOutlineShoppingBag,
    HiOutlineShoppingCart,
    HiOutlineViewBoards,
    HiOutlineTruck,
    HiOutlineViewGrid,
    HiOutlineClipboardList,
    HiOutlineStar
} from 'react-icons/hi'

export type NavigationIcons = Record<string, JSX.Element>

const navigationIcon: NavigationIcons = {
    home: <HiOutlineHome />,
    users: <HiOutlineUsers />,
    roles: <HiOutlineIdentification />,
    pages: <HiOutlineTemplate />,
    coupons: <HiOutlineTag />,
    products: <HiOutlineShoppingBag />,
    stores: <HiOutlineShoppingCart />,
    categories: <HiOutlineViewGrid />,
    banners: <HiOutlineViewBoards />,
    orders: <HiOutlineTruck />,
    orderHistory: <HiOutlineClipboardList />,
    orderRatings: <HiOutlineStar />,
    singleMenu: <HiOutlineViewGridAdd />,
    collapseMenu: <HiOutlineTemplate />,
    groupSingleMenu: <HiOutlineDesktopComputer />,
    groupCollapseMenu: <HiOutlineColorSwatch />,
}

export default navigationIcon
