import { RouterProvider   } from "react-router"
// import AppRoutes from "./app.routes.jsx"   
import './features/shared/style.scss' 
import { AuthProvider } from "./features/auth/auth.context.jsx"
import {router} from './app.routes'
import { PostContextProvider } from "./features/post/post.context.jsx"



function App() {
  

  return (
    <AuthProvider>
      <PostContextProvider>
      <RouterProvider router={router}/>
      </PostContextProvider>
    </AuthProvider>
    )
  }

export default App
