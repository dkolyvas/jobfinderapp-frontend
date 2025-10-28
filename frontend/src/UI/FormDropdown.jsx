import { useFormContext } from "react-hook-form";

export default function FormDropdown({label,small, name, loading, children, ...props}){
    const {register}= useFormContext()
    const cssCl = "mb-3 inline-block";
    const inputFormat = `bg-stone-200 ${small?'w-36 text-xs':'w-48'} h-7 px-2 rounded-md outline-stone-900 focus:outline-violet-900`;
    
    
    return(
        
        <div className={cssCl}>
            <label htmlFor={name} className={`mx-1 ${small?'w-12 text-sm':'w-16'}`}>{label}</label>
            {!loading ? (<select id={name} {...register(name)} {...props} className={inputFormat} >
                {children}
            </select>):(<span>Loading...</span>)}
        </div>
    )
}