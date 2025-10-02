import { combineReducers } from '@reduxjs/toolkit'
import reducers, { SLICE_NAME, RolEditState } from './rolEditSlice'
import { useSelector } from 'react-redux'

import type { TypedUseSelectorHook } from 'react-redux'
import type { RootState } from '@/store'

const reducer = combineReducers({
    data: reducers,
})

export const useAppSelector: TypedUseSelectorHook<
    RootState & {
        [SLICE_NAME]: {
            data: RolEditState
        }
    }
> = useSelector

export * from './rolEditSlice'
export { useAppDispatch } from '@/store'
export default reducer
