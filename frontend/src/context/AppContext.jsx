import { createContext, useState } from 'react'

export const AppContext = createContext()

export const AppProvider = ({ children }) => {
    const [appState, setAppState] = useState({})

    const value = {
        appState,
        setAppState,
    }

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
