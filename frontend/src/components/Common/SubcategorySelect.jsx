import { useFormContext } from "react-hook-form";
import { apipaths, get } from "../../util/http";
import {useEffect, useState} from "react"

export default function SubcategorySelect({label,standalone, selectedCategory, small, name, setError, ...props}){
    let register
    const methods= useFormContext()
    if(methods &&  methods.register) register= methods.register
    const [loading, setLoading] = useState(false)
    const divFormat = "mb-3 inline-block";
    const inputFormat = `bg-stone-200 ${small?'w-36 text-xs h-7':'w-48'} px-2 rounded-md border border-stone-900 focus:outline-violet-900`;
    const [subCategories, setSubCategories]= useState([])
   

    useEffect(()=>{
        async function fetchsubCats(){
        if(selectedCategory===(undefined | null | "-1")) {
            setSubCategories([]);
            return
        }

        setLoading(true)
        const apiAddress = apipaths.getSkillSubcategories + selectedCategory
        try{
            const data = await get(apiAddress)
            setSubCategories(data)
           // resetField(`${sorts[sort]}.${index}.skillSubCategoryId`)
            setLoading(false)
            setError(undefined)
        }  
            catch(err){
                setError(err.message)
                
         }   
        
    } fetchsubCats()
}, [selectedCategory])

const selectOptions = (
    <>
    <option value="-1">No selection</option>
    {
        subCategories.map((subc, index)=>(
            <option key={index} value={subc.id}>{subc.name}</option>
        ))
    }
    </>
)

    
   if(!standalone){

        return(
            
            <div className={divFormat}>
                <label htmlFor={name} className={`mx-1 w-12 text-sm`}>{label}</label>
                {!loading ? (<select id={name} {...register(name)} {...props} className={inputFormat} >
                    {selectOptions}
                </select>):(<span>Loading...</span>)}
            </div>
        )
    }else{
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