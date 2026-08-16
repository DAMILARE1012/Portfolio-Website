import { configureStore } from '@reduxjs/toolkit'
import uiReducer from '../features/ui/uiSlice'
import { portfolioApi } from '../features/portfolio/portfolioApi'
import { contactApi } from '../features/contact/contactApi'

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    [portfolioApi.reducerPath]: portfolioApi.reducer,
    [contactApi.reducerPath]: contactApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(portfolioApi.middleware, contactApi.middleware),
})
