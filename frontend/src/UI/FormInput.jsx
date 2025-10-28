import { forwardRef } from "react";
import { useFormContext } from "react-hook-form";

 const FormInput = (props)=>{

    const {name,label,inline,withUseForm,expanded,small, ...otherrops}= props
    const formContext = useFormContext()
    const register = formContext?formContext.register:undefined

    let cssCl = "mb-3";
    let labelSize ="w-16"
    let inputSize = "w-40"
    
    if(expanded){
        inputSize = "w-52"
    }
    if(small) {
        inputSize = "w-28 text-xs"
        labelSize = "w-12 text-sm"
        

    }
    const inputFormat = `bg-stone-200 ${inputSize}  h-7 p-2 rounded-md border border-stone-900 focus:outline-violet-900`;
    if(inline) cssCl += " inline-block";
    const input = (!withUseForm )?
     (<input id={name} name={name} {...otherrops} className={inputFormat}/>):
            (<input id={name}  {...register(name)} {...otherrops} className={inputFormat}/>)
          
    return(
        
        <div className={cssCl}>
            <label htmlFor={name} className={`mx-1 ${labelSize}`} >{label}</label>
            {input}
        </div>
    )
}

export default FormInput