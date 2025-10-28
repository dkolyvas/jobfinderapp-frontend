import { useFormContext } from "react-hook-form";
import {useEffect, useState} from "react"
import { apipaths, get } from "../../util/http";

export default function LevelSelect({label,standalone, small, selectedCategory, selectedSubcategory, sort,setError,gradeValue, name, ...props}){
    let register
    const methods= useFormContext()
    if(methods &&  methods.register) register= methods.register
    const divFormat = "mb-3 inline-block";
    const inputFormat = `bg-stone-200 ${small?'w-36 text-xs h-7':'w-48'} px-2 rounded-md  border border-stone-900 focus:outline-violet-900`;
    const [levels, setLevels]= useState([])
    const [loading, setLoading] = useState(false)

    useEffect(()=>{
        async function fetchLevels() {

        let queryParam = ""
        setLoading(true)
        if(selectedSubcategory &&selectedSubcategory !=-1) queryParam = "?subcategory=" + selectedSubcategory;
        else if(selectedCategory && selectedCategory != -1) queryParam = "?category=" + selectedCategory
        else queryParam = "?sort=" + sort
        const apiUrl = apipaths.getSkillLevels + queryParam
        try{
            const data = await get(apiUrl)
            setLevels(data)
            //resetField(`${sorts[sort]}.${index}.skillLevelId`)
            setLoading(false)
            setError(undefined)
        }catch(err){
            setError(err.message)
            
        }

        
    }
    fetchLevels()
}, [selectedCategory, selectedSubcategory])

const selectOptions = (<>
    <option value="-1">No selection</option>
    {
        levels.map((level, index)=>(
            <option key={index} value={!gradeValue?level.id:level.grade}>{level.name}</option>
        ))
    }
    </>
)
    
   if(!standalone){
    return(
        
        <div className={divFormat}>
            <label htmlFor={name} className={`mx-1 w-12 text-sm}`}>{label}</label>
            {!loading ? (<select id={name} {...register(name)} {...props} className={inputFormat} >
                {selectOptions}
            </select>):(<span>Loading...</span>)}
        </div>)
   } else{
    return(
        
        <div className={divFormat}>
            <label htmlFor={name} className={`mx-1 w-12}`}>{label}</label>
            {!loading ? (<select id={name} name={name} {...props} className={inputFormat} >
                {selectOptions}
            </select>):(<span>Loading...</span>)}
        </div>)
   }
    
}