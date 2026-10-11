import React from 'react'
import { Link ,useNavigate} from 'react-router'
import axios from 'axios'
import {useState} from "react"
import {useAuth} from '../hooks/useAuth'

const Register=() =>{

    const [username, setusername] = useState(null)
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    
    const {loading,handleRegister} = useAuth()

    const navigate =useNavigate()

    // async function handleSubmit(e) {
    //     e.preventDefault()

        // axios.post("http://localhost:3000/api/auth/register",{
        //     username,
        //     email,
        //     password
        // },{
        //     withCredentials:true
        // })
        // .then(res=>{
        //     console.log(res.data) 
        // })

        



        const handleSubmit = async (e)=>{
            e.preventDefault()
             await handleRegister(username,email,password)
             navigate('/')
        
    }
    if(loading){
        return(<main><h1>Loading...</h1></main>)
    }

    return (
        <main>
            <div className='form-container'>
                <h1>Register</h1>
                <form onSubmit={handleSubmit}>
                    <input 
                    onInput={(e)=>{setusername(e.target.value )}}
                    type='text' 
                    name = 'username' 
                    placeholder='Enter your name'/>
                    <input
                    onInput={(e)=>{setemail(e.target.value )}}
                     type = 'email' 
                     name='email' 
                     placeholder='Enter your email'/>
                    <input 
                    onInput={(e)=>{setpassword(e.target.value )}}
                    type = 'password' 
                    name='password' 
                    placeholder='Enter your password'/>
                    <button>Register</button>
                </form>
                <p>Already have an account  <Link className="toggleAuthForm" to = "/login">Login</Link> </p>
            </div>
        </main>
    )
}
export default Register