import { createContext } from "react";
import { useState } from "react";

export const authContext = createContext({
    userDetails :[],
    setUser:()=>{},
    unsetUser : ()=>{}
})

export default function AuthContextProvider({children}){
    const [userDetails, setUserDetails] = useState(undefined)

    function setUser(userDetails){
        setUserDetails(userDetails)
    }
    function unsetUser(){
        setUserDetails(undefined)
    }

    const ctxValue = {
        userDetails,
        setUser,
        unsetUser
    }

    return (<authContext.Provider value={ctxValue}>
        {children}
    </authContext.Provider>)
}