import React from 'react'
import ThemeContext from './ThemeContext'
import { useState } from 'react'

const ThemeContextProvider = ({ children }) => {
    const [theme, setTheme] = useState("light")
    return (
        <ThemeContext.Provider value={{theme, setTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeContextProvider;