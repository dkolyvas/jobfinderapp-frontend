import { createContext, useState } from "react";
export const searchContext = createContext({
        searchCriteria : {},
        setSearchCriteria : (setField, value)=>{},
        resetSearchCriteria : (resetField)=>{}
    })

export default function SearchContextProvider({children}){
    const [criteria, setCriteria] = useState({})

    function setSearchCriteria(setField, value){
        setCriteria(oldState =>{
            let newState = {...oldState}
            newState[setField] = value
            return newState
        })
    }

    function resetSearchCriteria(resetField){
        setCriteria(oldState =>{
            let newState = {...oldState}
            newState[resetField] = undefined
            return newState
        })
    }

    const ctxValue = {
        searchCriteria: criteria,
        setSearchCriteria,
        resetSearchCriteria
    }

    return (
        <searchContext.Provider value={ctxValue}>
            {children}
        </searchContext.Provider>
    )
    
}