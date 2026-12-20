// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'
// import FaceExpression from './features/Expression/components/FaceExpression'
import{RouterProvider} from "react-router"
import {router} from "./app.routes"
import "./features/shared/styles/global.scss"
import { AuthProvider } from './features/auth/auth.context'

function App() {
  

  return (
    <AuthProvider>
  <RouterProvider router={router} /> 
    </AuthProvider>
  )
}

export default App
