
import React, { useContext } from "react"
export const ThemeContext = React.createContext(

    {
     ThemeMode : "light" , 
     ThemeLight : ()=> {} ,
     ThemeDark : ()=>{} 
    }
)
export const ThemeProvider =  ThemeContext.Provider

export default function  useTheme(){
    return useContext(ThemeContext)
}

 
