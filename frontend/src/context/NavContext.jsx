import { createContext, useContext, useMemo,useState } from "react";

const NavContext = createContext()

export const NavProvider = ({children})=>{
    const path = window.location.pathname
    const [isAdmin, setIsAdmin] = useState(false)

  useMemo(()=>{
        if( path === '/admin/uploads' || path === '/admin/admin' ||
            path === '/adminreg' ||path === '/adminlogin'){
            setIsAdmin(true)
        }
    },[path, isAdmin])

    return (
        <NavContext.Provider value={{isAdmin, setIsAdmin}}>
            {children}
        </NavContext.Provider>
    )
}

export const useNav = ()=>{
     return useContext(NavContext)   
}