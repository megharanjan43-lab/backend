import { useEffect, useState } from "react"
import { AuthContext } from "./auth.context-value"
import { getMe } from "./services/auth.api"

export const AuthProvider = ({children})=>{
    const [user,setUser] = useState(null)
    const[loading,setLoading] = useState(true)

    useEffect(() => {
        let isMounted = true

        async function restoreSession() {
            try {
                const data = await getMe()
                if (isMounted) setUser(data.user)
            } catch {
                if (isMounted) setUser(null)
            } finally {
                if (isMounted) setLoading(false)
            }
        }

        restoreSession()
        return () => {
            isMounted = false
        }
    }, [])

    return(
        <AuthContext.Provider value={{user,setUser,loading,setLoading}}>
            {children}
        </AuthContext.Provider>
    )
} 
