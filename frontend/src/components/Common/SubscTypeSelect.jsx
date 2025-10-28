import { useEffect, useState } from "react";
import { apipaths, get } from "../../util/http";

export default function SubscTypeSelect({label, name, setError,...props}){

        const divFormat = "mb-3 inline-block";
        const inputFormat = `bg-stone-200 w-48 px-2 rounded-md border border-stone-900 focus:outline-violet-900`;
        const [loading, setLoading] = useState(false)
        const [types, setTypes] = useState([])

        useEffect(()=>{
            async function fetchTypes(){
                try{
                    setLoading(true)
                    const data = await get(apipaths.parameters.subscType)
                    setTypes(data)
                }catch(err){
                    setError(err.message)
                }
                setLoading(false)
            }
            fetchTypes()
        },[])

        return (
            <div className={divFormat}>
                <label htmlFor={name} className={`mx-1 w-12`}>{label}</label>
                {loading ?
                    (<span>Loading...</span>):
                    (
                        <select id={name} name={name} className={inputFormat}>
                            {types.map((type, index) =>(
                                <option key={`t${index}`} value={type.id}>{type.name}, {type.durationDays} days, {type.allowance} posts, {type.price}EUR </option>
                            ))}
                        </select>
                    )}
            </div>
        )
}