import { useFormContext } from "react-hook-form";
import {useState, useEffect } from "react";
import { apipaths, get } from "../../util/http";

export default function RegionSelect({label, name, small, setError, ...props}){
    let register
    const methods= useFormContext()
    if(methods &&  methods.register) register= methods.register
    const divFormat = "mb-3 inline-block";
    const inputFormat = `bg-stone-200 ${small?'w-36 text-xs h-7':'w-48'} px-2 rounded-md border border-stone-900 focus:outline-violet-900`;
    const [loading, setLoading] = useState(false)
    const [regions, setRegions] = useState([]) 

    useEffect(()=>{
        async function getRegions(){
            try{
                setLoading(true)
                const apidata = await get(apipaths.parameters.region)
                setRegions(apidata)
                setLoading(false)
            }catch(err){
                setError(err.message)
            }
        }
        getRegions()
    },[])

    const selectOptions = (
        <>
            <option key="r-1" value="-1">No selection</option>
            {regions.map((region, index)=>(
                <option key={`r${index}`} value={region.id}>{region.name}</option>
            ))}
        </>
    )

    const selectControl = register?
    (
        <select id={name} {...register(name)} {...props} className={inputFormat}>
            {selectOptions}
        </select>
    ):
    (
        <select id={name} name={name} className={inputFormat} {...props}>
            {selectOptions}
        </select>
    )

    return(
        <div className={divFormat}>
            <label htmlFor={name} className={`mx-1 w-12`}>{label}</label>
            {loading ? (<span>Loading...</span>): selectControl}
        </div>
    )
}
