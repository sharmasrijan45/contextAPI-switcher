

import './App.css'

import ThemeContext, { ThemeProvider } from './context/ThemeContext'
import ThemeBtn from './components/ThemeBtn'
import Card from './components/card'
import { useEffect , useState} from 'react'

function App() {
   const [ ThemeMode , setThemeMode] = useState("light")

   const LightTheme = ()=>{
    setThemeMode("light")
   }
 
    const DarkTheme = ()=>{
   setThemeMode("dark")
   }
   useEffect(()=>{

let changer = document.querySelector('html')
changer.classList.remove("light" , "dark")
changer.classList.add(ThemeMode)
   },[ThemeMode])

  return (
  <ThemeProvider value={ {ThemeMode,LightTheme,DarkTheme} }>
<div className="flex flex-wrap min-h-screen items-center">
                <div className="w-full">
                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        <ThemeBtn />
                    </div>

                    <div className="w-full max-w-sm mx-auto">
                       <Card />
                    </div>
                </div>
            </div>

    </ThemeProvider>
  )
}

export default App
