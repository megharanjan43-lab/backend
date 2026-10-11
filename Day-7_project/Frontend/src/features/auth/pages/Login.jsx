import React ,{useState} from 'react'
import { Link, useNavigate } from 'react-router'
import '../styles/form.scss'
import axios from 'axios'
import { useAuth } from '../hooks/useAuth'
// import { useNavigate } from 'react-router'



const Login=()=>{

    const {user,loading,handleLogin} = useAuth()

    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")

    
    const navigate = useNavigate() 

    // if(loading){
    //     return (
    //         <h1>Loading...</h1>
    //     )
    // }

     const  handleSubmit= async (e)=> {
        e.preventDefault()
        // axios.post("http://localhost:3000/api/auth/login",{
        //     username,
        //     password,
        // },{
        //     withCredentials:true
        // }).then(res=>{
        //     console.log(res.data)
        // })
         await handleLogin(username,password)
        //  console.log("user loggedIn")
        // .then(res=>{
        //     console.log(res)
            navigate('/')
        // })
    }
    if(loading){
        return (
            <main>
                <h1>Loading...</h1>
            </main>
            
        )
    }


    return(
        <main>
            <div className='form-container'>
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <input 
                 onInput={(e)=>{setusername(e.target.value)}}
                 type='text' 
                 name='username'
                 placeholder='Enter your name'/>
                <input 
                 onInput={(e)=>{setpassword(e.target.value)}}
                 type ='password' 
                 name='password' 
                 placeholder='Enter password'/>
                <button type = 'submit'>Login</button>
            </form>
            <p>Don't have an account?  <Link className="toggleAuthForm" to = "/register">Register</Link> </p>
            </div>
        </main>
    )
}
export default Login