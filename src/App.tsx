import React, { useContext } from 'react'
import { ThemeContext } from './context/ThemeContext'
import LogicPractice from './components/LogicPractice'

function App() {
  const {theme, toggleTheme} = useContext(ThemeContext)
  return (
    <div className={theme}>
      <button onClick={toggleTheme}>{theme}</button>
      <LogicPractice/>
    </div>
  )
}

export default App