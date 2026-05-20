import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import UserProfile from './UserProfile'
import TodoList from './TodoList'
import ProductsCart from './ProductsCart'

function App() {
  

  return (
    <>
     <UserProfile/>
     <TodoList/>
     <ProductsCart/>
    </>
  )
}

export default App
