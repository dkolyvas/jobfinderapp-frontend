import { useFormContext } from "react-hook-form";

export default function FormTextarea({name,label,inline,withUseForm,expanded,small, ...props}){
    let register
    const formContext = useFormContext()
    if(formContext) register = formContext.register
    let cssCl = "my-3";
    let labelSize ="w-16"
    let inputSize = "w-60 h-28"
    
    if(expanded){
        inputSize = "w-70 h-50"
    }
    if(small) {
        inputSize = "w-48 h-16"
        labelSize = "w-12"
        

    }
    const inputFormat = `bg-stone-200 ${inputSize} h-7 mx-2 p-2 rounded-md outline-stone-900 focus:outline-violet-900 text-stone-900 text-xs`;
    if(inline) cssCl += " inline-block";
    const input = withUseForm ?
            (<textarea id={name} {...register(name)} {...props} className={inputFormat}/>):
           (<textarea id={name} name={name} {...props} className={inputFormat}/>)
    return(
        
        <div className="my-3">
            <label htmlFor={name} className={`mx-2 ${labelSize} text-sm inline-block align-top`} >{label}</label>
            {input}
        </div>
    )
}