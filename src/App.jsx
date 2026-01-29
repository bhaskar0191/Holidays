import React from 'react'
import './App.css'
import Logo from './components/Logo.jsx'
import SideBar from './components/SideBar.jsx'
import Header from './components/Header.jsx'
import Package from './components/Packages.jsx'

function App() {
  return (
    <div>
      <Logo />
      <div className="flex">
        <SideBar />
        <div className="flex flex-col w-full h-screen">
          <Header />
          <Package />
        </div>
      </div>
    </div>
  )
}

export default App