import { useFormContext } from "react-hook-form";
import {useState, useEffect } from "react";
import { apipaths, get } from "../../util/http";

export default function CategorySelect({label, standalone, name, small,setError,sort, ...props}){
    let register
    const methods= useFormContext()
    if(methods &&  methods.register) register= methods.register
    const divFormat = "mb-3 inline-block";
    const inputFormat = `bg-stone-200 ${small?'w-36 text-xs h-7':'w-48'} px-2 rounded-md border border-stone-900 focus:outline-violet-900`;
    const [loading, setLoading] = useState(false)
    const [categories, setCategories]= useState([])

    useEffect(()=>{
        async function  fetchCategs(){
            if(sort ===undefined | null || sort == "-1") {
                setCategories([])
                return
            }
            setLoading(true)
        
        const apiAddress = apipaths.getSkillCategories + sort;
        try{
            const data = await get(apiAddress);
  
            setCategories(data)
            //resetField(`${sorts[sort]}.${index}.skillCategoryId`)
            setLoading(false)
            setError(undefined)
        }catch(err){
            setError(err.message)
        }
    }
    fetchCategs()
}, [sort])

    const selectOptions = (<><option key={-1} value="-1">No selection</option>
    {
        categories.map((category, index)=>(
            <option key={index} value={category.id}>{category.name}</option>
        ))
    }</>)


    
   if(!standalone){
     return(
        
        <div className={divFormat}>
            <label htmlFor={name} className={`mx-1 w-12 text-sm`}>{label}</label>
            {!loading ? (<select id={name} {...register(name)} {...props} className={inputFormat} >
                {selectOptions}
            </select>):(<span>Loading...</span>)}
        </div>
    )
}
else {
    return(
        <div className={divFormat}>
            <label htmlFor={name} className={`mx-1 w-12`}>{label}</label>
            {!loading ? (<select id={name} name={name} {...props} className={inputFormat} >
                {selectOptions}
            </select>):(<span>Loading...</span>)}
        </div>
    )
}
}