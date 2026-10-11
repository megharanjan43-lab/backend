// import {BrowserRouter,Routes,Route} from 'react-router'
// import Login from './features/auth/pages/Login'
// import Register from './features/auth/pages/Register'


// function AppRoutes(){
//     return(
//         <BrowserRouter>
//         <Routes>
//             <Route path='/' element={<h1>Welcome to my app</h1>}/>
//             <Route path='/login' element={<Login/>}/>
//             <Route path = '/register' element = {<Register/>}/>
//         </Routes>
//         </BrowserRouter>
//     )
// }
// export default AppRoutes

import { createBrowserRouter } from "react-router";
import Login from './features/auth/pages/Login'
import Register from './features/auth/pages/Register'
import Feed from "./features/post/pages/feed"
import CreatePost from "./features/post/pages/CreatePost";

export const router = createBrowserRouter([
    {
        path:"/login",
        element:<Login/>
    },
    {
        path:'/register',
        element:<Register/>
    },
    {
        path:"/",
        element:<Feed/> 
    },
    {
        path:"/create-post",
        element:<CreatePost/>
    }
])